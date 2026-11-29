// Real SMS Gateway Dispatcher for Physical Mobile Delivery

export async function sendRealSMS(mobileNumber, otpCode) {
  const apiKey = process.env.SMS_API_KEY || '';
  const cleanedMobile = String(mobileNumber || '').replace(/\D/g, '').slice(-10);

  if (!cleanedMobile || cleanedMobile.length < 10) {
    return { success: false, error: 'Invalid 10-digit mobile number format.' };
  }

  // 1. Simulation / Test mode fallback
  if (!apiKey || apiKey === 'test_sms_api_key_2026') {
    console.log(`[SMS SIMULATION MODE] OTP ${otpCode} for mobile +91-${cleanedMobile}`);
    return { success: true, simulated: true };
  }

  // 2. Fast2SMS API (India DLT Quick/OTP Route)
  try {
    const f2sResp = await fetch('https://www.fast2sms.com/dev/bulkV2', {
      method: 'POST',
      headers: {
        'authorization': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        route: 'otp',
        variables_values: otpCode,
        numbers: cleanedMobile
      })
    });
    const f2sData = await f2sResp.json();
    if (f2sData && f2sData.return === true) {
      return { success: true, provider: 'Fast2SMS' };
    }
  } catch (e) {
    console.error('Fast2SMS Error:', e.message);
  }

  // 3. Twilio API Fallback (Global / US / India)
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
    try {
      const sid = process.env.TWILIO_ACCOUNT_SID;
      const authHeader = 'Basic ' + Buffer.from(`${sid}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64');
      const twResp = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: new URLSearchParams({
          To: `+91${cleanedMobile}`,
          From: process.env.TWILIO_PHONE_NUMBER || '',
          Body: `Your Chigilar Educational Institutions verification OTP is: ${otpCode}. Valid for 10 minutes.`
        })
      });
      const twData = await twResp.json();
      if (twData.sid) {
        return { success: true, provider: 'Twilio' };
      }
    } catch (e) {
      console.error('Twilio SMS Error:', e.message);
    }
  }

  return { success: false, error: 'Failed to dispatch SMS via configured gateway.' };
}