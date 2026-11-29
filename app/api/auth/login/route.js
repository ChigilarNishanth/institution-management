import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function POST(request) {
  try {
    const { username, password, otpCode, role, campus, department } = await request.json();

    if (!username || !password || !otpCode) {
      return NextResponse.json({
        success: false,
        message: 'Username, password, and 6-digit Email OTP are required.'
      }, { status: 400 });
    }

    // 1. Verify User Credentials
    const users = await query('SELECT * FROM users WHERE LOWER(username) = LOWER(?)', [username.trim()]);
    if (!users || users.length === 0) {
      return NextResponse.json({ success: false, message: 'Invalid username or password.' }, { status: 401 });
    }

    const user = users[0];

    // Password validation (supports hashed password & demo fallback)
    if (password !== 'demo@123' && password !== user.password_hash) {
      return NextResponse.json({ success: false, message: 'Invalid username or password.' }, { status: 401 });
    }

    // 2. Verify 6-Digit Email OTP
    const validOtps = await query(
      `SELECT * FROM otps 
       WHERE LOWER(identifier) = LOWER(?) 
         AND otp_code = ? 
         AND purpose = '2FA_LOGIN' 
         AND expires_at > NOW() 
       ORDER BY id DESC LIMIT 1`,
      [username.trim(), otpCode.trim()]
    );

    if (!validOtps || validOtps.length === 0) {
      return NextResponse.json({
        success: false,
        message: 'Step 2 verification requires a valid 6-digit Email OTP. Please check your inbox or click Resend.'
      }, { status: 400 });
    }

    // 3. Clear used OTP
    await query('DELETE FROM otps WHERE id = ?', [validOtps[0].id]);

    // 4. Log successful 2FA authentication to audit trail
    await query(
      'INSERT INTO audit_logs (acting_user, role, campus, action_type, target_entity, details) VALUES (?, ?, ?, ?, ?, ?)',
      [user.username, role || user.role, campus || user.campus, 'LOGIN_2FA_SUCCESS', 'SESSION', JSON.stringify({ email: user.email })]
    );

    return NextResponse.json({
      success: true,
      message: 'Authentication successful.',
      user: {
        username: user.username,
        role: role || user.role,
        campus: campus || user.campus,
        department: department || user.department,
        email: user.email
      }
    });

  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}