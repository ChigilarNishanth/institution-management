'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { campusRegistry } from '@/lib/campusData';

export default function AdminDashboard() {
  const [userCampus, setUserCampus] = useState('Chikmagalur Main Campus');
  const [activeTab, setActiveTab] = useState('OPERATIONS');
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const c = cookies.find(x => x.startsWith('user_campus='));
    if (c) setUserCampus(decodeURIComponent(c.split('=')[1]));
  }, []);

  const campus = campusRegistry[userCampus] || campusRegistry['Chikmagalur Main Campus'];
  const admin = campus.adminStaff;
  const [accounts, setAccounts] = useState(admin.accounts || []);
  const [contact, setContact] = useState({ phone: admin.phone, email: admin.email, cabin: admin.cabin, hours: admin.hours });

  // New user / profile form state
  const [newUser, setNewUser] = useState({
    fullName: '',
    username: '',
    role: 'TEACHING_STAFF',
    department: 'Chemistry',
    scopeNote: ''
  });
  const [createdNotice, setCreatedNotice] = useState('');

  useEffect(() => {
    setAccounts(admin.accounts || []);
    setContact({ phone: admin.phone, email: admin.email, cabin: admin.cabin, hours: admin.hours });
    setCreatedNotice('');
  }, [userCampus, admin]);

  const safeAccounts = Array.isArray(accounts) ? accounts : [];

  const toggleAcc = (idx) => {
    setAccounts(prev => (Array.isArray(prev) ? prev : []).map((a, i) => i === idx ? { ...a, active: !a.active } : a));
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUser.username.trim() || !newUser.fullName.trim()) return;

    const scopeLabel = newUser.role === 'HOD'
      ? `${campus.code} ${newUser.department} Dept Only (${newUser.fullName.trim()})`
      : `${userCampus} — ${newUser.fullName.trim()}${newUser.scopeNote.trim() ? ` (${newUser.scopeNote.trim()})` : ''}`;

    const entry = {
      user: newUser.username.trim(),
      role: newUser.role,
      scope: scopeLabel,
      active: true
    };

    setAccounts(prev => [entry, ...(Array.isArray(prev) ? prev : [])]);
    setCreatedNotice(`Created ${newUser.role} profile "${newUser.fullName.trim()}" (${entry.user}) for ${userCampus}.`);
    setNewUser({ fullName: '', username: '', role: 'TEACHING_STAFF', department: 'Chemistry', scopeNote: '' });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-bold uppercase">SYSTEM ADMIN</span>
              <span className="px-3 py-1 rounded bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[11px] font-bold">📍 {userCampus}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{admin.name} — System Administration</h1>
            <p className="text-xs text-slate-400">{admin.empId} • {admin.role} • Creates & manages profiles for {userCampus}</p>
          </div>
          <Link href="/login" className="px-3.5 py-2 rounded bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200">Logout</Link>
        </div>

        <div className="flex flex-wrap gap-2 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
          <button onClick={() => setActiveTab('OPERATIONS')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'OPERATIONS' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>Campus Role Controls ({safeAccounts.length})</button>
          <button onClick={() => setActiveTab('CREATE_USER')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'CREATE_USER' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>+ Create Profile / User</button>
          <button onClick={() => setActiveTab('REPORT')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'REPORT' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Individual Report</button>
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}>My Profile</button>
        </div>

        {activeTab === 'OPERATIONS' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                  <th className="p-3">Account User</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Scope & Profile</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Operation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 font-mono">
                {safeAccounts.map((acc, idx) => (
                  <tr key={idx}>
                    <td className="p-3 text-amber-400 font-bold">{acc.user}</td>
                    <td className="p-3 text-white">{acc.role}</td>
                    <td className="p-3 font-sans text-slate-300">{acc.scope}</td>
                    <td className="p-3 font-sans text-emerald-400">{acc.active ? 'Enabled' : 'Paused'}</td>
                    <td className="p-3 text-right font-sans">
                      <button onClick={() => toggleAcc(idx)} className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white">Toggle</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'CREATE_USER' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-5 max-w-2xl text-xs">
            <div>
              <h2 className="text-base font-bold text-white">Create New User / Profile ({userCampus})</h2>
              <p className="text-slate-400 mt-0.5">System Admin provisions campus-scoped accounts for staff, officers, HODs, or students.</p>
            </div>

            {createdNotice && (
              <div className="p-3 rounded bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 font-semibold">
                {createdNotice}
              </div>
            )}

            <form onSubmit={handleCreateUser} className="space-y-4">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Ramesh Kulkarni"
                  value={newUser.fullName}
                  onChange={(e) => setNewUser({ ...newUser, fullName: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Username</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., ckm_teacher_2"
                  value={newUser.username}
                  onChange={(e) => setNewUser({ ...newUser, username: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white font-mono"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Role</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
                    className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white"
                  >
                    <option value="TEACHING_STAFF">TEACHING_STAFF</option>
                    <option value="NON_TEACHING_STAFF">NON_TEACHING_STAFF</option>
                    <option value="HOD">HOD</option>
                    <option value="ADMISSION">ADMISSION</option>
                    <option value="TRUST">TRUST</option>
                    <option value="PRINCIPAL">PRINCIPAL</option>
                    <option value="STUDENT">STUDENT</option>
                  </select>
                </div>

                {newUser.role === 'HOD' && (
                  <div>
                    <label className="block text-amber-400 font-bold mb-1">Department Lock</label>
                    <select
                      value={newUser.department}
                      onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                      className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white"
                    >
                      <option value="Chemistry">Chemistry</option>
                      <option value="Physics">Physics</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Commerce">Commerce</option>
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Responsibility / Assignment Note</label>
                <input
                  type="text"
                  placeholder="e.g., 1st PUC PCMB Lab & Timetable"
                  value={newUser.scopeNote}
                  onChange={(e) => setNewUser({ ...newUser, scopeNote: e.target.value })}
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-800 text-white"
                />
              </div>

              <button type="submit" className="px-4 py-2.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs">
                Create Profile in {userCampus}
              </button>
            </form>
          </div>
        )}

        {activeTab === 'REPORT' && (
          <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-lg font-bold text-white">{admin.individualReport.title}</h2>
              <p className="text-xs text-slate-400">{admin.individualReport.preparedBy}</p>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">{admin.individualReport.summary}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 font-mono text-xs">
              {admin.individualReport.kpis.map((k, i) => (
                <div key={i} className="p-3.5 rounded bg-slate-950 border border-slate-800">
                  <div className="text-slate-500 font-sans text-[10px] uppercase font-bold">{k.label}</div>
                  <div className="text-amber-400 font-bold text-sm mt-1">{k.value}</div>
                </div>
              ))}
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {admin.individualReport.actionItems.map((act, i) => (
                <li key={i} className="p-3 rounded bg-slate-950 border border-slate-800/80">• {act}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
            <div className="lg:col-span-4 rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-2">
              <div className="font-bold text-white text-sm pb-2 border-b border-slate-800">Locked Administrative Fields</div>
              <div className="flex justify-between"><span className="text-slate-500">Name:</span><span className="text-white font-bold">{admin.name}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Experience:</span><span className="text-slate-300">{admin.experience}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Compensation:</span><span className="text-amber-400 font-mono">{admin.compensation}</span></div>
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