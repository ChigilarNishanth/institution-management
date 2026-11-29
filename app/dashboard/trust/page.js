'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { campusRegistry } from '@/lib/campusData';

export default function TrustDashboard() {
  const [userCampus, setUserCampus] = useState('Chikmagalur Main Campus');
  const [activeTab, setActiveTab] = useState('OPERATIONS');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const c = cookies.find(x => x.startsWith('user_campus='));
    if (c) setUserCampus(decodeURIComponent(c.split('=')[1]));
  }, []);

  const campus = campusRegistry[userCampus] || campusRegistry['Chikmagalur Main Campus'];
  const officer = campus.trustOfficer;
  const [schemes, setSchemes] = useState(campus.trustSchemes || []);
  const [contact, setContact] = useState({
    phone: officer.phone,
    email: officer.email,
    cabin: officer.cabin,
    hours: officer.hours
  });

  useEffect(() => {
    setSchemes(campus.trustSchemes || []);
    setContact({
      phone: officer.phone,
      email: officer.email,
      cabin: officer.cabin,
      hours: officer.hours
    });
  }, [userCampus, officer]);

  const safeSchemes = Array.isArray(schemes) ? schemes : [];

  const toggleScheme = (id) => {
    setSchemes(prev =>
      (Array.isArray(prev) ? prev : []).map(s =>
        s.id === id ? { ...s, status: s.status === 'Approved' ? 'In Review' : 'Approved' } : s
      )
    );
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-bold uppercase">TRUST OFFICE</span>
              <span className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">📍 {userCampus}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{officer.name} — Trust Operations</h1>
            <p className="text-xs text-slate-400">{officer.empId} • {officer.qual} • Scoped to {userCampus}</p>
          </div>
          <Link href="/login" className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200">Logout</Link>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
          <button onClick={() => setActiveTab('OPERATIONS')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'OPERATIONS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Trust Operations ({safeSchemes.length})</button>
          <button onClick={() => setActiveTab('REPORT')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'REPORT' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Individual Report</button>
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Profile</button>
        </div>

        {activeTab === 'OPERATIONS' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                  <th className="p-3">Scheme ID</th>
                  <th className="p-3">Initiative</th>
                  <th className="p-3">Allocation</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Operation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 font-mono">
                {safeSchemes.map((s) => (
                  <tr key={s.id}>
                    <td className="p-3 text-amber-400 font-bold">{s.id}</td>
                    <td className="p-3 font-sans font-semibold text-white">{s.title}</td>
                    <td className="p-3 text-emerald-400 font-bold">{s.allocation}</td>
                    <td className="p-3 font-sans text-amber-300 font-bold">{s.status}</td>
                    <td className="p-3 text-right font-sans">
                      <button onClick={() => toggleScheme(s.id)} className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700 text-xs font-bold">Toggle Status</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'REPORT' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white">{officer.individualReport.title}</h2>
              <p className="text-xs text-slate-400">{officer.individualReport.preparedBy}</p>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">{officer.individualReport.summary}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
              {officer.individualReport.kpis.map((k, i) => (
                <div key={i} className="p-3.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-slate-500 font-sans text-[10px] uppercase font-bold">{k.label}</div>
                  <div className="text-amber-400 font-bold text-sm mt-1">{k.value}</div>
                </div>
              ))}
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {officer.individualReport.actionItems.map((act, i) => (
                <li key={i} className="p-3 rounded bg-slate-950 border border-slate-800/80">• {act}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <div className="lg:col-span-4 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
              <div className="font-bold text-white text-sm pb-2 border-b border-slate-800">Locked Administrative Fields</div>
              <div className="flex justify-between"><span className="text-slate-500">Name:</span><span className="text-white font-bold">{officer.name}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Experience:</span><span className="text-slate-300">{officer.experience}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Compensation:</span><span className="text-amber-400 font-mono">{officer.compensation}</span></div>
            </div>
            <div className="lg:col-span-8 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                <span className="font-bold text-white text-sm">Editable Basic Info</span>
                {!isEditing && <button onClick={() => setIsEditing(true)} className="px-3 py-1.5 rounded bg-amber-500 text-slate-950 font-bold">Edit Basic Info</button>}
              </div>
              <input type="text" disabled={!isEditing} value={contact.phone} onChange={(e) => setContact({...contact, phone: e.target.value})} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
              <input type="email" disabled={!isEditing} value={contact.email} onChange={(e) => setContact({...contact, email: e.target.value})} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
              <input type="text" disabled={!isEditing} value={contact.cabin} onChange={(e) => setContact({...contact, cabin: e.target.value})} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
              <input type="text" disabled={!isEditing} value={contact.hours} onChange={(e) => setContact({...contact, hours: e.target.value})} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
              {isEditing && <div className="flex justify-end gap-2"><button onClick={() => setIsEditing(false)} className="px-3 py-1.5 rounded bg-slate-800">Cancel</button><button onClick={() => setIsEditing(false)} className="px-3 py-1.5 rounded bg-amber-500 text-slate-950 font-bold">Save</button></div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}