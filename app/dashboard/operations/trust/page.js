'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function TrustOfficeDashboard() {
  const [activeTab, setActiveTab] = useState('GRANTS'); // 'GRANTS' | 'COMPLIANCE' | 'EMPLOYEES' | 'PROFILE'
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Padmavathi Shenoy',
    designation: 'Trust Secretary & Compliance Officer',
    employeeId: 'CEI-OPS-TRS-01',
    experience: '13 Years', // LOCKED
    salary: 'Rs. 68,000 / Month (Mock)', // LOCKED
    phone: '+91 90000 55201',
    personalEmail: 'p.shenoy.trust.mock@demo-mail.in',
    cabinNo: 'Trust Secretariat - 1st Floor',
    officeHours: '09:30 AM - 05:00 PM (Mon-Fri)',
  });

  const trustGrants = [
    { id: 'TR-2026-01', scheme: 'Merit & Need Scholarship (Mock)', campus: 'Chikmagalur & Shivamogga', allocation: 'Rs. 12,00,000 (Mock)', status: 'Disbursed' },
    { id: 'TR-2026-02', scheme: 'Science Lab & Library Modernization', campus: 'All Campuses', allocation: 'Rs. 18,50,000 (Mock)', status: 'In Progress' },
  ];

  const complianceItems = [
    { item: 'Karnataka PU & High School Annual Affiliation Filing', due: 'Q4 (Mock)', status: 'Verified' },
    { item: 'Trust Statutory Audit & Accounts Ledger', due: 'Annual (Mock)', status: 'Scheduled' },
  ];

  const trustEmployees = [
    { name: 'Padmavathi Shenoy', role: 'Trust Secretary', wing: 'Trust Secretariat' },
    { name: 'Madhusudan Pai', role: 'Accounts & Audit Officer', wing: 'Trust Finance Desk' },
    { name: 'Archana Kamath', role: 'Scholarship & Welfare Coordinator', wing: 'Student Welfare Desk' },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-gray-950 to-black text-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-2xl bg-gray-900/60 border border-amber-500/30">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase mb-2">
              OPERATIONS • TRUST OFFICE PORTAL
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">Trust Secretariat & Welfare Operations</h1>
            <p className="text-xs text-gray-400">Chigilar Educational Institutions • Scholarships, Trust Grants, Compliance & Trust Employees</p>
          </div>
          <div className="flex gap-2 mt-4 md:mt-0">
            <Link href="/dashboard/operations/admission" className="px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-xs text-cyan-300 font-semibold">
              Switch to Admission Office
            </Link>
            <Link href="/login" className="px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-300">Logout</Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-gray-900/40 p-3 rounded-xl border border-gray-800">
          <button onClick={() => setActiveTab('GRANTS')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'GRANTS' ? 'bg-amber-500 text-slate-950' : 'bg-gray-800 text-gray-400'}`}>
            Trust Grants & Scholarships ({trustGrants.length})
          </button>
          <button onClick={() => setActiveTab('COMPLIANCE')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'COMPLIANCE' ? 'bg-amber-500 text-slate-950' : 'bg-gray-800 text-gray-400'}`}>
            Compliance & Audits ({complianceItems.length})
          </button>
          <button onClick={() => setActiveTab('EMPLOYEES')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'EMPLOYEES' ? 'bg-amber-500 text-slate-950' : 'bg-gray-800 text-gray-400'}`}>
            Trust Wing Employees ({trustEmployees.length})
          </button>
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-amber-500 text-slate-950' : 'bg-gray-800 text-gray-400'}`}>
            My Profile
          </button>
        </div>

        {activeTab === 'GRANTS' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trustGrants.map((g) => (
              <div key={g.id} className="p-5 rounded-xl border border-gray-800 bg-gray-900/60 space-y-2 text-xs">
                <div className="font-mono text-amber-400 font-bold">{g.id} • {g.status}</div>
                <div className="text-white font-bold text-sm">{g.scheme}</div>
                <div className="text-gray-400">Scope: {g.campus}</div>
                <div className="text-emerald-400 font-mono font-bold">{g.allocation}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'COMPLIANCE' && (
          <div className="space-y-3">
            {complianceItems.map((c, i) => (
              <div key={i} className="p-4 rounded-xl border border-gray-800 bg-gray-900/60 flex justify-between items-center text-xs">
                <div>
                  <div className="font-bold text-white">{c.item}</div>
                  <div className="text-gray-400">Schedule: {c.due}</div>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  {c.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'EMPLOYEES' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trustEmployees.map((e, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-gray-800 bg-gray-900/60 space-y-1 text-xs">
                <div className="font-bold text-white text-sm">{e.name}</div>
                <div className="text-amber-400 font-semibold">{e.role}</div>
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
              <div className="flex justify-between"><span className="text-gray-500">Compensation:</span><span className="text-amber-400 font-mono">{profile.salary}</span></div>
            </div>
            <div className="lg:col-span-8 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 space-y-3 text-xs">
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <span className="font-bold text-white text-sm">Editable Basic Info</span>
                {!isEditing && <button onClick={() => setIsEditing(true)} className="px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold">Edit Basic Info</button>}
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
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg bg-amber-500 text-slate-950 font-bold">Save</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}