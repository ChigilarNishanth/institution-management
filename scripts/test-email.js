const fs = require('fs');
const path = require('path');

// Load env vars
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envLines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  envLines.forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      process.env[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, '');
    }
  });
}

const { sendEmailOTP } = require('../lib/email');

async function testEmail() {
  const targetEmail = 'chigilarnishanth687@gmail.com';
  const testOtp = Math.floor(100000 + Math.random() * 900000).toString();

  console.log(`Sending live 6-digit OTP (${testOtp}) to ${targetEmail} via Gmail SMTP...`);
  const result = await sendEmailOTP(targetEmail, testOtp, '2FA Login Test');
  console.log('\n=== Gmail SMTP Dispatch Result ===');
  console.log(result);
}

testEmail();