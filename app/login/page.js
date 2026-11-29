'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ALL_DEPARTMENTS } from '@/lib/campusData';

export default function LoginPage() {
  const [direction, setDirection] = useState('EMPLOYEES');
  const [selectedCampus, setSelectedCampus] = useState('Chikmagalur Main Campus');
  const [empSubRole, setEmpSubRole] = useState('TEACHING_STAFF');
  const [hodDept, setHodDept] = useState('Chemistry');
  const [username, setUsername] = useState('employee_demo');
  const [password, setPassword] = useState('demo@123');

  // 2-Step Mobile OTP State
  const [otpStepSent, setOtpStepSent] = useState(false);
  const [loginOtp, setLoginOtp] = useState('');
  const [devLoginOtp, setDevLoginOtp] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  // Create / Forgot Password via OTP State
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [devResetOtp, setDevResetOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetMsg, setResetMsg] = useState('');

  const router = useRouter();

  const campuses = [
    'Chikmagalur Main Campus',
    'Shivamogga Branch',
    'Bengaluru South Centre'
  ];

  const directions = [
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
      id: 'STUDENT_PARENT',
      title: '4. Student / Parent',
      subtitle: 'Campus Academic Marks & Read-Only Profile',
      detail: 'View Unit Test, Mid-Term, and Preparatory marks and attendance for assigned campus.'
    }
  ];

  const handleDirectionSelect = (dirId) => {
    setDirection(dirId);
    setOtpStepSent(false);
    setLoginOtp('');
    setDevLoginOtp('');
    setErrorMsg('');
    setStatusMsg('');
    if (dirId === 'CHAIRMAN_BOARD') setUsername('chairman_chigilar');
    if (dirId === 'ADMISSION_OFFICE') setUsername('admission_officer_demo');
    if (dirId === 'TRUST_OFFICE') setUsername('trust_officer_demo');
    if (dirId === 'EMPLOYEES') setUsername(`${empSubRole.toLowerCase()}_demo`);
    if (dirId === 'STUDENT_PARENT') setUsername('student_parent_demo');
  };

  const handleEmpSwitch = (sub) => {
    setEmpSubRole(sub);
    setUsername(`${sub.toLowerCase()}_demo`);
    setOtpStepSent(false);
    setDevLoginOtp('');
  };

  const getEffectiveRole = () => {
    if (direction === 'CHAIRMAN_BOARD') return 'CHAIRMAN';
    if (direction === 'ADMISSION_OFFICE') return 'ADMISSION';
    if (direction === 'TRUST_OFFICE') return 'TRUST';
    if (direction === 'EMPLOYEES') return empSubRole;
    return 'STUDENT';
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

  const handleSendLoginOtp = async () => {
    setErrorMsg('');
    setStatusMsg('');
    if (!username.trim() || !password.trim()) {
      setErrorMsg('Enter both username and password first.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: username.trim(), purpose: '2FA_LOGIN' })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || 'Could not send OTP.');
      } else {
        setOtpStepSent(true);
        setStatusMsg(data.message);
        if (data.devOtp) {
          setDevLoginOtp(data.devOtp);
          setLoginOtp(data.devOtp);
        }
      }
    } catch {
      setErrorMsg('Network error sending OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');

    if (!otpStepSent) {
      await handleSendLoginOtp();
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
          role,
          department: hodDept,
          campus: direction === 'CHAIRMAN_BOARD' ? 'All Campuses' : selectedCampus,
          otp: loginOtp
        })
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || 'OTP verification failed.');
        setLoading(false);
        return;
      }

      document.cookie = `user_role=${role}; path=/`;
      document.cookie = `user_campus=${encodeURIComponent(selectedCampus)}; path=/`;
      document.cookie = `user_dept=${encodeURIComponent(hodDept)}; path=/`;

      router.push(getTargetRoute(role));
    } catch {
      setErrorMsg('Login request failed.');
      setLoading(false);
    }
  };

  const handleSendResetOtp = async () => {
    setResetMsg('');
    setErrorMsg('');
    const target = resetIdentifier.trim() || username.trim();
    if (!target) {
      setResetMsg('Enter a username or mobile number.');
      return;
    }
    setResetIdentifier(target);
    const res = await fetch('/api/auth/send-otp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier: target, purpose: 'PASSWORD_RESET' })
    });
    const data = await res.json();
    if (data.success) {
      setResetMsg(data.message);
      if (data.devOtp) {
        setDevResetOtp(data.devOtp);
        setResetOtp(data.devOtp);
      }
    } else {
      setResetMsg(data.message || 'Failed to send reset OTP.');
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setResetMsg('');
    const res = await fetch('/api/auth/reset-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        identifier: resetIdentifier.trim() || username.trim(),
        otp: resetOtp.trim(),
        newPassword
      })
    });
    const data = await res.json();
    if (data.success) {
      setPassword(newPassword);
      setResetMsg(data.message);
      setNewPassword('');
      setResetOtp('');
    } else {
      setResetMsg(data.message || 'Could not update password.');
    }
  };

  const effectiveRole = getEffectiveRole();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between pb-6 border-b border-slate-800">
        <Link href="/" className="text-xs font-bold text-amber-400 hover:text-amber-300">
          â† Back to Institution Website
        </Link>
        <span className="text-xs font-mono text-slate-400">
          2-Step Mobile OTP & Password Portal
        </span>
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start my-auto py-8">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Institutional Sign In
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Step 1: Role, campus & credentials. Step 2: 6-digit mobile OTP verification for all profiles.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {directions.map((d) => {
              const selected = direction === d.id;
              return (
                <div
                  key={d.id}
                  onClick={() => handleDirectionSelect(d.id)}
                  className={`rounded-xl border p-4.5 cursor-pointer transition space-y-1.5 ${
                    selected
                      ? 'bg-slate-900 border-amber-500 ring-1 ring-amber-500/40'
                      : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-400">{d.title}</span>
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      {selected ? 'Active' : 'Portal'}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-200">{d.subtitle}</p>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{d.detail}</p>
                </div>
              );
            })}
          </div>

          {direction === 'EMPLOYEES' && (
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-4 space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Select Employee Staff Role
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'TEACHING_STAFF', label: 'Teaching Staff' },
                  { id: 'NON_TEACHING_STAFF', label: 'Facilities & Support' },
                  { id: 'HOD', label: 'HOD (Dept Locked)' },
                  { id: 'PRINCIPAL', label: 'Principal' },
                  { id: 'ADMIN', label: 'System Admin' },
                ].map((emp) => (
                  <button
                    key={emp.id}
                    type="button"
                    onClick={() => handleEmpSwitch(emp.id)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold border transition ${
                      empSubRole === emp.id
                        ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {emp.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-5 shadow-xl">
            <div className="border-b border-slate-800 pb-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-amber-400">2-Step Sign In</div>
                <h2 className="text-xl font-bold text-white mt-1">{effectiveRole.replace('_', ' ')} Portal</h2>
              </div>
              <button
                type="button"
                onClick={() => { setShowResetModal(!showResetModal); setResetIdentifier(username); }}
                className="text-xs font-semibold text-amber-400 hover:underline"
              >
                {showResetModal ? 'Close Reset' : 'Create / Forgot Password'}
              </button>
            </div>

            {showResetModal ? (
              <form onSubmit={handleResetSubmit} className="space-y-3.5 text-xs">
                <div className="text-sm font-bold text-white">Create or Reset Password via Mobile OTP</div>
                {resetMsg && (
                  <div className="p-2.5 rounded bg-slate-950 border border-amber-500/40 text-amber-300">
                    {resetMsg} {devResetOtp && <span className="font-mono font-bold">[Dev OTP: {devResetOtp}]</span>}
                  </div>
                )}
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Username or Mobile</label>
                  <input
                    type="text"
                    value={resetIdentifier}
                    onChange={(e) => setResetIdentifier(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white font-mono"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="6-digit OTP"
                    value={resetOtp}
                    onChange={(e) => setResetOtp(e.target.value)}
                    required
                    className="flex-1 px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleSendResetOtp}
                    className="px-3 py-2 rounded bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold"
                  >
                    Send OTP
                  </button>
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">New Password (min 6 chars)</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
                >
                  Verify OTP & Save Password
                </button>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {errorMsg && (
                  <div className="p-2.5 rounded bg-rose-950/70 border border-rose-800 text-rose-300">
                    {errorMsg}
                  </div>
                )}
                {statusMsg && (
                  <div className="p-2.5 rounded bg-emerald-950/60 border border-emerald-800 text-emerald-300">
                    {statusMsg} {devLoginOtp && <span className="font-mono font-bold">[Dev OTP: {devLoginOtp}]</span>}
                  </div>
                )}

                {direction !== 'CHAIRMAN_BOARD' && (
                  <div>
                    <label className="block font-bold text-amber-400 mb-1.5 uppercase tracking-wider">
                      Assigned Campus
                    </label>
                    <select
                      value={selectedCampus}
                      onChange={(e) => setSelectedCampus(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-amber-500/40 text-white font-semibold"
                    >
                      {campuses.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                )}

                {effectiveRole === 'HOD' && (
                  <div>
                    <label className="block font-bold text-amber-400 mb-1.5 uppercase tracking-wider">
                      Department Lock
                    </label>
                    <select
                      value={hodDept}
                      onChange={(e) => setHodDept(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-slate-700 text-white font-semibold"
                    >
                      {ALL_DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>Department of {dept}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Username</label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => { setUsername(e.target.value); setOtpStepSent(false); }}
                    required
                    className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-slate-800 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1.5 uppercase tracking-wider">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setOtpStepSent(false); }}
                    required
                    className="w-full px-3.5 py-2.5 rounded bg-slate-950 border border-slate-800 text-white font-mono"
                  />
                </div>

                {otpStepSent && (
                  <div className="p-3 rounded-lg bg-slate-950 border border-amber-500/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="font-bold text-amber-400 uppercase tracking-wider">
                        Step 2: Mobile OTP (6 Digits)
                      </label>
                      <button
                        type="button"
                        onClick={handleSendLoginOtp}
                        className="text-[11px] text-slate-400 hover:text-amber-400 underline"
                      >
                        Resend OTP
                      </button>
                    </div>
                    <input
                      type="text"
                      maxLength={6}
                      value={loginOtp}
                      onChange={(e) => setLoginOtp(e.target.value)}
                      placeholder="Enter 6-digit OTP"
                      required
                      className="w-full px-3.5 py-2 rounded bg-slate-900 border border-slate-700 text-white font-mono text-sm tracking-widest"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 px-4 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shadow"
                >
                  {loading
                    ? 'Processing...'
                    : otpStepSent
                      ? `Verify OTP & Enter ${effectiveRole.replace('_', ' ')}`
                      : 'Step 1: Send Mobile OTP'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-slate-500 pt-4 border-t border-slate-900">
        Chigilar Educational Institutions â€¢ 2-Step Mobile OTP Enabled for All Profiles
      </div>
    </div>
  );
}