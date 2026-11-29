import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { query } from '@/lib/db';
import { logAuditEvent } from '@/lib/auditLogger';

const memOtpStore = globalThis.__ceiOtpStore || new Map();
globalThis.__ceiOtpStore = memOtpStore;

export async function POST(request) {
  try {
    const body = await request.json();
    const { identifier, purpose = '2FA_LOGIN', mobileNumber } = body;

    if (!identifier || !String(identifier).trim()) {
      return NextResponse.json(
        { success: false, message: 'Identifier is required.' },
        { status: 400 }
      );
    }

    const cleanId = String(identifier).trim().toLowerCase();
    const cleanPurpose = String(purpose || '2FA_LOGIN').trim().toUpperCase();
    const otp = String(crypto.randomInt(100000, 999999));
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    memOtpStore.set(`${cleanPurpose}:${cleanId}`, { otp, expiresAt: expiresAt.getTime() });

    try {
      await query(
        `INSERT INTO otps (identifier, otp_code, purpose, expires_at) VALUES (?, ?, ?, ?)`,
        [cleanId, otp, cleanPurpose, expiresAt]
      );
    } catch (dbErr) {
      console.warn('OTP DB insert fallback:', dbErr.message);
    }

    const apiKey = process.env.SMS_API_KEY;
    let smsDispatched = false;
    if (apiKey && mobileNumber) {
      try {
        const smsRes = await fetch('https://api.msg91.com/api/v5/otp', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', authkey: apiKey },
          body: JSON.stringify({
            template_id: process.env.SMS_TEMPLATE_ID || 'CEI_OTP_VERIFY',
            mobile: mobileNumber,
            otp
          })
        });
        smsDispatched = smsRes.ok;
      } catch (err) {
        console.error('SMS Gateway Error:', err);
      }
    }

    await logAuditEvent({
      actingUser: cleanId,
      role: 'SYSTEM_AUTH',
      campus: 'GLOBAL',
      actionType: 'OTP_REQUESTED',
      targetEntity: cleanPurpose,
      details: { smsDispatched }
    }).catch(() => {});

    return NextResponse.json({
      success: true,
      message: smsDispatched
        ? `OTP dispatched to mobile linked to ${identifier}.`
        : `6-digit OTP generated for ${identifier}.`,
      expiresInSeconds: 300,
      devOtp: process.env.NODE_ENV !== 'production' || !apiKey ? otp : undefined
    });
  } catch (err) {
    console.error('Send OTP Error:', err);
    return NextResponse.json({ success: false, message: 'Failed to generate OTP.' }, { status: 500 });
  }
}