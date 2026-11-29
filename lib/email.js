import nodemailer from 'nodemailer';

export async function sendEmailOTP(targetEmail, otpCode, purpose = '2FA Login') {
  const emailUser = process.env.EMAIL_USER || '';
  const emailPass = process.env.EMAIL_PASS || '';

  // 1. Console Simulation Mode if SMTP credentials are missing
  if (!emailUser || !emailPass) {
    console.log(`[EMAIL SIMULATION MODE] OTP ${otpCode} sent to ${targetEmail} for ${purpose}`);
    return { success: true, simulated: true };
  }

  // 2. Transporter setup (Gmail SMTP)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass
    }
  });

  const mailOptions = {
    from: `"Chigilar Educational Institutions" <${emailUser}>`,
    to: targetEmail,
    subject: `[CEI] ${otpCode} is your ${purpose} OTP Verification Code`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; rounded: 8px;">
        <h2 style="color: #d97706; margin-bottom: 8px;">Chigilar Educational Institutions</h2>
        <p style="font-size: 14px; color: #475569;">Institutional Governance & Authentication Portal</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="font-size: 14px; color: #1e293b;">Your 6-digit security OTP code for <strong>${purpose}</strong> is:</p>
        <div style="background-color: #f8fafc; padding: 16px; text-align: center; border-radius: 6px; margin: 20px 0;">
          <span style="font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #b45309;">${otpCode}</span>
        </div>
        <p style="font-size: 12px; color: #64748b;">This verification code is valid for 10 minutes. If you did not request this code, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="font-size: 11px; color: #94a3b8; text-align: center;">© 2026 Chigilar Educational Institutions • Automated Security Dispatch</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    return { success: true, provider: 'Gmail SMTP' };
  } catch (error) {
    console.error('Email Dispatch Error:', error.message);
    return { success: false, error: error.message };
  }
}