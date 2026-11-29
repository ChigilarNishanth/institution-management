import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { logAuditEvent } from '@/lib/auditLogger';

const memOtpStore = globalThis.__ceiOtpStore || new Map();
globalThis.__ceiOtpStore = memOtpStore;

const memPasswordStore = globalThis.__ceiPasswordStore || new Map();
globalThis.__ceiPasswordStore = memPasswordStore;

async function consumeResetOtp(cleanId, otpInput) {
  const code = String(otpInput).trim();
  const memKey = `PASSWORD_RESET:${cleanId}`;

  try {
    const rows = await query(
      `SELECT id, otp_code, TIMESTAMPDIFF(SECOND, NOW(), expires_at) AS secs_left
       FROM otps
       WHERE identifier = ? AND purpose = 'PASSWORD_RESET'
       ORDER BY id DESC LIMIT 1`,
      [cleanId]
    );
    if (Array.isArray(rows) && rows.length > 0) {
      const row = rows[0];
      const secsLeft = Number(row.secs_left);
      if (secsLeft <= 0) {
        await query(`DELETE FROM otps WHERE id = ?`, [row.id]).catch(() => {});
        return false;
      }
      if (String(row.otp_code).trim() === code) {
        await query(`DELETE FROM otps WHERE id = ?`, [row.id]).catch(() => {});
        memOtpStore.delete(memKey);
        return true;
      }
      return false;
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
    const { identifier, otp, newPassword } = body;

    if (!identifier || !String(identifier).trim()) {
      return NextResponse.json(
        { success: false, message: 'Username or mobile identifier is required.' },
        { status: 400 }
      );
    }

    if (!newPassword || String(newPassword).length < 6) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    const cleanId = String(identifier).trim().toLowerCase();
    const validOtp = await consumeResetOtp(cleanId, otp);
    if (!validOtp) {
      return NextResponse.json(
        { success: false, message: 'Invalid, expired, or already-used OTP.' },
        { status: 400 }
      );
    }

    const hash = await hashPassword(String(newPassword));
    memPasswordStore.set(cleanId, hash);

    try {
      await query(
        `UPDATE users SET password_hash = ? WHERE LOWER(username) = ? OR mobile = ?`,
        [hash, cleanId, cleanId]
      );
    } catch {
      // Fallback when DB is offline
    }

    await logAuditEvent({
      actingUser: cleanId,
      role: 'AUTH_USER',
      campus: 'GLOBAL',
      actionType: 'PASSWORD_RESET_COMPLETED',
      targetEntity: cleanId,
      details: { viaOtp: true }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      message: 'Password updated successfully.'
    });
  } catch (err) {
    console.error('Reset Password Error:', err);
    return NextResponse.json({ success: false, message: 'Password reset failed.' }, { status: 500 });
  }
}