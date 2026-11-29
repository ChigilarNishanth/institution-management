'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function HomePage() {
  const [activeCampus, setActiveCampus] = useState('CHIKMAGALUR');
  const [selectedStream, setSelectedStream] = useState('PCMB');
  const [activeNoticeTab, setActiveNoticeTab] = useState('ADMISSIONS');

  const campuses = {
    CHIKMAGALUR: {
      name: 'Chikmagalur Main Campus',
      subtitle: 'Chigilar High School & Pre-University College',
      location: 'Main Road, Chikmagalur, Karnataka',
      boardAffiliation: 'Karnataka School Examination and Assessment Board (KSEAB) & PU Board',
      summary: 'The flagship campus of Chigilar Educational Institutions, established to provide value-based, disciplined, and rigorous academic education. The campus spans modern science and computer laboratories, a central library, and structured board evaluation wings for High School and Pre-University students.',
      wings: [
        { title: 'High School Division (Classes 8 to 10)', desc: 'State syllabus with integrated foundation modules in Mathematics, Science, Social Studies, and Languages. Features periodic unit evaluations and diagnostic tests.' },
        { title: 'PUC Science Division (PCMB & PCMC)', desc: 'Rigorous laboratory practicals, subject-wise theoretical drills, and continuous progress monitoring for state board and competitive readiness.' },
        { title: 'PUC Commerce Division (CEBA & SEBA)', desc: 'In-depth accountancy ledger practice, business studies case exercises, economics analytics, and applied quantitative statistics.' },
      ],
      infrastructure: ['Physics, Chemistry & Biology Labs', 'Computer Center with High-Speed Connectivity', 'Auditorium & Seminar Hall', 'Residential Hostel Facilities for Boys & Girls']
    },
    SHIVAMOGGA: {
      name: 'Shivamogga Regional Campus',
      subtitle: 'Chigilar PU & Residential Academy',
      location: 'Nehru Extension, Shivamogga, Karnataka',
      boardAffiliation: 'Department of Pre-University Education, Government of Karnataka',
      summary: 'Designed as a regional academic hub for Malnad region students, offering structured day scholar and residential programs. Emphasizes daily study hours, evening tutorial sessions, and continuous parent-teacher engagement.',
      wings: [
        { title: '1st & 2nd PUC Science (PCMB / PCMS)', desc: 'Syllabus completion schedule with practical record tracking and weekly unit test evaluation.' },
        { title: '1st & 2nd PUC Commerce (CEBA)', desc: 'Foundational accounting, economics analysis, business organization, and numerical practice.' },
        { title: 'Academic Counseling & Mentorship', desc: 'Faculty mentors assigned to student batches to monitor attendance, subject performance, and academic remediation.' },
      ],
      infrastructure: ['Spacious Classrooms with Audio-Visual Equipment', 'Dedicated Study Halls', 'Campus Health Clinic', 'Sports Ground & Activity Center']
    },
    BENGALURU: {
      name: 'Bengaluru South Campus',
      subtitle: 'Chigilar High School & Pre-University Centre',
      location: 'Banashankari Extension, Bengaluru, Karnataka',
      boardAffiliation: 'Karnataka State High School & Pre-University Framework',
      summary: 'An urban educational center combining traditional academic discipline with modern learning resources. Provides comprehensive High School and PUC education with clear role-based institutional management.',
      wings: [
        { title: 'High School Division (Classes 9 & 10)', desc: 'Emphasis on conceptual mastery, periodic mock board examinations, and subject remediation.' },
        { title: 'PUC Science & Commerce (PCMC & SEBA)', desc: 'Modern computer science and statistics laboratories paired with continuous faculty feedback.' },
        { title: 'Administrative & Admission Desk', desc: 'On-site student documentation, eligibility verification, scholarship assistance, and parent briefings.' },
      ],
      infrastructure: ['Advanced Digital Computer Lab', 'Comprehensive Reference Library', 'Language & Communication Lab', 'Student Cafeteria']
    }
  };

  const streams = {
    PCMB: {
      label: 'PCMB — Physics, Chemistry, Mathematics, Biology',
      subjects: 'Physics, Chemistry, Mathematics, Biology + English & Kannada/Sanskrit',
      focus: 'Prepares students for higher education in Medicine, Veterinary Sciences, Agricultural Research, Biotechnology, and Pure Biological Sciences.',
      eligibility: 'Pass in SSLC / Class 10 Board Examination with qualifying marks in Science and Mathematics.'
    },
    PCMC: {
      label: 'PCMC — Physics, Chemistry, Mathematics, Computer Science',
      subjects: 'Physics, Chemistry, Mathematics, Computer Science + English & Kannada/Sanskrit',
      focus: 'Focuses on analytical physics, physical chemistry, advanced algebra/calculus, and computer programming fundamentals in C++ and Python.',
      eligibility: 'Pass in SSLC / Class 10 Board Examination with strong quantitative aptitude.'
    },
    CEBA: {
      label: 'CEBA — Computer Science, Economics, Business Studies, Accountancy',
      subjects: 'Computer Science, Economics, Business Studies, Accountancy + Languages',
      focus: 'Builds strong foundations in financial accounting principles, corporate business laws, micro/macro economics, and business computing.',
      eligibility: 'Pass in SSLC / Class 10 Board Examination.'
    },
    SEBA: {
      label: 'SEBA — Statistics, Economics, Business Studies, Accountancy',
      subjects: 'Statistics, Economics, Business Studies, Accountancy + Languages',
      focus: 'Combines statistical inference, data collection, economic forecasting, financial accounting, and managerial business studies.',
      eligibility: 'Pass in SSLC / Class 10 Board Examination.'
    }
  };

  const notices = {
    ADMISSIONS: [
      'Admissions Open for Academic Session 2026–27 for 1st PUC (Science & Commerce) and High School (Classes 8–10).',
      'Parents and candidates must submit SSLC / Class 10 marks card copy, Transfer Certificate (TC), Conduct Certificate, and recent photographs to the Admission Office.',
      'Merit-based fee concessions are evaluated directly by the Admission Office during document verification.'
    ],
    TRUST: [
      'Chigilar Educational Institutions is governed by the Board of Trustees under the Leadership of Founder & Chairman Nishanth T Chigilar.',
      'Trust grants and student welfare funds are managed with strict compliance and quarterly financial reporting.',
      'Infrastructure expansion projects for science laboratories and library resources have been sanctioned for the current academic year.'
    ],
    ACADEMICS: [
      'The academic year is structured into Unit Test 1, Mid-Term Board Examination, Unit Test 2, and Annual Preparatory Examinations.',
      'Student attendance is recorded daily; a minimum of 75% attendance in each subject is mandatory as per board regulations.',
      'Departmental Heads (HODs) conduct bi-weekly subject reviews with teaching faculty to ensure complete syllabus coverage.'
    ]
  };

  const currentCampus = campuses[activeCampus];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* Formal Header */}
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-lg bg-amber-500 text-slate-950 font-black text-lg flex items-center justify-center tracking-tight shrink-0 shadow-md">
              CEI
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Chigilar Educational Institutions
              </h1>
              <p className="text-xs text-slate-400">
                Karnataka High School & Pre-University Education Trust • Founder & Chairman: <span className="text-amber-400 font-semibold">Nishanth T Chigilar</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a href="#about" className="hidden sm:inline-block text-xs font-semibold text-slate-300 hover:text-white transition">About Trust</a>
            <a href="#campuses" className="hidden sm:inline-block text-xs font-semibold text-slate-300 hover:text-white transition">Campuses</a>
            <a href="#academics" className="hidden sm:inline-block text-xs font-semibold text-slate-300 hover:text-white transition">Academic Programs</a>
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold uppercase tracking-wider transition shadow"
            >
              Institutional Login Portal
            </Link>
          </div>
        </div>

        {/* Campus Selector Bar */}
        <div className="bg-slate-950 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 overflow-x-auto">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-2 shrink-0">
              Select Campus:
            </span>
            {Object.keys(campuses).map((key) => (
              <button
                key={key}
                onClick={() => setActiveCampus(key)}
                className={`px-3.5 py-1.5 rounded text-xs font-semibold transition shrink-0 ${
                  activeCampus === key
                    ? 'bg-slate-800 text-amber-400 border border-amber-500/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                {campuses[key].name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12 flex-grow w-full">
        
        {/* About & Chairman Welcome */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="inline-block px-3 py-1 rounded bg-slate-800 border border-slate-700 text-amber-400 text-[11px] font-bold uppercase tracking-wider">
                CHIGILAR EDUCATIONAL TRUST (R.)
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Empowering Students Through Quality Education & Character Building
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Chigilar Educational Institutions is a premier educational organisation in Karnataka dedicated to fostering academic excellence, moral integrity, and disciplined learning. Operating campuses across Chikmagalur, Shivamogga, and Bengaluru, the trust provides state-board recognized High School (Classes 8–10) and Pre-University (Science & Commerce) education.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800 text-center font-mono text-xs">
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <div className="text-amber-400 font-bold text-lg">3</div>
                <div className="text-slate-400 text-[10px]">Campuses</div>
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <div className="text-amber-400 font-bold text-lg">4</div>
                <div className="text-slate-400 text-[10px]">PUC Streams</div>
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <div className="text-amber-400 font-bold text-lg">KSEAB</div>
                <div className="text-slate-400 text-[10px]">Board Recognized</div>
              </div>
              <div className="p-2.5 rounded bg-slate-950 border border-slate-800">
                <div className="text-amber-400 font-bold text-lg">100%</div>
                <div className="text-slate-400 text-[10px]">Board Prep</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Chairman's Message
              </div>
              <div className="text-xl font-bold text-white">Nishanth T Chigilar</div>
              <div className="text-xs text-slate-400">Founder & Chairman • Chigilar Educational Institutions</div>
              <p className="text-xs text-slate-300 leading-relaxed italic border-t border-slate-800 pt-3">
                "Our mission is to ensure every student receives a strong academic foundation supported by state-of-the-art laboratory infrastructure, experienced faculty mentorship, and transparent institutional governance."
              </p>
            </div>

            <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 text-xs space-y-2">
              <div className="font-bold text-white">Institutional Portals Access</div>
              <p className="text-slate-400">Authorized staff, board members, admission officers, faculty, and students can sign in using their respective credentials.</p>
              <Link href="/login" className="inline-block mt-1 text-amber-400 font-bold hover:underline">
                Proceed to Login Portal →
              </Link>
            </div>
          </div>
        </section>

        {/* Active Campus Spotlight */}
        <section id="campuses" className="space-y-6">
          <div className="border-b border-slate-800 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-white">{currentCampus.name}</h2>
              <p className="text-xs text-slate-400">{currentCampus.subtitle} • {currentCampus.boardAffiliation}</p>
            </div>
            <div className="text-xs font-mono text-amber-400 bg-slate-900 px-3 py-1 rounded border border-slate-800">
              📍 {currentCampus.location}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {currentCampus.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {currentCampus.wings.map((wing, idx) => (
              <div key={idx} className="rounded-xl bg-slate-900 border border-slate-800 p-5 space-y-2">
                <h3 className="text-sm font-bold text-white">{wing.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{wing.desc}</p>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-slate-900/60 border border-slate-800 p-5 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">Campus Infrastructure & Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs text-slate-300">
              {currentCampus.infrastructure.map((item, idx) => (
                <div key={idx} className="p-2.5 rounded bg-slate-950 border border-slate-800 flex items-center gap-2">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Academic Streams */}
        <section id="academics" className="rounded-xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white">Pre-University Combinations & Streams</h2>
              <p className="text-xs text-slate-400">Approved 2-Year Pre-University Courses under Karnataka PU Board</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.keys(streams).map((code) => (
                <button
                  key={code}
                  onClick={() => setSelectedStream(code)}
                  className={`px-3.5 py-1.5 rounded text-xs font-bold transition ${
                    selectedStream === code
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-1.5">
              <div className="text-slate-500 uppercase font-bold text-[10px]">Selected Combination</div>
              <div className="text-sm font-bold text-amber-400">{streams[selectedStream].label}</div>
            </div>
            <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-1.5">
              <div className="text-slate-500 uppercase font-bold text-[10px]">Subjects Package</div>
              <div className="text-slate-200 leading-relaxed font-mono">{streams[selectedStream].subjects}</div>
            </div>
            <div className="rounded-lg bg-slate-950 border border-slate-800 p-4 space-y-1.5">
              <div className="text-slate-500 uppercase font-bold text-[10px]">Academic & Career Focus</div>
              <div className="text-slate-300 leading-relaxed">{streams[selectedStream].focus}</div>
            </div>
          </div>
        </section>

        {/* Notices & Bulletins */}
        <section className="rounded-xl bg-slate-900 border border-slate-800 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-800 pb-4">
            <h2 className="text-xl font-bold text-white">Official Bulletins & Academic Circulars</h2>
            <div className="flex gap-2">
              {['ADMISSIONS', 'TRUST', 'ACADEMICS'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveNoticeTab(tab)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition ${
                    activeNoticeTab === tab
                      ? 'bg-slate-800 text-amber-400 border border-amber-500/40'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
            {notices[activeNoticeTab].map((item, idx) => (
              <li key={idx} className="rounded-lg bg-slate-950 border border-slate-800/80 p-3.5 flex items-start gap-2.5">
                <span className="text-amber-400 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 px-4 text-center text-xs text-slate-400">
        Chigilar Educational Institutions • Karnataka High School & PUC Portal • Founder & Chairman: Nishanth T Chigilar
      </footer>
    </div>
  );
}