'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function EmployeesDashboard() {
  const [subRole, setSubRole] = useState('TEACHING_STAFF');
  const [hodDept, setHodDept] = useState('Chemistry');
  const [activeTab, setActiveTab] = useState('DIRECTORY'); // 'DIRECTORY', 'TIMETABLE', 'PROFILE'
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const subCookie = cookies.find(c => c.startsWith('employee_sub_role='));
    const deptCookie = cookies.find(c => c.startsWith('user_dept='));
    if (subCookie) setSubRole(subCookie.split('=')[1]);
    if (deptCookie) setHodDept(deptCookie.split('=')[1]);
  }, []);

  const [profile, setProfile] = useState({
    fullName: 'Raghavendra Kulkarni',
    designation: 'Employee — Senior Lecturer',
    experience: '11 Years', // LOCKED
    salary: 'Rs. 85,000 / Month (Mock)', // LOCKED
    phone: '+91 90000 22201',
    personalEmail: 'r.kulkarni.mock@demo-mail.in',
    cabinNo: 'Science Wing - Room 104',
    officeHours: '03:30 PM - 04:45 PM',
    specialization: 'PUC & High School Chemistry'
  });

  // Employees across all wings and departments (synthetic mock data)
  const allEmployees = [
    { name: 'Raghavendra Kulkarni', dept: 'Chemistry', wing: 'Teaching', role: 'Lecturer' },
    { name: 'Kavitha Deshmukh', dept: 'Chemistry', wing: 'Teaching', role: 'HOD' },
    { name: 'Harishchandra Naik', dept: 'Physics', wing: 'Teaching', role: 'HOD' },
    { name: 'Spoorthi Hegde', dept: 'Mathematics', wing: 'Teaching', role: 'Lecturer' },
    { name: 'Prashanth Shetty', dept: 'Commerce', wing: 'Teaching', role: 'HOD' },
    { name: 'Suresh Hosamani', dept: 'Lab & Campus Support', wing: 'Non-Teaching', role: 'Lab Assistant' },
    { name: 'Latha Kamath', dept: 'Hostel & Front Desk', wing: 'Non-Teaching', role: 'Support Staff' },
    { name: 'Mohan Rao', dept: 'Academic Administration', wing: 'Leadership', role: 'Principal' },
  ];

  const visibleEmployees = subRole === 'HOD'
    ? allEmployees.filter(e => e.dept === hodDept)
    : allEmployees;

  const scheduleRows = [
    { time: '09:00 AM - 10:00 AM', unit: '2nd PUC PCMB-A', activity: 'Chemistry Lecture (Mock)' },
    { time: '10:15 AM - 11:15 AM', unit: 'Class 10-A', activity: 'High School Science Session (Mock)' },
    { time: '02:00 PM - 03:00 PM', unit: 'All Wings', activity: 'Cross-Wing Academic & Ops Sync (Mock)' },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-gray-950 to-black text-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 rounded-2xl bg-gray-900/60 border border-emerald-500/30 backdrop-blur-xl">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase mb-2">
              PORTAL 03 • EMPLOYEES (ALL WINGS & DEPARTMENTS)
            </span>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white">Employees Portal</h1>
            <p className="text-xs text-gray-400">
              Active Track: <strong className="text-emerald-300">{subRole.replace('_', ' ')}</strong>
              {subRole === 'HOD' ? ` • Locked to ${hodDept}` : ' • Employees Present Across Teaching, Non-Teaching & Administration'}
            </p>
          </div>
          <Link href="/login" className="px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs text-gray-300 mt-4 md:mt-0">Logout</Link>
        </div>

        <div className="flex flex-wrap gap-2 bg-gray-900/40 p-3 rounded-xl border border-gray-800">
          <button onClick={() => setActiveTab('DIRECTORY')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'DIRECTORY' ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            Employees Roster ({visibleEmployees.length})
          </button>
          <button onClick={() => setActiveTab('TIMETABLE')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'TIMETABLE' ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            Duty & Class Schedule
          </button>
          <button onClick={() => setActiveTab('PROFILE')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'PROFILE' ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-400'}`}>
            My Profile
          </button>
        </div>

        {activeTab === 'DIRECTORY' && (
          <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 bg-gray-950/60">
                  <th className="p-3">Employee Name</th>
                  <th className="p-3">Department / Unit</th>
                  <th className="p-3">Wing</th>
                  <th className="p-3 text-right">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {visibleEmployees.map((emp, i) => (
                  <tr key={i} className="hover:bg-gray-800/30">
                    <td className="p-3 font-bold text-white">{emp.name}</td>
                    <td className="p-3 text-gray-300">{emp.dept}</td>
                    <td className="p-3 font-mono text-xs text-emerald-400">{emp.wing}</td>
                    <td className="p-3 text-right font-mono text-xs text-amber-300">{emp.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'TIMETABLE' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {scheduleRows.map((s, i) => (
              <div key={i} className="p-4 rounded-xl border border-gray-800 bg-gray-900/60 space-y-1 text-xs">
                <div className="font-mono text-emerald-400 font-bold">{s.time}</div>
                <div className="text-white font-bold text-sm">{s.activity}</div>
                <div className="text-gray-400">{s.unit}</div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'PROFILE' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 space-y-2 text-xs">
              <div className="font-bold text-white">Locked Administrative Record</div>
              <div className="flex justify-between"><span className="text-gray-500">Name:</span><span className="text-white font-bold">{profile.fullName}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Designation:</span><span className="text-gray-300">{profile.designation}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Experience:</span><span className="text-gray-300">{profile.experience}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Compensation:</span><span className="text-emerald-400 font-mono">{profile.salary}</span></div>
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-gray-800 bg-gray-900/60 p-6 space-y-3 text-xs">
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <span className="font-bold text-white text-sm">Editable Basic Profile Info</span>
                {!isEditing && <button onClick={() => setIsEditing(true)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold">Edit Basic Info</button>}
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
              <div>
                <label className="block text-gray-400 mb-1">Specialization / Area</label>
                <input type="text" disabled={!isEditing} value={profile.specialization} onChange={(e) => setProfile({...profile, specialization: e.target.value})} className="w-full px-3 py-2 rounded-lg bg-gray-950 border border-gray-800 text-white disabled:opacity-60" />
              </div>
              {isEditing && (
                <div className="flex justify-end gap-2">
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg bg-gray-800 text-gray-300">Cancel</button>
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-bold">Save Changes</button>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}