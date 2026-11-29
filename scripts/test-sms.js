const { sendRealSMS } = require('./lib/sms');

async function testSMS() {
  const targetMobile = '9900000005'; // Enter any 10-digit test mobile number here
  const testOtp = Math.floor(100000 + Math.random() * 900000).toString();
  
  console.log(`Dispatching test SMS OTP (${testOtp}) to +91-${targetMobile} via Fast2SMS...`);
  const result = await sendRealSMS(targetMobile, testOtp);
  console.log('Fast2SMS Dispatch Result:', result);
}

testSMS();