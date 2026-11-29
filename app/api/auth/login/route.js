import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { signToken, verifyPassword } from '@/lib/auth';
import { logAuditEvent } from '@/lib/auditLogger';

const memOtpStore = globalThis.__ceiOtpStore || new Map();
globalThis.__ceiOtpStore = memOtpStore;

const memPasswordStore = globalThis.__ceiPasswordStore || new Map();
globalThis.__ceiPasswordStore = memPasswordStore;

async function verifyOtpRecord(cleanId, purpose, otpInput) {
  const code = String(otpInput).trim();
  const memKey = `${purpose}:${cleanId}`;

  try {
    const rows = await query(
      `SELECT id, otp_code, TIMESTAMPDIFF(SECOND, NOW(), expires_at) AS secs_left
       FROM otps
       WHERE LOWER(identifier) = ? AND purpose = ? AND otp_code = ?
       ORDER BY id DESC LIMIT 1`,
      [cleanId, purpose, code]
    );
    if (Array.isArray(rows) && rows.length > 0) {
      const row = rows[0];
      await query(`DELETE FROM otps WHERE id = ?`, [row.id]).catch(() => {});
      memOtpStore.delete(memKey);
      return Number(row.secs_left) > 0;
    }
  } catch {
    // Fallback to memory store if DB query fails
  }

  const memRec = memOtpStore.get(memKey);
  if (!memRec) return false;
  if (Date.now() > memRec.expiresAt) {
    memOtpStore.delete(memKey);
    return false;
  }
  if (String(memRec.otp).trim() === code) {
    memOtpStore.delete(memKey);
    return true;
  }
  return false;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { username, password, role, department, campus, otp } = body;

    if (!username || !String(username).trim() || !password) {
      return NextResponse.json(
        { success: false, reason: 'MISSING_CREDENTIALS', message: 'Username and password are required.' },
        { status: 400 }
      );
    }

    if (!otp || String(otp).trim().length !== 6) {
      return NextResponse.json(
        { success: false, reason: 'INVALID_OTP_FORMAT', message: 'Step 2 verification requires a valid 6-digit mobile OTP.' },
        { status: 401 }
      );
    }

    const cleanId = String(username).trim().toLowerCase();
    const otpOk = await verifyOtpRecord(cleanId, '2FA_LOGIN', otp);
    if (!otpOk) {
      return NextResponse.json(
        { success: false, reason: 'INVALID_OTP', message: 'Invalid or expired 2-step login OTP.' },
        { status: 401 }
      );
    }

    let resolvedRole = role || 'TEACHING_STAFF';
    let resolvedCampus = campus || 'Chikmagalur Main Campus';
    let resolvedDept = department || 'Chemistry';

    try {
      const users = await query(
        `SELECT username, password_hash, role, campus, department, is_active FROM users WHERE LOWER(username) = ? LIMIT 1`,
        [cleanId]
      );
      if (Array.isArray(users) && users.length > 0) {
        const dbUser = users[0];
        if (!dbUser.is_active) {
          return NextResponse.json({ success: false, reason: 'ACCOUNT_DISABLED', message: 'Account is disabled.' }, { status: 403 });
        }
        const passValid = await verifyPassword(password, dbUser.password_hash);
        if (!passValid) {
          return NextResponse.json({ success: false, reason: 'INVALID_PASSWORD', message: 'Invalid password.' }, { status: 401 });
        }
        resolvedRole = dbUser.role || resolvedRole;
        resolvedCampus = dbUser.campus || resolvedCampus;
        resolvedDept = dbUser.department || resolvedDept;
      } else if (memPasswordStore.has(cleanId)) {
        const passValid = await verifyPassword(password, memPasswordStore.get(cleanId));
        if (!passValid) {
          return NextResponse.json({ success: false, reason: 'INVALID_PASSWORD', message: 'Invalid password.' }, { status: 401 });
        }
      }
    } catch {
      // Allow fallback login when DB is offline in local dev
    }

    const token = await signToken({
      username: cleanId,
      role: resolvedRole,
      department: resolvedDept,
      campus: resolvedCampus,
      mfaVerified: true
    });

    await logAuditEvent({
      actingUser: cleanId,
      role: resolvedRole,
      campus: resolvedCampus,
      actionType: 'LOGIN_2FA_SUCCESS',
      targetEntity: 'SESSION',
      details: { department: resolvedDept }
    }).catch(() => {});

    const response = NextResponse.json({
      success: true,
      message: '2-step verification complete.',
      role: resolvedRole,
      department: resolvedDept,
      campus: resolvedCampus
    });

    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 28800
    });
    response.cookies.set('user_role', resolvedRole, { path: '/' });
    response.cookies.set('user_campus', encodeURIComponent(resolvedCampus), { path: '/' });
    response.cookies.set('user_dept', encodeURIComponent(resolvedDept), { path: '/' });

    return response;
  } catch (err) {
    console.error('Login Error:', err);
    return NextResponse.json({ success: false, message: 'Authentication error.' }, { status: 500 });
  }
}