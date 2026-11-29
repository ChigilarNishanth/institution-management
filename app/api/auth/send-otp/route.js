import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { sendRealSMS } from '@/lib/sms';

export async function POST(request) {
  try {
    const { identifier, mobile, purpose = '2FA_LOGIN' } = await request.json();

    if (!identifier || !identifier.trim()) {
      return NextResponse.json({ success: false, message: 'Username is required.' }, { status: 400 });
    }

    if (!mobile || !mobile.trim()) {
      return NextResponse.json({ success: false, message: 'Mobile number is required to send OTP.' }, { status: 400 });
    }

    const cleanInputMobile = mobile.replace(/\D/g, '').slice(-10);
    if (cleanInputMobile.length !== 10) {
      return NextResponse.json({ success: false, message: 'Please enter a valid 10-digit mobile number.' }, { status: 400 });
    }

    // 1. Check account existence
    const users = await query('SELECT username, mobile, role, campus FROM users WHERE LOWER(username) = LOWER(?)', [identifier.trim()]);
    if (!users || users.length === 0) {
      return NextResponse.json({ success: false, message: 'Account username not found.' }, { status: 404 });
    }

    const user = users[0];
    const registeredMobile = (user.mobile || '').replace(/\D/g, '').slice(-10);

    // 2. Mobile validation against registered database record
    if (registeredMobile && registeredMobile !== cleanInputMobile) {
      return NextResponse.json({
        success: false,
        message: 'Entered mobile number does not match registered account records.'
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
      [identifier.trim(), 'SYSTEM_AUTH', 'GLOBAL', 'OTP_REQUESTED', purpose, JSON.stringify({ mobile: cleanInputMobile })]
    );

    // 6. Send Real SMS
    const targetMobile = registeredMobile || cleanInputMobile;
    const smsStatus = await sendRealSMS(targetMobile, otpCode);

    return NextResponse.json({
      success: true,
      message: smsStatus.simulated
        ? `OTP generated for ${identifier} (Simulated mode).`
        : `OTP sent successfully via SMS to +91 ******${targetMobile.slice(-4)}`,
      otpSentTo: targetMobile
    });

  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}