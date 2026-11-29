'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { campusRegistry, ALL_DEPARTMENTS } from '@/lib/campusData';

export default function TeachingStaffDashboard() {
  const [userCampus, setUserCampus] = useState('Chikmagalur Main Campus');
  const [userDept, setUserDept] = useState('Chemistry');
  const [activeTab, setActiveTab] = useState('PROFILE');
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  const [selectedClass, setSelectedClass] = useState('1st PUC PCMB-A');
  const [students, setStudents] = useState([
    { rollNo: 'CKM-26-01', name: 'Aarav Gowda', ut1: 23.0, midTerm: 46.0, preparatory: 64.0, totalClasses: 50, attended: 48 },
    { rollNo: 'CKM-26-02', name: 'Bhavana Rao', ut1: 21.5, midTerm: 42.0, preparatory: 58.0, totalClasses: 50, attended: 45 },
    { rollNo: 'CKM-26-03', name: 'Chethan Naik', ut1: 19.0, midTerm: 38.0, preparatory: 52.0, totalClasses: 50, attended: 36 }
  ]);

  const [saveNotice, setSaveNotice] = useState('');
  const [errorNotice, setErrorNotice] = useState('');

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const c = cookies.find(x => x.startsWith('user_campus='));
    const d = cookies.find(x => x.startsWith('user_dept='));
    if (c) setUserCampus(decodeURIComponent(c.split('=')[1]));
    if (d) {
      const deptVal = decodeURIComponent(d.split('=')[1]);
      if (ALL_DEPARTMENTS.includes(deptVal)) setUserDept(deptVal);
    }
  }, []);

  const campus = campusRegistry[userCampus] || campusRegistry['Chikmagalur Main Campus'];
  const baseTeacher = campus.teachingStaff || campusRegistry['Chikmagalur Main Campus'].teachingStaff;

  const [profileContact, setProfileContact] = useState({
    phone: baseTeacher.phone,
    email: baseTeacher.email,
    cabin: baseTeacher.cabin,
    hours: baseTeacher.hours
  });

  useEffect(() => {
    setProfileContact({
      phone: baseTeacher.phone,
      email: baseTeacher.email,
      cabin: baseTeacher.cabin,
      hours: baseTeacher.hours
    });
    setIsEditingProfile(false);
  }, [userCampus, baseTeacher]);

  const handleMarksChange = (rollNo, field, val) => {
    const num = Number(val);
    setStudents(prev =>
      prev.map(s => (s.rollNo === rollNo ? { ...s, [field]: Number.isNaN(num) ? 0 : num } : s))
    );
  };

  const handleAttChange = (rollNo, delta) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.rollNo === rollNo) {
          const newAtt = Math.max(0, Math.min(s.totalClasses, s.attended + delta));
          return { ...s, attended: newAtt };
        }
        return s;
      })
    );
  };

  const handleSaveAll = async () => {
    setErrorNotice('');
    setSaveNotice('');

    for (const s of students) {
      if (s.ut1 < 0 || s.ut1 > 25 || s.midTerm < 0 || s.midTerm > 50 || s.preparatory < 0 || s.preparatory > 70) {
        setErrorNotice(`Invalid marks range for ${s.name}: UT-1 max 25, Mid-Term max 50, Preparatory max 70.`);
        return;
      }
      if (s.attended < 0 || s.attended > s.totalClasses) {
        setErrorNotice(`Invalid attendance count for ${s.name}.`);
        return;
      }
    }

    const mRes = await fetch('/api/marks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        campus: userCampus,
        department: userDept,
        classSection: selectedClass,
        actingUser: baseTeacher.empId,
        records: students
      })
    }).catch(() => null);

    const aRes = await fetch('/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        campus: userCampus,
        classSection: selectedClass,
        actingUser: baseTeacher.empId,
        records: students
      })
    }).catch(() => null);

    if ((mRes && !mRes.ok) || (aRes && !aRes.ok)) {
      setErrorNotice('Server rejected one or more boundary values.');
      return;
    }

    setSaveNotice(`Saved updated marks & attendance for ${selectedClass} (${userDept}) on ${campus.code}.`);
    setTimeout(() => setSaveNotice(''), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-bold uppercase">TEACHING FACULTY</span>
              <span className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">📍 {userCampus}</span>
              <span className="px-3 py-1 rounded bg-slate-800 text-slate-300 text-[11px] font-bold">Dept of {userDept}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{baseTeacher.name} — Faculty Workspace</h1>
            <p className="text-xs text-slate-400">{baseTeacher.empId} • {baseTeacher.qual} • {baseTeacher.experience}</p>
          </div>
          <Link className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200" href="/login">Logout</Link>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Full Profile</button>
          <button onClick={() => setActiveTab('MARKS_ENTRY')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'MARKS_ENTRY' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Academic Marks Entry</button>
          <button onClick={() => setActiveTab('ATTENDANCE')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'ATTENDANCE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Attendance Roster (&lt;75% Alert)</button>
          <button onClick={() => setActiveTab('REPORT')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'REPORT' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Individual Report</button>
        </div>

        {errorNotice && (
          <div className="p-3.5 rounded-lg bg-rose-950/80 border border-rose-700 text-rose-300 font-semibold text-xs">
            {errorNotice}
          </div>
        )}

        {saveNotice && (
          <div className="p-3.5 rounded-lg bg-emerald-950/80 border border-emerald-700 text-emerald-300 font-semibold text-xs">
            {saveNotice}
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="space-y-6 text-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2.5">
                <div className="font-bold text-white text-sm pb-2 border-b border-slate-800">Locked Service & HR Record</div>
                <div className="flex justify-between"><span className="text-slate-500">Full Name:</span><span className="text-white font-bold">{baseTeacher.name}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Employee ID:</span><span className="text-amber-400 font-mono">{baseTeacher.empId}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Qualification:</span><span className="text-slate-300">{baseTeacher.qual}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Department:</span><span className="text-amber-300 font-bold">{userDept}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Campus:</span><span className="text-slate-300">{userCampus}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Experience:</span><span className="text-slate-300">{baseTeacher.experience}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Compensation:</span><span className="text-emerald-400 font-mono font-bold">{baseTeacher.compensation}</span></div>
              </div>

              <div className="lg:col-span-7 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <span className="font-bold text-white text-sm">Editable Contact & Office Hours</span>
                  {!isEditingProfile && (
                    <button onClick={() => setIsEditingProfile(true)} className="px-3 py-1.5 rounded bg-amber-500 text-slate-950 font-bold">
                      Edit Contact Info
                    </button>
                  )}
                </div>
                <input type="text" disabled={!isEditingProfile} value={profileContact.phone} onChange={(e) => setProfileContact({ ...profileContact, phone: e.target.value })} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                <input type="email" disabled={!isEditingProfile} value={profileContact.email} onChange={(e) => setProfileContact({ ...profileContact, email: e.target.value })} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                <input type="text" disabled={!isEditingProfile} value={profileContact.cabin} onChange={(e) => setProfileContact({ ...profileContact, cabin: e.target.value })} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                <input type="text" disabled={!isEditingProfile} value={profileContact.hours} onChange={(e) => setProfileContact({ ...profileContact, hours: e.target.value })} className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white disabled:opacity-60" />
                {isEditingProfile && (
                  <div className="flex justify-end gap-2 pt-1">
                    <button onClick={() => setIsEditingProfile(false)} className="px-3 py-1.5 rounded bg-slate-800">Cancel</button>
                    <button onClick={() => { setIsEditingProfile(false); setSaveNotice('Saved teacher contact & office hours.'); }} className="px-3 py-1.5 rounded bg-amber-500 text-slate-950 font-bold">Save Profile</button>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-3">
              <h2 className="text-sm font-bold text-white">Assigned Mentee Cohort ({campus.code})</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {(baseTeacher.mentees || []).map((m) => (
                  <div key={m.rollNo} className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 space-y-1">
                    <div className="flex justify-between font-mono text-amber-400 font-bold">
                      <span>{m.rollNo}</span>
                      <span>{m.attendance}</span>
                    </div>
                    <div className="text-white font-bold text-sm">{m.name}</div>
                    <div className="text-slate-400">{m.classSec}</div>
                    <div className="text-slate-300 pt-1">{m.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'MARKS_ENTRY' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-slate-800 text-xs">
              <div>
                <label className="text-slate-400 font-bold mr-2 uppercase">Select Class & Section:</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-amber-400 font-bold"
                >
                  <option value="1st PUC PCMB-A">1st PUC PCMB-A</option>
                  <option value="1st PUC PCMC-A">1st PUC PCMC-A</option>
                  <option value="2nd PUC CEBA-A">2nd PUC CEBA-A</option>
                  <option value="Class 10-A">Class 10-A</option>
                </select>
              </div>
              <button onClick={handleSaveAll} className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
                Save Class Marks Ledger
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">UT-1 Marks (25)</th>
                    <th className="p-3">Mid-Term (50)</th>
                    <th className="p-3">Preparatory (70)</th>
                    <th className="p-3">Overall %</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 font-mono">
                  {students.map((s) => {
                    const pct = (((s.ut1 + s.midTerm + s.preparatory) / 145) * 100).toFixed(1);
                    return (
                      <tr key={s.rollNo}>
                        <td className="p-3 text-amber-400 font-bold">{s.rollNo}</td>
                        <td className="p-3 font-sans font-semibold text-white">{s.name}</td>
                        <td className="p-3">
                          <input type="number" max={25} value={s.ut1} onChange={(e) => handleMarksChange(s.rollNo, 'ut1', e.target.value)} className="w-20 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-emerald-400 font-bold" />
                        </td>
                        <td className="p-3">
                          <input type="number" max={50} value={s.midTerm} onChange={(e) => handleMarksChange(s.rollNo, 'midTerm', e.target.value)} className="w-20 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-blue-400 font-bold" />
                        </td>
                        <td className="p-3">
                          <input type="number" max={70} value={s.preparatory} onChange={(e) => handleMarksChange(s.rollNo, 'preparatory', e.target.value)} className="w-20 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-indigo-300 font-bold" />
                        </td>
                        <td className="p-3 text-white font-bold">{pct}%</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'ATTENDANCE' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800 text-xs">
              <span className="font-bold text-white text-sm">Attendance Roster for {selectedClass}</span>
              <button onClick={handleSaveAll} className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
                Save Attendance Roster
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Attended / Total</th>
                    <th className="p-3">Attendance %</th>
                    <th className="p-3">Shortage Status</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 font-mono">
                  {students.map((s) => {
                    const attPct = ((s.attended / s.totalClasses) * 100).toFixed(1);
                    const isShortage = attPct < 75.0;
                    return (
                      <tr key={s.rollNo}>
                        <td className="p-3 text-amber-400 font-bold">{s.rollNo}</td>
                        <td className="p-3 font-sans font-semibold text-white">{s.name}</td>
                        <td className="p-3 text-slate-300">{s.attended} / {s.totalClasses}</td>
                        <td className="p-3 font-bold text-white">{attPct}%</td>
                        <td className="p-3 font-sans">
                          {isShortage ? (
                            <span className="px-2.5 py-1 rounded bg-rose-950 text-rose-300 border border-rose-800 text-xs font-bold">
                              ⚠️ ATTENDANCE SHORTAGE (&lt;75%)
                            </span>
                          ) : (
                            <span className="px-2.5 py-1 rounded bg-emerald-950 text-emerald-400 text-xs font-bold">
                              NORMAL
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-right font-sans space-x-1">
                          <button onClick={() => handleAttChange(s.rollNo, 1)} className="px-2.5 py-1 rounded bg-slate-800 text-emerald-400 font-bold">+</button>
                          <button onClick={() => handleAttChange(s.rollNo, -1)} className="px-2.5 py-1 rounded bg-slate-800 text-rose-400 font-bold">-</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'REPORT' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white">{baseTeacher.individualReport?.title || 'Faculty Operational Report'}</h2>
              <p className="text-xs text-slate-400">{baseTeacher.individualReport?.preparedBy || baseTeacher.name}</p>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">{baseTeacher.individualReport?.summary}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
              {(baseTeacher.individualReport?.kpis || []).map((k, i) => (
                <div key={i} className="p-3.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-slate-500 font-sans text-[10px] uppercase font-bold">{k.label}</div>
                  <div className="text-amber-400 font-bold text-sm mt-1">{k.value}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}