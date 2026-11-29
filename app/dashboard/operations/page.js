'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function OperationsDashboard() {
  const [desk, setDesk] = useState('ADMISSION'); // 'ADMISSION' | 'TRUST'
  const [activeTab, setActiveTab] = useState('DESK'); // 'DESK' | 'PROFILE'

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const roleCookie = cookies.find(c => c.startsWith('user_role='));
    if (roleCookie) {
      const val = roleCookie.split('=')[1];
      if (val === 'TRUST' || val === 'ADMISSION') setDesk(val);
    }
  }, []);

  const [applications, setApplications] = useState([
    { id: 'APP-26-101', applicant: 'Nikhil Kulkarni', stream: '1st PUC PCMB', campus: 'Chikmagalur', feeStatus: 'Pending Verification', status: 'Under Review' },
    { id: 'APP-26-102', applicant: 'Sneha Bhat', stream: '2nd PUC CEBA', campus: 'Shivamogga', feeStatus: 'Installment 1 Paid', status: 'Verified' },
    { id: 'APP-26-103', applicant: 'Rohan Hegde', stream: 'Class 10 High School', campus: 'Bengaluru', feeStatus: 'Cleared', status: 'Admitted' },
  ]);

  const [trustRecords, setTrustRecords] = useState([
    { id: 'TR-26-01', title: 'High School Merit & Need Assistance Pool', campus: 'All Campuses', allocation: 'Rs. 4,50,000 (Mock)', status: 'Approved' },
    { id: 'TR-26-02', title: 'Science & Commerce Lab Equipment Grant', campus: 'Chikmagalur', allocation: 'Rs. 3,20,000 (Mock)', status: 'In Review' },
    { id: 'TR-26-03', title: 'Annual Trust Audit & Statutory Filing', campus: 'Trust HQ', allocation: 'Compliance Cycle', status: 'Scheduled' },
  ]);

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Deepak Kamath',
    designation: 'Operations Officer (Admission & Trust)',
    employeeId: 'CEI-OPS-MOCK-07',
    experience: '8 Years', // LOCKED
    compensation: 'Rs. 54,000 / Month (Mock)', // LOCKED
    phone: '+91 90000 55501',
    personalEmail: 'd.kamath.ops@demo-mail.in',
    cabinNo: 'Administrative Wing - Desk 02',
    officeHours: '09:00 AM - 05:00 PM (Mon-Sat)'
  });

  const advanceAppStatus = (id) => {
    setApplications(prev =>
      prev.map(item => {
        if (item.id !== id) return item;
        const nextStatus = item.status === 'Under Review' ? 'Verified' : item.status === 'Verified' ? 'Admitted' : 'Admitted';
        return { ...item, status: nextStatus, feeStatus: nextStatus === 'Admitted' ? 'Confirmed' : item.feeStatus };
      })
    );
  };

  const toggleTrustStatus = (id) => {
    setTrustRecords(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, status: item.status === 'Approved' ? 'In Review' : 'Approved' }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-semibold uppercase tracking-wider mb-2">
              OPERATIONS PORTAL • ADMISSION & TRUST
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {desk === 'ADMISSION' ? 'Admission Office Console' : 'Educational Trust Office Console'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Chigilar Educational Institutions • Role-Based Operational Controls (Synthetic Mock Data)
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setDesk('ADMISSION')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                desk === 'ADMISSION' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              Admission Office
            </button>
            <button
              onClick={() => setDesk('TRUST')}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                desk === 'TRUST' ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              Trust Office
            </button>
            <Link href="/login" className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200">
              Logout
            </Link>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="flex gap-2 bg-slate-900/70 p-2.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('DESK')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'DESK' ? 'bg-slate-800 text-amber-400 border border-amber-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            {desk === 'ADMISSION' ? 'Admission & Fee Powers' : 'Trust Governance & Grants'}
          </button>
          <button
            onClick={() => setActiveTab('PROFILE')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'PROFILE' ? 'bg-slate-800 text-amber-400 border border-amber-500/40' : 'text-slate-400 hover:text-white'
            }`}
          >
            My Profile
          </button>
        </div>

        {/* ADMISSION DESK */}
        {activeTab === 'DESK' && desk === 'ADMISSION' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-white">Admission Applications & Fee Ledger</h2>
                <p className="text-xs text-slate-400">Powers: Verify documents, advance admission stage, and confirm fee status</p>
              </div>
              <span className="text-xs font-mono text-amber-400">{applications.length} Mock Records</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                    <th className="p-3">App ID</th>
                    <th className="p-3">Applicant Name</th>
                    <th className="p-3">Stream / Class</th>
                    <th className="p-3">Campus</th>
                    <th className="p-3">Fee Status</th>
                    <th className="p-3">Admission Status</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 font-mono">
                  {applications.map((app) => (
                    <tr key={app.id} className="hover:bg-slate-800/30">
                      <td className="p-3 text-amber-400 font-bold">{app.id}</td>
                      <td className="p-3 font-sans font-semibold text-white">{app.applicant}</td>
                      <td className="p-3 text-slate-300">{app.stream}</td>
                      <td className="p-3 font-sans text-slate-300">{app.campus}</td>
                      <td className="p-3 font-sans text-slate-300">{app.feeStatus}</td>
                      <td className="p-3 font-sans">
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-slate-800 text-amber-300 border border-slate-700">
                          {app.status}
                        </span>
                      </td>
                      <td className="p-3 text-right font-sans">
                        <button
                          onClick={() => advanceAppStatus(app.id)}
                          disabled={app.status === 'Admitted'}
                          className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 text-xs font-bold transition"
                        >
                          {app.status === 'Admitted' ? 'Completed' : 'Advance Stage'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TRUST DESK */}
        {activeTab === 'DESK' && desk === 'TRUST' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-white">Educational Trust Allocations & Compliance</h2>
                <p className="text-xs text-slate-400">Powers: Review trust schemes, toggle approval status, and audit readiness</p>
              </div>
              <span className="text-xs font-mono text-amber-400">{trustRecords.length} Trust Items</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                    <th className="p-3">Ref ID</th>
                    <th className="p-3">Trust Initiative / Record</th>
                    <th className="p-3">Scope</th>
                    <th className="p-3">Allocation / Cycle</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 font-mono">
                  {trustRecords.map((tr) => (
                    <tr key={tr.id} className="hover:bg-slate-800/30">
                      <td className="p-3 text-amber-400 font-bold">{tr.id}</td>
                      <td className="p-3 font-sans font-semibold text-white">{tr.title}</td>
                      <td className="p-3 font-sans text-slate-300">{tr.campus}</td>
                      <td className="p-3 text-slate-200">{tr.allocation}</td>
                      <td className="p-3 font-sans">
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-semibold bg-slate-800 text-emerald-300 border border-slate-700">
                          {tr.status}
                        </span>
                      </td>
                      <td className="p-3 text-right font-sans">
                        <button
                          onClick={() => toggleTrustStatus(tr.id)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-bold transition"
                        >
                          Toggle Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'PROFILE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2.5 text-xs">
              <div className="text-sm font-bold text-white border-b border-slate-800 pb-2">Locked Administrative Fields</div>
              <div className="flex justify-between"><span className="text-slate-500">Name:</span><span className="text-white font-semibold">{profile.fullName}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Designation:</span><span className="text-slate-300">{profile.designation}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Experience:</span><span className="text-slate-300">{profile.experience}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Compensation:</span><span className="text-amber-400 font-mono">{profile.compensation}</span></div>
            </div>

            <div className="lg:col-span-8 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4 text-xs">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <span className="text-sm font-bold text-white">Editable Basic Profile Info</span>
                {!isEditingProfile && (
                  <button onClick={() => setIsEditingProfile(true)} className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold">
                    Edit Basic Info
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-slate-400 mb-1">Phone Number</label>
                  <input type="text" disabled={!isEditingProfile} value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Personal Email</label>
                  <input type="email" disabled={!isEditingProfile} value={profile.personalEmail} onChange={(e) => setProfile({...profile, personalEmail: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Cabin / Desk Location</label>
                  <input type="text" disabled={!isEditingProfile} value={profile.cabinNo} onChange={(e) => setProfile({...profile, cabinNo: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Office Hours</label>
                  <input type="text" disabled={!isEditingProfile} value={profile.officeHours} onChange={(e) => setProfile({...profile, officeHours: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>

                {isEditingProfile && (
                  <div className="flex justify-end gap-2 pt-2">
                    <button onClick={() => setIsEditingProfile(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-semibold">Cancel</button>
                    <button onClick={() => setIsEditingProfile(false)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold">Save Changes</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}