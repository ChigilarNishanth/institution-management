'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { campusRegistry } from '@/lib/campusData';

export default function StudentDashboard() {
  const [userCampus, setUserCampus] = useState('Chikmagalur Main Campus');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('MARKS'); // 'MARKS' | 'REPORT' | 'PROFILE'

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const c = cookies.find(x => x.startsWith('user_campus='));
    if (c) setUserCampus(decodeURIComponent(c.split('=')[1]));
    setSelectedIdx(0);
  }, [userCampus]);

  const campus = campusRegistry[userCampus] || campusRegistry['Chikmagalur Main Campus'];
  const student = campus.students[selectedIdx] || campus.students[0];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-bold uppercase">STUDENT / PARENT</span>
              <span className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">📍 {userCampus}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{student.name}</h1>
            <p className="text-xs text-slate-400">{student.rollNo} • {student.classSec} • Mentor: {student.mentor}</p>
          </div>
          <div className="flex items-center gap-2">
            <select value={selectedIdx} onChange={(e) => setSelectedIdx(Number(e.target.value))} className="px-3 py-2 rounded bg-slate-950 border border-slate-700 text-xs text-white">
              {campus.students.map((s, idx) => (
                <option key={s.rollNo} value={idx}>{s.rollNo} - {s.name}</option>
              ))}
            </select>
            <Link href="/login" className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200">Logout</Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
          <button onClick={() => setActiveTab('MARKS')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'MARKS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Marks & Attendance</button>
          <button onClick={() => setActiveTab('REPORT')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'REPORT' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Individual Report</button>
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Profile (Read-Only)</button>
        </div>

        {activeTab === 'MARKS' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            <div className="p-4 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans font-bold">Unit Test 1</div><div className="text-emerald-400 font-bold text-base mt-1">{student.chemistryUt1}</div></div>
            <div className="p-4 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans font-bold">Mid-Term Exam</div><div className="text-blue-400 font-bold text-base mt-1">{student.midTerm}</div></div>
            <div className="p-4 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans font-bold">Preparatory Exam</div><div className="text-indigo-300 font-bold text-base mt-1">{student.preparatory}</div></div>
            <div className="p-4 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans font-bold">Attendance</div><div className="text-white font-bold text-base mt-1">{student.attendance}</div></div>
          </div>
        )}

        {activeTab === 'REPORT' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white">{student.individualReport.title}</h2>
              <p className="text-xs text-slate-400">{student.individualReport.preparedBy}</p>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">{student.individualReport.summary}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
              {student.individualReport.kpis.map((k, i) => (
                <div key={i} className="p-3.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-slate-500 font-sans text-[10px] uppercase font-bold">{k.label}</div>
                  <div className="text-amber-400 font-bold text-sm mt-1">{k.value}</div>
                </div>
              ))}
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {student.individualReport.actionItems.map((act, i) => (
                <li key={i} className="p-3 rounded bg-slate-950 border border-slate-800/80">• {act}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2 text-xs font-mono">
            <div className="text-rose-400 font-sans font-bold">Student profile is strictly read-only.</div>
            <div>Name: <span className="text-white">{student.name}</span></div>
            <div>Roll No: <span className="text-amber-400">{student.rollNo}</span></div>
            <div>Campus: <span className="text-white">{userCampus}</span></div>
            <div>Class & Sec: <span className="text-white">{student.classSec}</span></div>
            <div>Guardian: <span className="text-slate-300">{student.guardian}</span></div>
            <div>Mentor: <span className="text-slate-300">{student.mentor}</span></div>
          </div>
        )}
      </div>
    </div>
  );
}