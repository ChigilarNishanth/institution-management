'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function AdmissionOfficeDashboard() {
  const [activeTab, setActiveTab] = useState('ADMISSIONS'); // 'ADMISSIONS' | 'SEATS' | 'EMPLOYEES' | 'PROFILE'
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Deepak Kulkarni',
    designation: 'Admission Officer & Registrar Lead',
    employeeId: 'CEI-OPS-ADM-01',
    experience: '8 Years', // LOCKED
    salary: 'Rs. 54,000 / Month (Mock)', // LOCKED
    phone: '+91 90000 55101',
    personalEmail: 'deepak.adm.mock@demo-mail.in',
    cabinNo: 'Admission Block - Ground Floor Counter 1',
    officeHours: '09:00 AM - 05:00 PM (Mon-Sat)',
  });

  const [applications, setApplications] = useState([
    { appId: 'ADM-2026-101', student: 'Niharika Gowda', wing: '1st PUC', stream: 'PCMB', feeStatus: 'PAID (Mock)', stage: 'APPROVED' },
    { appId: 'ADM-2026-102', student: 'Karthik Shetty', wing: '2nd PUC (Transfer)', stream: 'PCMC', feeStatus: 'PARTIAL (Mock)', stage: 'VERIFICATION' },
    { appId: 'ADM-2026-103', student: 'Spandana Rao', wing: 'Class 9', stream: 'High School', feeStatus: 'PENDING (Mock)', stage: 'REVIEW' },
  ]);

  const seatMatrix = [
    { unit: 'Chikmagalur Campus', program: '1st PUC PCMB', totalSeats: 120, filled: 98, status: 'Open' },
    { unit: 'Chikmagalur Campus', program: '1st PUC PCMC', totalSeats: 120, filled: 104, status: 'Open' },
    { unit: 'Shivamogga Branch', program: '1st PUC CEBA', totalSeats: 80, filled: 65, status: 'Open' },
    { unit: 'Bengaluru Centre', program: 'Class 9 High School', totalSeats: 60, filled: 58, status: 'Limited' },
  ];

  const wingEmployees = [
    { name: 'Deepak Kulkarni', role: 'Admission Officer', wing: 'Admission Counter 1' },
    { name: 'Rashmi Hegde', role: 'Admissions Executive', wing: 'Document Verification Desk' },
    { name: 'Vinayak Bhat', role: 'Fee & Enrollment Clerk', wing: 'Fee Ledger Desk' },
  ];

  const approveApp = (appId) => {
    setApplications((prev) =>
      prev.map((a) => (a.appId === appId ? { ...a, stage: 'APPROVED' } : a))
    );
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-gray-950 to-black text-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-2xl bg-gray-900/60 border border-cyan-500/30">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase mb-2">
              OPERATIONS • ADMISSION OFFICE PORTAL
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">Admission & Enrollment Control</h1>
            <p className="text-xs text-gray-400">Chigilar Educational Institutions • Admissions, Seat Matrix, Fee Ledger & Wing Employees</p>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <Link href="/dashboard/operations/trust" className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-xs text-cyan-300 font-semibold">
              Switch to Trust Office
            </Link>
            <Link href="/login" className="px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-300">Logout</Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-gray-900/40 p-3 rounded-xl border border-gray-800">
          <button onClick={() => setActiveTab('ADMISSIONS')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'ADMISSIONS' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            Admissions & Approvals ({applications.length})
          </button>
          <button onClick={() => setActiveTab('SEATS')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'SEATS' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            Seat Matrix & Quotas
          </button>
          <button onClick={() => setActiveTab('EMPLOYEES')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'EMPLOYEES' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            Admission Wing Employees ({wingEmployees.length})
          </button>
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-cyan-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            My Profile
          </button>
        </div>

        {activeTab === 'ADMISSIONS' && (
          <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 bg-gray-950/60">
                  <th className="p-3">App ID</th>
                  <th className="p-3">Mock Applicant</th>
                  <th className="p-3">Wing</th>
                  <th className="p-3">Stream</th>
                  <th className="p-3">Fee Status</th>
                  <th className="p-3">Stage</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60 font-mono">
                {applications.map((a) => (
                  <tr key={a.appId} className="hover:bg-gray-800/30">
                    <td className="p-3 text-cyan-400 font-bold">{a.appId}</td>
                    <td className="p-3 font-sans font-semibold text-white">{a.student}</td>
                    <td className="p-3 text-gray-300">{a.wing}</td>
                    <td className="p-3 text-amber-300">{a.stream}</td>
                    <td className="p-3 text-emerald-400">{a.feeStatus}</td>
                    <td className="p-3 text-white font-bold">{a.stage}</td>
                    <td className="p-3 text-right font-sans">
                      {a.stage !== 'APPROVED' ? (
                        <button onClick={() => approveApp(a.appId)} className="px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold">
                          Approve Admission
                        </button>
                      ) : (
                        <span className="text-emerald-400 text-xs font-bold">Enrolled</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'SEATS' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {seatMatrix.map((s, idx) => (
              <div key={idx} className="p-5 rounded-xl border border-gray-800 bg-gray-900/60 space-y-2 text-xs">
                <div className="flex justify-between font-bold">
                  <span className="text-white text-sm">{s.program}</span>
                  <span className="text-cyan-400">{s.unit}</span>
                </div>
                <div className="font-mono text-gray-300">
                  Filled: <strong className="text-emerald-400">{s.filled}</strong> / {s.totalSeats} seats • Status: <strong>{s.status}</strong>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'EMPLOYEES' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {wingEmployees.map((e, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-gray-800 bg-gray-900/60 space-y-1 text-xs">
                <div className="font-bold text-white text-sm">{e.name}</div>
                <div className="text-cyan-400 font-semibold">{e.role}</div>
                <div className="text-gray-400">{e.wing}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 space-y-2 text-xs">
              <div className="font-bold text-white">Locked Administrative Fields</div>
              <div className="flex justify-between"><span className="text-gray-500">Name:</span><span className="text-white">{profile.fullName}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Designation:</span><span className="text-gray-300">{profile.designation}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Experience:</span><span className="text-gray-300">{profile.experience}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Compensation:</span><span className="text-cyan-400 font-mono">{profile.salary}</span></div>
            </div>
            <div className="lg:col-span-8 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 space-y-3 text-xs">
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <span className="font-bold text-white text-sm">Editable Basic Info</span>
                {!isEditing && <button onClick={() => setIsEditing(true)} className="px-3 py-1.5 rounded-lg bg-cyan-600 text-white font-bold">Edit Basic Info</button>}
              </div>
              <div>
                <label className="block text-gray-400 mb-1">Phone</label>
                <input type="text" disabled={!isEditing} value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-gray-950 border border-gray-800 text-white disabled:opacity-60" />
              </div>
              <div>
                <label className="block text-gray-400 mb-1">Personal Email</label>
                <input type="email" disabled={!isEditing} value={profile.personalEmail} onChange={(e) => setProfile({...profile, personalEmail: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-gray-950 border border-gray-800 text-white disabled:opacity-60" />
              </div>
              <div>
                <label className="block text-gray-400 mb-1">Cabin Location</label>
                <input type="text" disabled={!isEditing} value={profile.cabinNo} onChange={(e) => setProfile({...profile, cabinNo: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-gray-950 border border-gray-800 text-white disabled:opacity-60" />
              </div>
              <div>
                <label className="block text-gray-400 mb-1">Office Hours</label>
                <input type="text" disabled={!isEditing} value={profile.officeHours} onChange={(e) => setProfile({...profile, officeHours: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-gray-950 border border-gray-800 text-white disabled:opacity-60" />
              </div>
              {isEditing && (
                <div className="flex justify-end gap-2">
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300">Cancel</button>
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg bg-cyan-600 text-white font-bold">Save</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}