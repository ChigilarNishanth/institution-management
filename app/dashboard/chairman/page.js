'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function ChairmanDashboard() {
  const [activeTab, setActiveTab] = useState('REPORTS'); // 'REPORTS' | 'CAMPUSES' | 'PROFILE'
  const [selectedReport, setSelectedReport] = useState('ACADEMIC_BOARD');

  const [profile, setProfile] = useState({
    fullName: 'Nishanth T Chigilar',
    designation: 'Founder & Chairman',
    trustName: 'Chigilar Educational Institutions',
    tenure: 'Founding Term (Locked)', // LOCKED
    authority: 'Board Chair & Trust Oversight (Locked)', // LOCKED
    phone: '+91 90000 11100',
    personalEmail: 'chairman.office@chigilaredu-demo.in',
    officeLocation: 'Trust Governance Chambers, Chikmagalur, Karnataka',
    officeHours: '10:00 AM - 01:00 PM (Saturdays)'
  });
  const [isEditing, setIsEditing] = useState(false);

  const detailedReports = {
    ACADEMIC_BOARD: {
      title: 'Chairman Detailed Academic Board Report (High School & PUC)',
      preparedFor: 'Governing Board • Chigilar Educational Institutions',
      cycle: 'Academic Cycle 2026–27 (Synthetic Mock Data)',
      executiveSummary: 'High School (Classes 8–10) and Pre-University (1st & 2nd PUC across PCMB, PCMC, CEBA, and SEBA) follow structured Unit Test, Mid-Term, and Preparatory schedules. Departmental HODs maintain subject-wise student tracking within isolated department scopes.',
      metrics: [
        { label: 'Active Streams Tracked', value: 'High School + 4 PUC Combos' },
        { label: 'Assessment Milestones', value: 'Unit Tests, Mid-Term, Prep' },
        { label: 'HOD Data Isolation', value: 'Enforced per Department' },
        { label: 'Mentorship Coverage', value: 'Assigned Faculty Mentors' }
      ],
      findings: [
        'Science and Commerce laboratories maintain regular practical record checks ahead of board/preparatory milestones.',
        'Students below 75% attendance in mock logs are flagged for mentor and guardian follow-up.',
        'Teaching staff utilize role-specific timetables, marks entry sheets, and editable contact profiles.'
      ]
    },
    ADMISSIONS_TRUST: {
      title: 'Chairman Detailed Admissions & Trust Operations Report',
      preparedFor: 'Board & Trust Secretariat',
      cycle: 'Current Operational Review (Synthetic Mock Data)',
      executiveSummary: 'Admission Office and Trust Office operate as dedicated operational tracks. Applications move through review, document/fee verification, and enrollment confirmation, while Trust initiatives track allocations and compliance.',
      metrics: [
        { label: 'Operational Desks', value: 'Admission Office & Trust Office' },
        { label: 'Pipeline Stages', value: 'Review → Verified → Admitted' },
        { label: 'Scholarship & Grant Pool', value: 'Mock Merit & Need Allocations' },
        { label: 'Audit Readiness', value: 'Structured Ledger & Status Logs' }
      ],
      findings: [
        'Separating Admission and Trust workflows prevents cross-desk ambiguity during peak enrollment windows.',
        'Fee and grant status updates are surfaced cleanly for operational staff and board review.',
        'All displayed figures are synthetic demonstration records for institutional modeling.'
      ]
    },
    EMPLOYEE_READINESS: {
      title: 'Chairman Detailed Employee & Role Governance Report',
      preparedFor: 'Executive & HR Governance Review',
      cycle: 'Staffing & Access Audit (Synthetic Mock Data)',
      executiveSummary: 'Employees across Teaching Staff, Non-Teaching Staff, HODs, Principal, and Admin operate under role-scoped permissions. Non-student users can update basic contact/office details while locked administrative records remain protected.',
      metrics: [
        { label: 'Employee Tracks', value: 'Teaching, Support, HOD, Principal, Admin' },
        { label: 'Profile Edit Policy', value: 'Basic Info Editable (Non-Students)' },
        { label: 'Locked Fields', value: 'Compensation, Role, Experience' },
        { label: 'Student Profile Policy', value: 'Strictly Read-Only' }
      ],
      findings: [
        'Teaching staff manage schedules, marks, and mentees without altering institutional compensation data.',
        'Non-teaching staff track facility/lab duties and maintain updated shift and contact information.',
        'Departmental HODs view only their own department faculty and student subject performance.'
      ]
    }
  };

  const campusOverview = [
    { campus: 'Chikmagalur Main Campus', wing: 'High School (8–10) & PUC (PCMB, PCMC, CEBA)', focus: 'Core academics, labs & board prep', status: 'Operational' },
    { campus: 'Shivamogga Branch', wing: 'PUC (PCMB, PCMS, CEBA)', focus: 'Supervised study & mentoring', status: 'Operational' },
    { campus: 'Bengaluru South Centre', wing: 'High School (9–10) & PUC (PCMC, SEBA)', focus: 'Lab discipline & structured reviews', status: 'Operational' },
  ];

  const report = detailedReports[selectedReport];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-semibold uppercase tracking-wider mb-2">
              DIRECTION 01 • CHAIRMAN & BOARD PORTAL
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">
              {profile.fullName} — Founder & Chairman
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              {profile.trustName} • In-Detail Chairman Reports & Governance View (Mock Data)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-amber-400 border border-slate-700 text-xs font-mono font-bold">
              CHAIRMAN & BOARD
            </span>
            <Link href="/login" className="px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200">
              Logout
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 bg-slate-900/70 p-2.5 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveTab('REPORTS')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'REPORTS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            In-Detail Chairman Reports
          </button>
          <button
            onClick={() => setActiveTab('CAMPUSES')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'CAMPUSES' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            Campus Summary
          </button>
          <button
            onClick={() => setActiveTab('PROFILE')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition ${
              activeTab === 'PROFILE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'
            }`}
          >
            My Profile
          </button>
        </div>

        {/* DETAILED REPORTS TAB */}
        {activeTab === 'REPORTS' && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'ACADEMIC_BOARD', label: 'Academic Board Report' },
                { id: 'ADMISSIONS_TRUST', label: 'Admissions & Trust Report' },
                { id: 'EMPLOYEE_READINESS', label: 'Employee & Governance Report' },
              ].map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedReport(r.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold border transition ${
                    selectedReport === r.id
                      ? 'bg-slate-800 text-amber-400 border-amber-500/50'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="border-b border-slate-800 pb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                <div>
                  <h2 className="text-xl font-bold text-white">{report.title}</h2>
                  <p className="text-xs text-slate-400 mt-0.5">{report.preparedFor} • {report.cycle}</p>
                </div>
                <span className="px-3 py-1 rounded bg-slate-950 border border-slate-800 text-xs font-mono text-amber-400">
                  CHAIRMAN BRIEFING
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">Executive Summary</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{report.executiveSummary}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {report.metrics.map((m, i) => (
                  <div key={i} className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-1">
                    <div className="text-[11px] text-slate-400">{m.label}</div>
                    <div className="text-sm font-bold text-white">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">Key Observations & Directives</h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {report.findings.map((f, i) => (
                    <li key={i} className="rounded-lg bg-slate-950 border border-slate-800/80 p-3 flex items-start gap-2.5">
                      <span className="text-amber-400 font-bold">{i + 1}.</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* CAMPUSES TAB */}
        {activeTab === 'CAMPUSES' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                  <th className="p-3">Campus</th>
                  <th className="p-3">Programs</th>
                  <th className="p-3">Operational Focus</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {campusOverview.map((c, i) => (
                  <tr key={i} className="hover:bg-slate-800/30">
                    <td className="p-3 font-bold text-white">{c.campus}</td>
                    <td className="p-3 font-mono text-xs text-slate-300">{c.wing}</td>
                    <td className="p-3 text-slate-300">{c.focus}</td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-slate-800 text-emerald-400 border border-slate-700">
                        {c.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === 'PROFILE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2.5 text-xs">
              <div className="text-sm font-bold text-white border-b border-slate-800 pb-2">Locked Governance Record</div>
              <div className="flex justify-between"><span className="text-slate-500">Name:</span><span className="text-white font-semibold">{profile.fullName}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Designation:</span><span className="text-amber-400 font-semibold">{profile.designation}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Tenure:</span><span className="text-slate-300 font-mono">{profile.tenure}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Authority:</span><span className="text-slate-300">{profile.authority}</span></div>
            </div>

            <div className="lg:col-span-8 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4 text-xs">
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <span className="text-sm font-bold text-white">Editable Chairman Contact Details</span>
                {!isEditing && (
                  <button onClick={() => setIsEditing(true)} className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold">
                    Edit Basic Info
                  </button>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-slate-400 mb-1">Phone Number</label>
                  <input type="text" disabled={!isEditing} value={profile.phone} onChange={(e) => setProfile({...profile, phone: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Email Address</label>
                  <input type="email" disabled={!isEditing} value={profile.personalEmail} onChange={(e) => setProfile({...profile, personalEmail: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Office Location</label>
                  <input type="text" disabled={!isEditing} value={profile.officeLocation} onChange={(e) => setProfile({...profile, officeLocation: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Office Hours</label>
                  <input type="text" disabled={!isEditing} value={profile.officeHours} onChange={(e) => setProfile({...profile, officeHours: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                </div>

                {isEditing && (
                  <div className="flex justify-end gap-2 pt-2">
                    <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg bg-slate-800 text-slate-300 font-semibold">Cancel</button>
                    <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold">Save Changes</button>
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