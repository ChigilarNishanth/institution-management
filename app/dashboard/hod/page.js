'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { campusRegistry, ALL_DEPARTMENTS } from '@/lib/campusData';

const DEPT_MODULES_PRESET = {
  Chemistry: [
    { id: 1, title: 'Module 1: Chemical Bonding & Structure', topics: 'Ionic, Covalent, VSEPR Theory, Molecular Orbitals', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Thermodynamics & Energetics', topics: 'Enthalpy, Entropy, Gibbs Free Energy, Laws of Thermo', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Volumetric & Qualitative Analysis', topics: 'Titration standards, salt analysis, lab record verification', exam: 'Preparatory Exam', status: 'Pending' }
  ],
  Physics: [
    { id: 1, title: 'Module 1: Electrostatics & Current Electricity', topics: 'Gauss Law, Capacitors, Kirchhoff Rules, Wheatstone Bridge', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Optics & Wave Phenomena', topics: 'Ray Optics, Refraction, Interference, Diffraction', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Mechanics & Bench Practicals', topics: 'Focal length, meter bridge, sonometer apparatus checks', exam: 'Preparatory Exam', status: 'Pending' }
  ],
  Mathematics: [
    { id: 1, title: 'Module 1: Relations, Functions & Matrices', topics: 'Invertible functions, determinants, system of linear equations', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Differential & Integral Calculus', topics: 'Continuity, differentiability, definite integrals, differential equations', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Vectors, 3D Geometry & Probability', topics: 'Direction cosines, planes/lines, Bayes theorem drills', exam: 'Preparatory Exam', status: 'Pending' }
  ],
  'Computer Science': [
    { id: 1, title: 'Module 1: Data Structures & Problem Solving', topics: 'Stacks, queues, trees, recursion trace & complexity', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Relational Databases & SQL', topics: 'Normalization, ER modeling, joins, transactions & keys', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Programming & Lab Practicals', topics: 'File handling, modular functions, lab execution rubrics', exam: 'Preparatory Exam', status: 'Pending' }
  ],
  Biology: [
    { id: 1, title: 'Module 1: Genetics & Molecular Basis', topics: 'Mendelian inheritance, DNA replication, transcription, translation', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Human Physiology & Immunity', topics: 'Neural/endocrine control, organs, pathogens & defense', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Microscopy & Specimen Practicals', topics: 'Slide preparation, permanent mounts, spotting records', exam: 'Preparatory Exam', status: 'Pending' }
  ],
  Commerce: [
    { id: 1, title: 'Module 1: Partnership & Company Accounts', topics: 'Admission/retirement of partners, share capital, ledger balances', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Business Studies & Management', topics: 'Principles of management, planning, organizing, financial markets', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Economics & Case Problem Sets', topics: 'National income, demand/supply, fiscal & monetary policy', exam: 'Preparatory Exam', status: 'Pending' }
  ],
  English: [
    { id: 1, title: 'Module 1: Prose & Narrative Comprehension', topics: 'Themes, character analysis, inference & summary writing', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Poetry & Literary Devices', topics: 'Meter, imagery, tone, stanza interpretation', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Composition, Grammar & Spoken Fluency', topics: 'Letter/report drafting, clauses, reading & viva assessment', exam: 'Preparatory Exam', status: 'Pending' }
  ],
  Kannada: [
    { id: 1, title: 'Module 1: Gadya & Vachana Sahitya', topics: 'Gadya bhaga arthavivechane, vachana tatva & bhavartha', exam: 'Unit Test 1', status: 'Completed' },
    { id: 2, title: 'Module 2: Padya & Chandasu / Alankara', topics: 'Kavya rasaswadane, chandassu, alankara & sandhi-samasa', exam: 'Mid-Term', status: 'In Progress' },
    { id: 3, title: 'Module 3: Prabandha, Patra Lekhana & Bhasha Abhyasa', topics: 'Prabandha rachane, patra lekhanas, bhasha sudharane', exam: 'Preparatory Exam', status: 'Pending' }
  ]
};

export default function HodDashboard() {
  const [lockedDept, setLockedDept] = useState('Chemistry');
  const [hodDept, setHodDept] = useState('Chemistry');
  const [isDeptLocked, setIsDeptLocked] = useState(true);
  const [userCampus, setUserCampus] = useState('Chikmagalur Main Campus');
  const [activeTab, setActiveTab] = useState('SYLLABUS_MODULES');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const d = cookies.find(x => x.startsWith('user_dept='));
    const c = cookies.find(x => x.startsWith('user_campus='));
    const r = cookies.find(x => x.startsWith('user_role='));

    const roleVal = r ? decodeURIComponent(r.split('=')[1]) : 'HOD';
    const deptVal = d ? decodeURIComponent(d.split('=')[1]) : 'Chemistry';
    const validDept = ALL_DEPARTMENTS.includes(deptVal) ? deptVal : 'Chemistry';

    setLockedDept(validDept);
    setHodDept(validDept);
    // Lock HOD accounts strictly to their assigned department; allow switching only if role is CHAIRMAN
    setIsDeptLocked(roleVal !== 'CHAIRMAN');

    if (c) setUserCampus(decodeURIComponent(c.split('=')[1]));
  }, []);

  const effectiveDept = isDeptLocked ? lockedDept : hodDept;
  const campus = campusRegistry[userCampus] || campusRegistry['Chikmagalur Main Campus'];
  const deptInfo = campus.departments[effectiveDept] || campus.departments.Chemistry;

  const [syllabusByKey, setSyllabusByKey] = useState({});
  const [modulesByKey, setModulesByKey] = useState({});
  const [contact, setContact] = useState({
    phone: deptInfo.phone,
    email: deptInfo.email,
    cabin: deptInfo.cabin,
    hours: deptInfo.hours
  });
  const [newMod, setNewMod] = useState({ title: '', topics: '', exam: 'Mid-Term' });
  const [saveBanner, setSaveBanner] = useState('');

  const deptKey = `${userCampus}::${effectiveDept}`;
  const currentSyllabusPct = syllabusByKey[deptKey] ?? (deptInfo.syllabusPct || 85);
  const currentModules = modulesByKey[deptKey] || (DEPT_MODULES_PRESET[effectiveDept] || DEPT_MODULES_PRESET.Chemistry);

  useEffect(() => {
    setContact({
      phone: deptInfo.phone,
      email: deptInfo.email,
      cabin: deptInfo.cabin,
      hours: deptInfo.hours
    });
    setIsEditing(false);
    setSaveBanner('');
  }, [userCampus, effectiveDept, deptInfo]);

  const handleAddModule = async (e) => {
    e.preventDefault();
    if (!newMod.title.trim()) return;
    const item = {
      id: currentModules.length + 1,
      title: newMod.title.trim(),
      topics: newMod.topics.trim() || `${effectiveDept} departmental topic coverage`,
      exam: newMod.exam,
      status: 'Pending'
    };
    const updated = [...currentModules, item];
    setModulesByKey(prev => ({ ...prev, [deptKey]: updated }));
    setNewMod({ title: '', topics: '', exam: 'Mid-Term' });

    await fetch('/api/syllabus', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        campus: userCampus,
        department: effectiveDept,
        moduleNumber: item.id,
        title: item.title,
        topics: item.topics,
        examMapping: item.exam
      })
    }).catch(() => {});

    setSaveBanner(`Added module "${item.title}" to ${effectiveDept} (${campus.code}).`);
    setTimeout(() => setSaveBanner(''), 3500);
  };

  const toggleStatus = (id) => {
    const updated = currentModules.map(m =>
      m.id === id
        ? { ...m, status: m.status === 'Completed' ? 'In Progress' : m.status === 'In Progress' ? 'Pending' : 'Completed' }
        : m
    );
    setModulesByKey(prev => ({ ...prev, [deptKey]: updated }));
  };

  const certifySyllabus = () => {
    setSyllabusByKey(prev => ({
      ...prev,
      [deptKey]: Math.min(100, (prev[deptKey] ?? (deptInfo.syllabusPct || 85)) + 5)
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-bold uppercase">
                {isDeptLocked ? `DEPT LOCKED • ${effectiveDept.toUpperCase()}` : `HOD AUTHORITY • ${effectiveDept.toUpperCase()}`}
              </span>
              <span className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">📍 {userCampus}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{deptInfo.hodName} — HOD ({effectiveDept})</h1>
            <p className="text-xs text-slate-400">{deptInfo.empId} • {deptInfo.qual} • {deptInfo.labStatus}</p>
          </div>
          <div className="flex items-center gap-2">
            {isDeptLocked ? (
              <span className="px-3 py-2 rounded bg-slate-950 border border-amber-500/40 text-xs text-amber-300 font-mono font-bold">
                Locked: {effectiveDept}
              </span>
            ) : (
              <select
                value={hodDept}
                onChange={(e) => setHodDept(e.target.value)}
                className="px-3 py-2 rounded bg-slate-950 border border-slate-700 text-xs text-amber-400 font-bold"
              >
                {ALL_DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            )}
            <Link href="/login" className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200">Logout</Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
          <button onClick={() => setActiveTab('SYLLABUS_MODULES')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'SYLLABUS_MODULES' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Syllabus & Modules ({currentModules.length})</button>
          <button onClick={() => setActiveTab('OPERATIONS')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'OPERATIONS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Dept Marks & Students</button>
          <button onClick={() => setActiveTab('REPORT')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'REPORT' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Individual Report</button>
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Profile</button>
        </div>

        {saveBanner && (
          <div className="p-3 rounded-lg bg-emerald-950/70 border border-emerald-700 text-emerald-300 text-xs font-semibold">
            {saveBanner}
          </div>
        )}

        {activeTab === 'SYLLABUS_MODULES' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-3">
                <h2 className="text-base font-bold text-white">Department Module Roster ({effectiveDept})</h2>
                <div className="space-y-3">
                  {currentModules.map((m) => (
                    <div key={m.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 flex items-start justify-between gap-3">
                      <div>
                        <div className="font-bold text-white text-sm">{m.title}</div>
                        <div className="text-slate-400 mt-1">{m.topics}</div>
                        <div className="mt-2 flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-400 border border-slate-800 text-[10px] font-bold">{m.exam}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${m.status === 'Completed' ? 'bg-emerald-950 text-emerald-400' : m.status === 'In Progress' ? 'bg-amber-950 text-amber-300' : 'bg-slate-900 text-slate-400'}`}>
                            {m.status}
                          </span>
                        </div>
                      </div>
                      <button onClick={() => toggleStatus(m.id)} className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold">
                        Toggle Status
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleAddModule} className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4">
                <h2 className="text-base font-bold text-white">+ Map {effectiveDept} Course Module</h2>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Module Title</label>
                  <input
                    type="text"
                    required
                    placeholder={`e.g., ${effectiveDept} Unit / Practical Module`}
                    value={newMod.title}
                    onChange={(e) => setNewMod({ ...newMod, title: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Chapter Topics & Breakdown</label>
                  <textarea
                    rows={3}
                    placeholder={`Key ${effectiveDept} topics, lab experiments, or evaluation units`}
                    value={newMod.topics}
                    onChange={(e) => setNewMod({ ...newMod, topics: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Map to Term Exam</label>
                  <select
                    value={newMod.exam}
                    onChange={(e) => setNewMod({ ...newMod, exam: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white font-bold"
                  >
                    <option value="Unit Test 1">Unit Test 1</option>
                    <option value="Mid-Term">Mid-Term</option>
                    <option value="Preparatory Exam">Preparatory Exam</option>
                    <option value="Annual Board Exam">Annual Board Exam</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
                  Add Module to {effectiveDept} Syllabus
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'OPERATIONS' && (
          <div className="space-y-5">
            <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs">
              <div>
                <div className="font-bold text-white text-sm">{effectiveDept} Department Authority — Syllabus & Lab Sign-Off</div>
                <div className="text-slate-400 mt-0.5">{deptInfo.labStatus} • Syllabus Completion: <span className="text-emerald-400 font-mono font-bold">{currentSyllabusPct}%</span></div>
              </div>
              <button onClick={certifySyllabus} className="px-4 py-2 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold">
                Certify +5% Syllabus Progress
              </button>
            </div>

            <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                    <th className="p-3">Roll No</th>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Class & Sec</th>
                    <th className="p-3">Unit Test 1 (25)</th>
                    <th className="p-3">Mid-Term (50)</th>
                    <th className="p-3">Preparatory (70)</th>
                    <th className="p-3">Attendance</th>
                    <th className="p-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70 font-mono">
                  {campus.students.map((s, i) => (
                    <tr key={i}>
                      <td className="p-3 text-amber-400 font-bold">{s.rollNo}</td>
                      <td className="p-3 font-sans font-semibold text-white">{s.name}</td>
                      <td className="p-3 text-slate-300">{s.classSec}</td>
                      <td className="p-3 text-emerald-400">{s.ut1}</td>
                      <td className="p-3 text-blue-400">{s.midTerm}</td>
                      <td className="p-3 text-indigo-300">{s.preparatory}</td>
                      <td className="p-3 text-white font-bold">{s.attendance}</td>
                      <td className="p-3 text-right font-sans text-amber-300 text-xs font-bold">{s.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'REPORT' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white">{userCampus} — {effectiveDept} HOD Operational Report</h2>
              <p className="text-xs text-slate-400">Prepared by {deptInfo.hodName} ({deptInfo.empId})</p>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              Individual HOD report for {deptInfo.hodName} leading {effectiveDept} at {userCampus}. Facility/Lab readiness: {deptInfo.labStatus}. Certified syllabus completion: {currentSyllabusPct}%.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-3.5 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans text-[10px] uppercase font-bold">Department</div><div className="text-amber-400 font-bold text-sm mt-1">{effectiveDept}</div></div>
              <div className="p-3.5 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans text-[10px] uppercase font-bold">Syllabus</div><div className="text-emerald-400 font-bold text-sm mt-1">{currentSyllabusPct}%</div></div>
              <div className="p-3.5 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans text-[10px] uppercase font-bold">Modules</div><div className="text-white font-bold text-sm mt-1">{currentModules.length}</div></div>
              <div className="p-3.5 rounded bg-slate-950 border border-slate-800"><div className="text-slate-500 font-sans text-[10px] uppercase font-bold">Campus</div><div className="text-amber-300 font-bold text-sm mt-1">{campus.code}</div></div>
            </div>
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <div className="lg:col-span-4 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
              <div className="font-bold text-white text-sm pb-2 border-b border-slate-800">Locked Administrative Fields</div>
              <div className="flex justify-between"><span className="text-slate-500">Name:</span><span className="text-white font-bold">{deptInfo.hodName}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Department:</span><span className="text-amber-300 font-bold">{effectiveDept}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Experience:</span><span className="text-slate-300">{deptInfo.experience}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Compensation:</span><span className="text-amber-400 font-mono">{deptInfo.compensation}</span></div>
            </div>
            <div className="lg:col-span-8 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-3">
              <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                <span className="font-bold text-white text-sm">Editable Basic Info ({effectiveDept} HOD)</span>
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