'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { campusRegistry, ALL_DEPARTMENTS } from '@/lib/campusData';

export default function PrincipalDashboard() {
  const [userCampus, setUserCampus] = useState('Chikmagalur Main Campus');
  const [activeTab, setActiveTab] = useState('DEPARTMENTS');

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const c = cookies.find(x => x.startsWith('user_campus='));
    if (c) setUserCampus(decodeURIComponent(c.split('=')[1]));
  }, []);

  const campus = campusRegistry[userCampus] || campusRegistry['Chikmagalur Main Campus'];
  const principal = campus.principal;

  const [authorities, setAuthorities] = useState(principal.authorities || []);
  const [facilities, setFacilities] = useState(campus.supportStaff?.facilities || []);
  const [shortageIssued, setShortageIssued] = useState({});

  useEffect(() => {
    setAuthorities(principal.authorities || []);
    setFacilities(campus.supportStaff?.facilities || []);
    setShortageIssued({});
  }, [userCampus, principal, campus]);

  const toggleAuthority = (id) => {
    setAuthorities(prev =>
      prev.map(a => a.id === id ? { ...a, status: a.status === 'Approved' ? 'Pending Approval' : 'Approved' } : a)
    );
  };

  const toggleFacility = async (fac) => {
    const nextStatus = fac.status === 'Operational' ? 'Maintenance Required' : 'Operational';
    setFacilities(prev => prev.map(f => f.id === fac.id ? { ...f, status: nextStatus } : f));
    await fetch('/api/facilities', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ facilityId: fac.id, facilityName: fac.facilityName, campus: userCampus, status: nextStatus })
    }).catch(() => {});
  };

  const issueNotice = (rollNo) => {
    setShortageIssued(prev => ({ ...prev, [rollNo]: true }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded bg-slate-800 text-amber-400 text-[11px] font-bold uppercase">PRINCIPAL AUTHORITY</span>
              <span className="px-3 py-1 rounded bg-amber-500/10 text-amber-300 text-[11px] font-bold">📍 {userCampus}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{principal.name} — Campus Command</h1>
            <p className="text-xs text-slate-400">{principal.empId} • All 8 Departments & 5 Campus Facilities</p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={userCampus}
              onChange={(e) => setUserCampus(e.target.value)}
              className="px-3 py-2 rounded bg-slate-950 border border-slate-700 text-xs text-amber-400 font-bold"
            >
              <option value="Chikmagalur Main Campus">Chikmagalur Main Campus</option>
              <option value="Shivamogga Branch">Shivamogga Branch</option>
              <option value="Bengaluru South Centre">Bengaluru South Centre</option>
            </select>
            <Link href="/login" className="px-3.5 py-2 rounded bg-slate-800 text-xs font-semibold text-slate-200">Logout</Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
          <button onClick={() => setActiveTab('DEPARTMENTS')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'DEPARTMENTS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>All 8 Departments</button>
          <button onClick={() => setActiveTab('FACILITIES')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'FACILITIES' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>5 Campus Facilities</button>
          <button onClick={() => setActiveTab('ATTENDANCE_ALERTS')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'ATTENDANCE_ALERTS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Attendance & Notices</button>
          <button onClick={() => setActiveTab('APPROVALS')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'APPROVALS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Authority Queue ({authorities.length})</button>
        </div>

        {activeTab === 'DEPARTMENTS' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            {ALL_DEPARTMENTS.map((dept) => {
              const info = campus.departments[dept];
              return (
                <div key={dept} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <div className="font-bold text-amber-400 text-sm">{dept}</div>
                  <div className="text-white font-semibold">HOD: {info.hodName}</div>
                  <div className="text-slate-400">{info.labStatus}</div>
                  <div className="text-emerald-400 font-mono font-bold pt-1">Syllabus: {info.syllabusPct}%</div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'FACILITIES' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {facilities.map((f) => (
              <div key={f.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col justify-between gap-3">
                <div>
                  <div className="text-amber-400 font-mono font-bold">{f.id}</div>
                  <div className="text-white font-bold text-sm mt-1">{f.facilityName}</div>
                  <div className="text-slate-400 mt-1">{f.lastCheck}</div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-800">
                  <span className={`px-2 py-0.5 rounded font-bold ${f.status === 'Operational' ? 'bg-emerald-950 text-emerald-400' : 'bg-amber-950 text-amber-300'}`}>{f.status}</span>
                  <button onClick={() => toggleFacility(f)} className="px-3 py-1 rounded bg-slate-800 text-amber-400 font-bold">Toggle</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'ATTENDANCE_ALERTS' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                  <th className="p-3">Roll No</th>
                  <th className="p-3">Student</th>
                  <th className="p-3">Attendance</th>
                  <th className="p-3 text-right">Shortage Notice Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 font-mono">
                {campus.students.map((s) => {
                  const pctNum = parseFloat(s.attendance);
                  const low = pctNum < 75;
                  return (
                    <tr key={s.rollNo}>
                      <td className="p-3 text-amber-400 font-bold">{s.rollNo}</td>
                      <td className="p-3 font-sans text-white font-semibold">{s.name}</td>
                      <td className="p-3 font-bold text-white">{s.attendance}</td>
                      <td className="p-3 text-right font-sans">
                        {shortageIssued[s.rollNo] ? (
                          <span className="text-emerald-400 font-bold">Notice Issued</span>
                        ) : (
                          <button
                            onClick={() => issueNotice(s.rollNo)}
                            className={`px-3 py-1 rounded font-bold ${low ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-300'}`}
                          >
                            {low ? 'Issue Shortage Notice (<75%)' : 'Issue Warning Letter'}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'APPROVALS' && (
          <div className="space-y-3 text-xs">
            {authorities.map((a) => (
              <div key={a.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-amber-400 font-mono font-bold">{a.id} • {a.deptOrFacility}</div>
                  <div className="text-white font-semibold text-sm">{a.authority}</div>
                </div>
                <button onClick={() => toggleAuthority(a.id)} className="px-3 py-1.5 rounded bg-amber-500 text-slate-950 font-bold">
                  {a.status}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}