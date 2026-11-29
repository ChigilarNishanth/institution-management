'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ALL_DEPARTMENTS } from '@/lib/campusData';

export default function LoginPage() {
  const router = useRouter();

  const [selectedCampus, setSelectedCampus] = useState('Chikmagalur Main Campus');
  const [empSubRole, setEmpSubRole] = useState('TEACHING_STAFF');
  const [hodDept, setHodDept] = useState('Chemistry');

  const [direction, setDirection] = useState('CHAIRMAN_BOARD');
  const [username, setUsername] = useState('chairman_demo');
  const [password, setPassword] = useState('demo@123');
  const [emailId, setEmailId] = useState('chigilarnishanth687@gmail.com');
  const [otpCode, setOtpCode] = useState('');

  const [isForgotMode, setIsForgotMode] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const portalDirections = [
    {
      id: 'CHAIRMAN_BOARD',
      title: '1. Chairman & Board',
      subtitle: 'Trust-Wide Governance & Oversight',
      detail: 'Founder & Chairman Nishanth T Chigilar & Board across all campuses, departments, and facilities.'
    },
    {
      id: 'ADMISSION_OFFICE',
      title: '2A. Admission Office',
      subtitle: 'Campus Admissions, TC & Fee Ledger',
      detail: 'Campus-scoped student applications, TC verification, fee status, and enrollment authority.'
    },
    {
      id: 'TRUST_OFFICE',
      title: '2B. Trust Office',
      subtitle: 'Campus Trust Grants & Welfare',
      detail: 'Campus-scoped trust grants, scholarship pools, and facility budget authority.'
    },
    {
      id: 'EMPLOYEES',
      title: '3. Employees Portal',
      subtitle: 'Teaching, Facilities, HOD, Principal & Admin',
      detail: 'Campus-scoped staff workspace with departmental & facility operational authorities.'
    },
    {
      id: 'STUDENT',
      title: '4. Student / Parent',
      subtitle: 'Campus Academic Marks & Read-Only Profile',
      detail: 'View Unit Test, Mid-Term, and Preparatory marks and attendance for assigned campus.'
    }
  ];

  const handlePortalChange = (dirId) => {
    setDirection(dirId);
    setOtpSent(false);
    setMessage('');
    setError('');
    
    if (dirId === 'CHAIRMAN_BOARD') {
      setUsername('chairman_demo');
      setEmailId('chigilarnishanth687@gmail.com');
    } else if (dirId === 'ADMISSION_OFFICE') {
      setUsername('ckm_admission_1');
      setEmailId('admission@chigilar.edu.in');
    } else if (dirId === 'TRUST_OFFICE') {
      setUsername('ckm_trust_1');
      setEmailId('trust@chigilar.edu.in');
    } else if (dirId === 'EMPLOYEES') {
      setUsername('ckm_teacher_1');
      setEmailId('teacher1@chigilar.edu.in');
    } else if (dirId === 'STUDENT') {
      setUsername('24CEI101');
      setEmailId('student@chigilar.edu.in');
    }
  };

  const handleSubRoleChange = (sub) => {
    setEmpSubRole(sub);
    setOtpSent(false);
    if (sub === 'HOD') {
      setUsername('ckm_hod_chem');
      setEmailId('hod_chem@chigilar.edu.in');
    } else if (sub === 'PRINCIPAL') {
      setUsername('ckm_principal_1');
      setEmailId('principal@chigilar.edu.in');
    } else if (sub === 'ADMIN') {
      setUsername('ckm_admin_1');
      setEmailId('PES1UG24CS302@stu.pes.edu');
    } else if (sub === 'NON_TEACHING_STAFF') {
      setUsername('ckm_staff_1');
      setEmailId('staff1@chigilar.edu.in');
    } else {
      setUsername('ckm_teacher_1');
      setEmailId('teacher1@chigilar.edu.in');
    }
  };

  const getEffectiveRole = () => {
    if (direction === 'CHAIRMAN_BOARD') return 'CHAIRMAN';
    if (direction === 'ADMISSION_OFFICE') return 'ADMISSION';
    if (direction === 'TRUST_OFFICE') return 'TRUST';
    if (direction === 'STUDENT') return 'STUDENT';
    if (direction === 'EMPLOYEES') return empSubRole;
    return 'TEACHING_STAFF';
  };

  const getTargetRoute = (role) => {
    const map = {
      CHAIRMAN: '/dashboard/chairman',
      ADMISSION: '/dashboard/operations/admission',
      TRUST: '/dashboard/operations/trust',
      TEACHING_STAFF: '/dashboard/teaching',
      NON_TEACHING_STAFF: '/dashboard/staff',
      HOD: '/dashboard/hod',
      PRINCIPAL: '/dashboard/principal',
      ADMIN: '/dashboard/admin',
      STUDENT: '/dashboard/student'
    };
    return map[role] || '/dashboard/teaching';
  };

  const requestOtp = async (e) => {
    if (e) e.preventDefault();
    setError('');
    setMessage('');

    if (!username.trim()) {
      setError('Please enter your account username.');
      return;
    }
    if (!emailId.trim() || !emailId.includes('@')) {
      setError('Please enter your valid registered Email ID.');
      return;
    }

    setLoading(true);
    try {
      const purpose = isForgotMode ? 'PASSWORD_RESET' : '2FA_LOGIN';
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: username, email: emailId, purpose })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to send Email OTP.');
      }
      setOtpSent(true);
      setMessage(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!otpSent) {
      await requestOtp();
      return;
    }

    if (!otpCode || otpCode.length !== 6) {
      setError('Please enter the 6-digit OTP sent to your Email ID.');
      return;
    }

    setLoading(true);
    const role = getEffectiveRole();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          password,
          otpCode,
          role,
          department: hodDept,
          campus: direction === 'CHAIRMAN_BOARD' ? 'All Campuses' : selectedCampus
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Login verification failed.');
      }

      const maxAge = 86400;
      document.cookie = `user_role=${role}; path=/; max-age=${maxAge}`;
      document.cookie = `user_campus=${encodeURIComponent(selectedCampus)}; path=/; max-age=${maxAge}`;
      document.cookie = `user_dept=${encodeURIComponent(hodDept)}; path=/; max-age=${maxAge}`;

      window.location.assign(getTargetRoute(role));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (!otpSent) {
      await requestOtp();
      return;
    }

    if (!otpCode || otpCode.length !== 6) {
      setError('Please enter the 6-digit Email OTP.');
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      setError('New password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: username, otpCode, newPassword })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Password reset failed.');
      }
      setMessage('Password successfully reset! You can now log in with your new password.');
      setIsForgotMode(false);
      setOtpSent(false);
      setPassword(newPassword);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 md:p-8">
      <header className="flex justify-between items-center border-b border-slate-800 pb-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-amber-400 tracking-wide">Chigilar Educational Institutions</h1>
          <p className="text-xs text-slate-400">Institutional Governance & Management Portal</p>
        </div>
        <button
          onClick={() => router.push('/')}
          className="text-xs text-amber-400 hover:underline border border-amber-500/30 px-3 py-1.5 rounded bg-amber-500/10"
        >
          ← Back to Institution Website
        </button>
      </header>

      <main className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto py-4">
        {/* Portal Direction Selection */}
        <div className="lg:col-span-7 space-y-4">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-slate-100">Institutional Sign In</h2>
            <p className="text-xs text-slate-400 mt-1">
              Provide account username & registered Email ID to send 6-digit Email verification OTP.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {portalDirections.map((p) => (
              <div
                key={p.id}
                onClick={() => handlePortalChange(p.id)}
                className={`p-4 rounded-lg border transition-all cursor-pointer ${
                  direction === p.id
                    ? 'border-amber-500 bg-amber-500/10 shadow-lg shadow-amber-500/5'
                    : 'border-slate-800 bg-slate-900/50 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-slate-200 text-sm">{p.title}</h3>
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                    direction === p.id ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {direction === p.id ? 'ACTIVE' : 'PORTAL'}
                  </span>
                </div>
                <p className="text-xs text-amber-400 font-medium mt-1">{p.subtitle}</p>
                <p className="text-xs text-slate-400 mt-1">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Form Area */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                {isForgotMode ? 'PASSWORD RESET' : `${getEffectiveRole()} PORTAL`}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsForgotMode(!isForgotMode);
                  setOtpSent(false);
                  setError('');
                  setMessage('');
                }}
                className="text-xs text-amber-400 hover:underline"
              >
                {isForgotMode ? '← Back to Login' : 'Create / Forgot Password'}
              </button>
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-950/80 border border-red-500/50 rounded text-red-200 text-xs">
                {error}
              </div>
            )}
            {message && (
              <div className="mb-4 p-3 bg-emerald-950/80 border border-emerald-500/50 rounded text-emerald-200 text-xs">
                {message}
              </div>
            )}

            {!isForgotMode ? (
              /* LOGIN FORM */
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Target Campus</label>
                  <select
                    value={selectedCampus}
                    onChange={(e) => setSelectedCampus(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                  >
                    <option value="Chikmagalur Main Campus">Chikmagalur Main Campus</option>
                    <option value="Shivamogga Regional Campus">Shivamogga Regional Campus</option>
                    <option value="Bengaluru South Campus">Bengaluru South Campus</option>
                  </select>
                </div>

                {direction === 'EMPLOYEES' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Select Employee Staff Role</label>
                    <select
                      value={empSubRole}
                      onChange={(e) => handleSubRoleChange(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                    >
                      <option value="TEACHING_STAFF">Teaching Staff (Faculty)</option>
                      <option value="HOD">Head of Department (HOD)</option>
                      <option value="PRINCIPAL">Principal</option>
                      <option value="NON_TEACHING_STAFF">Facilities / Non-Teaching Staff</option>
                      <option value="ADMIN">System Administrator</option>
                    </select>
                  </div>
                )}

                {empSubRole === 'HOD' && direction === 'EMPLOYEES' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">HOD Department</label>
                    <select
                      value={hodDept}
                      onChange={(e) => setHodDept(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                    >
                      {ALL_DEPARTMENTS.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Account Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                {/* Email Entry */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="block text-xs font-medium text-amber-400">Registered Email ID (Required for Email OTP)</label>
                    {otpSent && (
                      <button
                        type="button"
                        onClick={requestOtp}
                        className="text-[11px] text-amber-400 hover:underline"
                      >
                        Resend Email
                      </button>
                    )}
                  </div>
                  <input
                    type="email"
                    value={emailId}
                    onChange={(e) => setEmailId(e.target.value)}
                    placeholder="Enter registered Email ID"
                    className="w-full bg-slate-950 border border-amber-500/40 rounded px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                {otpSent && (
                  <div>
                    <label className="block text-xs font-medium text-amber-400 mb-1">Enter 6-Digit Email OTP</label>
                    <input
                      type="text"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="6-Digit Email OTP"
                      className="w-full bg-slate-950 border border-amber-500 rounded px-3 py-2 text-center text-sm font-mono tracking-widest text-amber-400 focus:outline-none"
                      required
                    />
                  </div>
                )}

                <div className="pt-2">
                  {!otpSent ? (
                    <button
                      type="button"
                      onClick={requestOtp}
                      disabled={loading}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded text-xs transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Sending Email OTP...' : 'Step 1: Verify Email & Send OTP'}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded text-xs transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Verifying OTP & Logging In...' : `Step 2: Verify OTP & Enter ${getEffectiveRole()}`}
                    </button>
                  )}
                </div>
              </form>
            ) : (
              /* FORGOT / RESET PASSWORD FORM */
              <form onSubmit={handleResetSubmit} className="space-y-4">
                <p className="text-xs text-slate-400">
                  Enter your registered username and Email ID to receive a password reset OTP.
                </p>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Account Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter account username"
                    className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-amber-400 mb-1">Registered Email ID</label>
                  <input
                    type="email"
                    value={emailId}
                    onChange={(e) => setEmailId(e.target.value)}
                    placeholder="Enter registered Email ID"
                    className="w-full bg-slate-950 border border-amber-500/40 rounded px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>

                {otpSent && (
                  <>
                    <div>
                      <label className="block text-xs font-medium text-amber-400 mb-1">Enter 6-Digit Email OTP</label>
                      <input
                        type="text"
                        maxLength={6}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="6-digit OTP code"
                        className="w-full bg-slate-950 border border-amber-500 rounded px-3 py-2 text-center text-sm font-mono tracking-widest text-amber-400 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">New Password</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Enter new password (min 6 chars)"
                        className="w-full bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                        required
                      />
                    </div>
                  </>
                )}

                <div className="pt-2">
                  {!otpSent ? (
                    <button
                      type="button"
                      onClick={requestOtp}
                      disabled={loading}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded text-xs transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Sending Reset Email...' : 'Request Reset OTP via Email'}
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-4 rounded text-xs transition-colors disabled:opacity-50"
                    >
                      {loading ? 'Resetting Password...' : 'Verify OTP & Reset Password'}
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
        Chigilar Educational Institutions © 2026 • Email Verification Powered Stack
      </footer>
    </div>
  );
}