'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { campusRegistry } from '@/lib/campusData';

export default function AdmissionDashboard() {
  const [userCampus, setUserCampus] = useState('Chikmagalur Main Campus');
  const [selectedApp, setSelectedApp] = useState(null);

  useEffect(() => {
    const cookies = document.cookie.split('; ');
    const c = cookies.find(x => x.startsWith('user_campus='));
    if (c) setUserCampus(decodeURIComponent(c.split('=')[1]));

    const onAfterPrint = () => setSelectedApp(null);
    window.addEventListener('afterprint', onAfterPrint);
    return () => window.removeEventListener('afterprint', onAfterPrint);
  }, []);

  const campus = campusRegistry[userCampus] || campusRegistry['Chikmagalur Main Campus'];
  const officer = campus.admissionOfficer;

  const handlePrintCertificate = (app) => {
    setSelectedApp(app);
    setTimeout(() => {
      window.print();
      setTimeout(() => setSelectedApp(null), 500);
    }, 150);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6 print:hidden">
        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded bg-slate-800 text-amber-400 text-[11px] font-bold uppercase">ADMISSION OFFICE</span>
              <span className="px-3 py-1 rounded bg-amber-500/10 text-amber-300 text-[11px] font-bold">📍 {userCampus}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{officer.name} — Admission Desk</h1>
          </div>
          <Link href="/login" className="px-3.5 py-2 rounded bg-slate-800 text-xs font-semibold text-slate-200">Logout</Link>
        </div>

        <div className="rounded-xl bg-slate-900 border border-slate-800 p-6 overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950 text-slate-400">
                <th className="p-3">App ID</th>
                <th className="p-3">Student Name</th>
                <th className="p-3">Stream</th>
                <th className="p-3">TC Verified</th>
                <th className="p-3">Fee Status</th>
                <th className="p-3 text-right">Official Document</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 font-mono">
              {officer.applications.map((app) => (
                <tr key={app.id}>
                  <td className="p-3 text-amber-400 font-bold">{app.id}</td>
                  <td className="p-3 font-sans font-semibold text-white">{app.studentName}</td>
                  <td className="p-3 font-sans text-slate-300">{app.stream}</td>
                  <td className="p-3 font-sans text-emerald-400">{app.tcVerified ? 'Verified' : 'Pending'}</td>
                  <td className="p-3 font-sans text-amber-300">{app.feeStatus}</td>
                  <td className="p-3 text-right font-sans">
                    <button
                      onClick={() => handlePrintCertificate(app)}
                      className="px-3 py-1.5 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs"
                    >
                      Print TC / Confirmation Receipt
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedApp && (
        <div className="hidden print:block fixed inset-0 bg-white text-black p-10 space-y-6 font-serif">
          <div className="text-center border-b-2 border-black pb-4">
            <h1 className="text-2xl font-bold uppercase">Chigilar Educational Institutions</h1>
            <p className="text-sm">{userCampus} — Admission & Registration Desk</p>
          </div>
          <div className="text-center font-bold text-lg underline uppercase">
            Official Admission Confirmation & TC Receipt
          </div>
          <div className="space-y-3 text-sm font-sans">
            <div><strong>Application ID:</strong> {selectedApp.id}</div>
            <div><strong>Student Name:</strong> {selectedApp.studentName}</div>
            <div><strong>Academic Stream:</strong> {selectedApp.stream}</div>
            <div><strong>Transfer Certificate (TC):</strong> Verified</div>
            <div><strong>Fee Clearance:</strong> {selectedApp.feeStatus}</div>
            <div><strong>Issuing Authority:</strong> {officer.name} ({officer.empId})</div>
          </div>
          <div className="pt-20 flex justify-between text-xs font-sans">
            <div>Date: {new Date().toLocaleDateString()}</div>
            <div>Authorized Institutional Seal & Signature</div>
          </div>
        </div>
      )}
    </div>
  );
}