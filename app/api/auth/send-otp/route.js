import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { sendEmailOTP } from '@/lib/email';

export async function POST(request) {
  try {
    const { identifier, email, purpose = '2FA_LOGIN' } = await request.json();

    if (!identifier || !identifier.trim()) {
      return NextResponse.json({ success: false, message: 'Account username is required.' }, { status: 400 });
    }

    if (!email || !email.trim() || !email.includes('@')) {
      return NextResponse.json({ success: false, message: 'Valid Email ID is required to receive OTP.' }, { status: 400 });
    }

    const cleanInputEmail = email.trim().toLowerCase();

    // 1. Check account existence
    const users = await query('SELECT username, email, role, campus FROM users WHERE LOWER(username) = LOWER(?)', [identifier.trim()]);
    if (!users || users.length === 0) {
      return NextResponse.json({ success: false, message: 'Account username not found.' }, { status: 404 });
    }

    const user = users[0];
    const registeredEmail = (user.email || '').trim().toLowerCase();

    // 2. Email validation against database records
    if (registeredEmail && registeredEmail !== cleanInputEmail) {
      return NextResponse.json({
        success: false,
        message: 'Entered Email ID does not match registered account records.'
      }, { status: 400 });
    }

    // 3. Generate 6-digit OTP
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // 4. Save to OTP table
    await query(
      'INSERT INTO otps (identifier, otp_code, purpose, expires_at) VALUES (?, ?, ?, ?)',
      [identifier.trim(), otpCode, purpose, expiresAt]
    );

    // 5. Audit Log
    await query(
      'INSERT INTO audit_logs (acting_user, role, campus, action_type, target_entity, details) VALUES (?, ?, ?, ?, ?, ?)',
      [identifier.trim(), 'SYSTEM_AUTH', 'GLOBAL', 'OTP_REQUESTED', purpose, JSON.stringify({ email: cleanInputEmail })]
    );

    // 6. Dispatch Email OTP
    const targetEmail = registeredEmail || cleanInputEmail;
    const emailStatus = await sendEmailOTP(targetEmail, otpCode, purpose === 'PASSWORD_RESET' ? 'Password Reset' : '2FA Login');

    return NextResponse.json({
      success: true,
      message: emailStatus.simulated
        ? `OTP generated for ${identifier} (Dev Simulation Mode).`
        : `OTP sent successfully to email: ${targetEmail}`,
      emailSentTo: targetEmail
    });

  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}