import assert from 'node:assert/strict';

const BASE_URL = process.env.TEST_BASE_URL || 'http://localhost:3000';
const TOTAL_TESTS = 26;
let passed = 0;

function ok(label) {
  passed += 1;
  console.log(`[PASS ${String(passed).padStart(2, '0')}/${TOTAL_TESTS}] ${label}`);
}

async function run() {
  console.log(`Running ${TOTAL_TESTS}-test boundary & integration suite against ${BASE_URL}...\n`);

  // 1. GET /
  const homeRes = await fetch(`${BASE_URL}/`);
  assert.equal(homeRes.status, 200);
  ok('GET / returns 200');

  // 2. GET /login
  const loginPageRes = await fetch(`${BASE_URL}/login`);
  assert.equal(loginPageRes.status, 200);
  ok('GET /login returns 200');

  // 3. Protected dashboards block unauthenticated access
  for (const route of ['/dashboard/teaching', '/dashboard/hod', '/dashboard/principal', '/dashboard/admin']) {
    const r = await fetch(`${BASE_URL}${route}`, { redirect: 'manual' });
    assert.ok([307, 308, 401].includes(r.status), `Expected guard status on ${route}, got ${r.status}`);
  }
  ok('Protected dashboards block unauthenticated access');

  // 4. Rejects empty identifier on send-otp
  const emptyOtpRes = await fetch(`${BASE_URL}/api/auth/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: '   ', purpose: '2FA_LOGIN' })
  });
  assert.equal(emptyOtpRes.status, 400);
  ok('Rejects empty identifier on send-otp (400)');

  // 5. Generates valid 6-digit 2FA OTP
  const otp2faRes = await fetch(`${BASE_URL}/api/auth/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'ckm_teacher_1', purpose: '2FA_LOGIN' })
  });
  const otp2faData = await otp2faRes.json();
  assert.equal(otp2faRes.status, 200);
  assert.match(String(otp2faData.devOtp || ''), /^\d{6}$/);
  ok('Generates valid 6-digit 2FA OTP');

  // 6. Generates valid 6-digit PASSWORD_RESET OTP
  const otpResetRes = await fetch(`${BASE_URL}/api/auth/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'ckm_teacher_1', purpose: 'PASSWORD_RESET' })
  });
  const otpResetData = await otpResetRes.json();
  assert.equal(otpResetRes.status, 200);
  assert.match(String(otpResetData.devOtp || ''), /^\d{6}$/);
  ok('Generates valid 6-digit PASSWORD_RESET OTP');

  // 7. Rejects missing username/password on login
  const missingCredsRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: '', password: '', otp: otp2faData.devOtp })
  });
  assert.equal(missingCredsRes.status, 400);
  ok('Rejects missing username/password on login (400)');

  // 8. Rejects 3-digit OTP on login
  const shortOtpRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'ckm_teacher_1', password: 'demo@123', otp: '123' })
  });
  assert.equal(shortOtpRes.status, 401);
  ok('Rejects 3-digit OTP on login (401)');

  // 9. Rejects wrong 6-digit OTP on login
  const wrongOtpRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'ckm_teacher_1', password: 'demo@123', otp: '000000' })
  });
  assert.equal(wrongOtpRes.status, 401);
  ok('Rejects wrong 6-digit OTP on login (401)');

  // 10. 2-step login with valid OTP succeeds & sets token cookie
  const validLoginRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: 'ckm_teacher_1',
      password: 'demo@123',
      role: 'TEACHING_STAFF',
      department: 'Chemistry',
      campus: 'Chikmagalur Main Campus',
      otp: otp2faData.devOtp
    })
  });
  const validLoginData = await validLoginRes.json();
  assert.equal(validLoginRes.status, 200, JSON.stringify(validLoginData));
  assert.equal(validLoginData.success, true);
  assert.ok((validLoginRes.headers.get('set-cookie') || '').includes('token='));
  ok('2-step login with valid OTP succeeds & sets token cookie');

  // 11. Single-use OTP blocks replay attempt
  const replayOtpRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: 'ckm_teacher_1', password: 'demo@123', otp: otp2faData.devOtp })
  });
  assert.equal(replayOtpRes.status, 401);
  ok('Single-use OTP blocks replay attempt (401)');

  // 12. Rejects password shorter than 6 chars
  const shortPwdRes = await fetch(`${BASE_URL}/api/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'ckm_teacher_1', otp: otpResetData.devOtp, newPassword: '123' })
  });
  assert.equal(shortPwdRes.status, 400);
  ok('Rejects password shorter than 6 chars (400)');

  // 13. Rejects invalid OTP on password reset
  const badResetOtpRes = await fetch(`${BASE_URL}/api/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'ckm_teacher_1', otp: '999999', newPassword: 'ValidPassword123' })
  });
  assert.equal(badResetOtpRes.status, 400);
  ok('Rejects invalid OTP on password reset (400)');

  // 14. Resets password with valid OTP
  const goodResetRes = await fetch(`${BASE_URL}/api/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'ckm_teacher_1', otp: otpResetData.devOtp, newPassword: 'ValidPassword123' })
  });
  assert.equal(goodResetRes.status, 200);
  ok('Resets password with valid OTP (200)');

  // 15. Blocks reusing consumed password-reset OTP
  const reusedResetOtpRes = await fetch(`${BASE_URL}/api/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier: 'ckm_teacher_1', otp: otpResetData.devOtp, newPassword: 'AnotherPassword123' })
  });
  assert.equal(reusedResetOtpRes.status, 400);
  ok('Blocks reusing consumed password-reset OTP (400)');

  // 16. Rejects UT-1 marks > 25
  const overUt1Res = await fetch(`${BASE_URL}/api/marks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      campus: 'Chikmagalur Main Campus',
      department: 'Chemistry',
      records: [{ rollNo: 'CKM-26-01', name: 'Aarav Gowda', ut1: 26, midTerm: 40, preparatory: 50 }]
    })
  });
  assert.equal(overUt1Res.status, 400);
  ok('Rejects UT-1 marks > 25 (400)');

  // 17. Rejects negative marks < 0
  const negMarksRes = await fetch(`${BASE_URL}/api/marks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      campus: 'Chikmagalur Main Campus',
      department: 'Chemistry',
      records: [{ rollNo: 'CKM-26-01', name: 'Aarav Gowda', ut1: -1, midTerm: 40, preparatory: 50 }]
    })
  });
  assert.equal(negMarksRes.status, 400);
  ok('Rejects negative marks < 0 (400)');

  // 18. Rejects empty marks payload
  const emptyMarksRes = await fetch(`${BASE_URL}/api/marks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ campus: 'Chikmagalur Main Campus', department: 'Chemistry', records: [] })
  });
  assert.equal(emptyMarksRes.status, 400);
  ok('Rejects empty marks payload (400)');

  // 19. Accepts exact max boundary marks (25/50/70)
  const exactMaxMarksRes = await fetch(`${BASE_URL}/api/marks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      campus: 'Chikmagalur Main Campus',
      department: 'Chemistry',
      classSection: '1st PUC PCMB-A',
      records: [{ rollNo: 'CKM-26-01', name: 'Aarav Gowda', ut1: 25, midTerm: 50, preparatory: 70 }]
    })
  });
  assert.equal(exactMaxMarksRes.status, 200);
  ok('Accepts exact max boundary marks (25/50/70) with 200');

  // 20. GET /api/marks returns 200
  const marksGetRes = await fetch(`${BASE_URL}/api/marks?campus=Chikmagalur%20Main%20Campus`);
  assert.equal(marksGetRes.status, 200);
  ok('GET /api/marks returns 200');

  // 21. Rejects attended > totalClasses
  const overAttRes = await fetch(`${BASE_URL}/api/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      campus: 'Chikmagalur Main Campus',
      records: [{ rollNo: 'CKM-26-01', name: 'Aarav Gowda', totalClasses: 50, attended: 55 }]
    })
  });
  assert.equal(overAttRes.status, 400);
  ok('Rejects attended > totalClasses (400)');

  // 22. Rejects negative attendance count
  const negAttRes = await fetch(`${BASE_URL}/api/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      campus: 'Chikmagalur Main Campus',
      records: [{ rollNo: 'CKM-26-01', name: 'Aarav Gowda', totalClasses: 50, attended: -2 }]
    })
  });
  assert.equal(negAttRes.status, 400);
  ok('Rejects negative attendance count (400)');

  // 23. Accepts boundary attendance (35/50 = 70% <75% notice trigger)
  const validAttRes = await fetch(`${BASE_URL}/api/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      campus: 'Chikmagalur Main Campus',
      classSection: '1st PUC PCMB-A',
      records: [{ rollNo: 'CKM-26-03', name: 'Chethan Naik', totalClasses: 50, attended: 35 }]
    })
  });
  assert.equal(validAttRes.status, 200);
  ok('Accepts boundary attendance (35/50 = 70% <75% notice trigger) with 200');

  // 24. PATCH /api/facilities updates status
  const facRes = await fetch(`${BASE_URL}/api/facilities`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      facilityId: 'FAC-CKM-LAB-CS',
      facilityName: 'Computer & Digital Lab',
      campus: 'Chikmagalur Main Campus',
      status: 'Operational'
    })
  });
  assert.equal(facRes.status, 200);
  ok('PATCH /api/facilities updates status with 200');

  // 25. Rejects empty syllabus module title (400)
  const emptySylRes = await fetch(`${BASE_URL}/api/syllabus`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ campus: 'Chikmagalur Main Campus', department: 'Chemistry', title: '  ' })
  });
  assert.equal(emptySylRes.status, 400);
  ok('Rejects empty syllabus module title (400)');

  // 26. POST /api/syllabus adds valid module (200)
  const sylRes = await fetch(`${BASE_URL}/api/syllabus`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      campus: 'Chikmagalur Main Campus',
      department: 'Chemistry',
      moduleNumber: 4,
      title: 'Chemical Kinetics',
      topics: 'Rate law & order of reaction',
      examMapping: 'Mid-Term'
    })
  });
  assert.equal(sylRes.status, 200);
  ok('POST /api/syllabus adds module with 200');

  console.log(`\nDone: ${passed}/${TOTAL_TESTS} automated tests passed.`);
}

run().catch((err) => {
  console.error(`\n[FAIL at test ${passed + 1}/${TOTAL_TESTS}]`, err.message);
  process.exit(1);
});