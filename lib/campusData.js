// Full Departmental, Facility & Role Authority Registry
// Chigilar Educational Institutions (Synthetic Demo Dataset)

export const ALL_DEPARTMENTS = [
  'Chemistry',
  'Physics',
  'Mathematics',
  'Computer Science',
  'Biology',
  'Commerce',
  'English',
  'Kannada'
];

export const campusRegistry = {
  'Chikmagalur Main Campus': {
    code: 'CKM',
    location: 'Main Road, Chikmagalur, Karnataka',
    boardAffiliation: 'KSEAB & Dept. of Pre-University Education (Karnataka)',
    principal: {
      name: 'Dr. Madhusudan Rao',
      qual: 'Ph.D., M.Sc.',
      empId: 'CEI-CKM-PRN-01',
      experience: '16 Years',
      compensation: 'Rs. 1,10,000 / Month',
      phone: '+91 94481 10001',
      email: 'principal.ckm@chigilaredu-demo.in',
      cabin: 'Principal Chambers - CKM Main Block',
      hours: '09:30 AM - 04:30 PM',
      authorities: [
        { id: 'PRN-CKM-01', deptOrFacility: 'All CKM Departments', authority: 'Approve Exam & Preparatory Timetables', status: 'Pending Approval' },
        { id: 'PRN-CKM-02', deptOrFacility: 'CKM Science & Computer Labs', authority: 'Authorize Practical Batch & Lab Schedule', status: 'Approved' },
        { id: 'PRN-CKM-03', deptOrFacility: 'CKM Student Attendance Wing', authority: 'Issue Attendance Shortage Notices (<75%)', status: 'Pending Approval' }
      ],
      individualReport: {
        title: 'CKM Principal — Full Departmental & Facility Authority Report',
        preparedBy: 'Dr. Madhusudan Rao (Principal, CKM)',
        summary: 'Exercises campus-level academic, examination, and facility operational approvals across all 8 departments and campus facilities at Chikmagalur Main Campus.',
        kpis: [
          { label: 'Departments Covered', value: '8 Depts' },
          { label: 'Facilities Monitored', value: '5 Wings' },
          { label: 'Avg Attendance', value: '90.0%' },
          { label: 'Authority Queue', value: '3 Actions' }
        ],
        actionItems: [
          'Approve pending exam timetables and attendance shortage notices for CKM.',
          'Coordinate lab and library readiness across High School and PUC wings.'
        ]
      }
    },
    admissionOfficer: {
      name: 'Kiran Deshpande',
      qual: 'M.Com., MBA',
      empId: 'CEI-CKM-ADM-01',
      experience: '9 Years',
      compensation: 'Rs. 58,000 / Month',
      phone: '+91 94481 10002',
      email: 'admission.ckm@chigilaredu-demo.in',
      cabin: 'Admission Desk - CKM Admin Block 102',
      hours: '09:00 AM - 05:00 PM',
      applications: [
        { id: 'ADM-CKM-101', studentName: 'Darshan Hegde', stream: '1st PUC PCMB', tcVerified: true, feeStatus: 'Installment 1 Paid', status: 'Verified' },
        { id: 'ADM-CKM-102', studentName: 'Esha Kulkarni', stream: '2nd PUC PCMC', tcVerified: true, feeStatus: 'Full Fee Paid', status: 'Approved' },
        { id: 'ADM-CKM-103', studentName: 'Rohan Shetty', stream: 'Class 10 High School', tcVerified: false, feeStatus: 'Pending', status: 'Under Review' }
      ],
      individualReport: {
        title: 'CKM Admission Officer — Enrollment, TC & Fee Authority Report',
        preparedBy: 'Kiran Deshpande (Admission Officer, CKM)',
        summary: 'Holds operational authority to verify Transfer Certificates, confirm fee installments, and advance student admission stages at Chikmagalur Main Campus.',
        kpis: [
          { label: 'CKM Applications', value: '3 Records' },
          { label: 'Approved Seats', value: '1 Confirmed' },
          { label: 'Pending TC/Fee', value: '1 Flagged' },
          { label: 'Fee Ledger Lock', value: 'Active' }
        ],
        actionItems: [
          'Verify TC and collect fee installment for Rohan Shetty (ADM-CKM-103).',
          'Confirm final enrollment for Darshan Hegde (ADM-CKM-101).'
        ]
      }
    },
    trustOfficer: {
      name: 'Srinivas Hegde',
      qual: 'M.Com., LLB',
      empId: 'CEI-CKM-TR-01',
      experience: '12 Years',
      compensation: 'Rs. 72,000 / Month',
      phone: '+91 94481 10003',
      email: 'trust.ckm@chigilaredu-demo.in',
      cabin: 'Trust Desk - CKM Governance Wing',
      hours: '10:00 AM - 04:30 PM',
      trustSchemes: [
        { id: 'TR-CKM-01', title: 'Malnad High School Science Lab Grant', facility: 'Science Labs', allocation: 'Rs. 4,50,000', status: 'Approved' },
        { id: 'TR-CKM-02', title: 'Chikmagalur Merit Scholarship Pool', facility: 'Student Welfare', allocation: 'Rs. 2,50,000', status: 'In Review' },
        { id: 'TR-CKM-03', title: 'Central Library Reference & Reading Wing', facility: 'Library & Reading Rooms', allocation: 'Rs. 1,80,000', status: 'In Review' }
      ],
      individualReport: {
        title: 'CKM Trust Officer — Grants, Scholarships & Facility Funding Report',
        preparedBy: 'Srinivas Hegde (Trust Officer, CKM)',
        summary: 'Exercises operational authority over trust grant approvals, scholarship fund releases, and facility budget allocations at Chikmagalur Main Campus.',
        kpis: [
          { label: 'Trust Schemes', value: '3 Grants' },
          { label: 'Total Pool (Mock)', value: 'Rs. 8,80,000' },
          { label: 'Approved Grants', value: '1 Active' },
          { label: 'Pending Review', value: '2 Schemes' }
        ],
        actionItems: [
          'Approve or hold scholarship and library grant disbursements for CKM.'
        ]
      }
    },
    teachingStaff: {
      name: 'Kavitha Deshmukh',
      qual: 'M.Sc., B.Ed.',
      department: 'Chemistry',
      empId: 'CEI-CKM-TCH-01',
      experience: '6 Years',
      compensation: 'Rs. 52,000 / Month',
      phone: '+91 94481 10005',
      email: 'k.deshmukh.ckm@chigilaredu-demo.in',
      cabin: 'Faculty Room - CKM',
      hours: '03:15 PM - 04:30 PM',
      timetable: [
        { id: 'TT-CKM-1', day: 'Monday', slot: '09:00 AM - 10:00 AM', cls: '1st PUC PCMB-A', subject: 'Chemistry', room: 'CKM-Chem-Lab', completed: true },
        { id: 'TT-CKM-2', day: 'Wednesday', slot: '11:00 AM - 12:00 PM', cls: '2nd PUC PCMC-A', subject: 'Chemistry', room: 'CKM-Room-204', completed: false },
        { id: 'TT-CKM-3', day: 'Friday', slot: '02:00 PM - 03:00 PM', cls: 'Class 10-A', subject: 'Science (Chemistry)', room: 'CKM-Room-102', completed: false }
      ],
      mentees: [
        { rollNo: 'CKM-26-01', name: 'Aarav Gowda', classSec: '1st PUC PCMB-A', attendance: '95.0%', note: 'Consistent test scores; mentor check complete' },
        { rollNo: 'CKM-26-02', name: 'Bhavana Rao', classSec: '1st PUC PCMC-A', attendance: '91.0%', note: 'Strong lab record; periodic prep review' },
        { rollNo: 'CKM-26-03', name: 'Chethan Naik', classSec: '2nd PUC CEBA-A', attendance: '84.0%', note: 'Needs steady attendance in afternoon slots' }
      ],
      individualReport: {
        title: 'CKM Teaching Staff — Period Delivery, Lab & Mentee Authority Report',
        preparedBy: 'Kavitha Deshmukh (Faculty, CKM)',
        summary: 'Holds authority to mark period completion, update mentee guidance notes, and log classroom/lab readiness at Chikmagalur Main Campus.',
        kpis: [
          { label: 'Scheduled Slots', value: '3 Listed' },
          { label: 'Assigned Mentees', value: '3 Students' },
          { label: 'Department', value: 'Chemistry' },
          { label: 'Campus', value: 'CKM' }
        ],
        actionItems: [
          'Mark completed classes and update mentee notes as sessions conclude.'
        ]
      }
    },
    supportStaff: {
      name: 'Suresh Hosamani',
      qual: 'ITI / Diploma',
      role: 'Facilities, Labs & Estate Authority',
      empId: 'CEI-CKM-NT-01',
      experience: '10 Years',
      compensation: 'Rs. 38,000 / Month',
      phone: '+91 94481 10004',
      email: 's.hosamani.ckm@chigilaredu-demo.in',
      cabin: 'Central Facility & Lab Desk - CKM',
      hours: '07:30 AM - 04:00 PM',
      facilities: [
        { id: 'FAC-CKM-LAB-SCI', facilityName: 'Science Laboratories (Chem / Phy / Bio)', status: 'Operational', lastCheck: 'Apparatus & reagents verified' },
        { id: 'FAC-CKM-LAB-CS', facilityName: 'Computer & Digital Lab', status: 'Operational', lastCheck: 'Systems & network active' },
        { id: 'FAC-CKM-LIB', facilityName: 'Library & Reading Room', status: 'Operational', lastCheck: 'Reading hall & catalog ready' },
        { id: 'FAC-CKM-HOSTEL', facilityName: 'Hostel & Study Hall Wing', status: 'Maintenance Required', lastCheck: 'Evening lighting check pending' },
        { id: 'FAC-CKM-ESTATE', facilityName: 'Campus Estate, Water & Safety Wing', status: 'Operational', lastCheck: 'Water tank & fire safety checked' }
      ],
      individualReport: {
        title: 'CKM Support & Facility Authority — All 5 Campus Facilities Report',
        preparedBy: 'Suresh Hosamani (Facility Lead, CKM)',
        summary: 'Direct authority to toggle operational readiness across Science Labs, Computer Lab, Library, Hostel/Study Hall, and Estate/Safety at Chikmagalur Main Campus.',
        kpis: [
          { label: 'Total Facilities', value: '5 Wings' },
          { label: 'Operational', value: '4 Active' },
          { label: 'Maintenance', value: '1 Flagged' },
          { label: 'Shift Window', value: '07:30-16:00' }
        ],
        actionItems: [
          'Complete Hostel & Study Hall lighting check and switch status to Operational.'
        ]
      }
    },
    adminStaff: {
      name: 'Anil Kumar Bhat',
      qual: 'MCA',
      role: 'Campus System & Access Administrator',
      empId: 'CEI-CKM-ADM-SYS-01',
      experience: '7 Years',
      compensation: 'Rs. 62,000 / Month',
      phone: '+91 94481 10006',
      email: 'admin.ckm@chigilaredu-demo.in',
      cabin: 'IT & Records Room - CKM',
      hours: '09:00 AM - 05:00 PM',
      accounts: [
        { user: 'ckm_principal', role: 'PRINCIPAL', scope: 'CKM All 8 Depts & 5 Facilities', active: true },
        { user: 'ckm_admission', role: 'ADMISSION', scope: 'CKM Admissions, TC & Fee Ledger', active: true },
        { user: 'ckm_trust', role: 'TRUST', scope: 'CKM Trust Grants & Scholarships', active: true },
        { user: 'ckm_hod_all', role: 'HOD', scope: 'CKM Dept-Locked HOD Access (8 Depts)', active: true },
        { user: 'ckm_teacher_1', role: 'TEACHING_STAFF', scope: 'CKM Timetable & Mentees', active: true },
        { user: 'ckm_staff_1', role: 'NON_TEACHING_STAFF', scope: 'CKM All 5 Facilities Authority', active: true },
        { user: 'ckm_student_1', role: 'STUDENT', scope: 'CKM Student Read-Only View', active: true }
      ],
      individualReport: {
        title: 'CKM System Admin — Account Provisioning & Role Authority Report',
        preparedBy: 'Anil Kumar Bhat (System Admin, CKM)',
        summary: 'Holds authority to create new campus profiles, assign department locks across all 8 departments, and enable/pause role accounts for Chikmagalur Main Campus.',
        kpis: [
          { label: 'Campus Scope', value: 'CKM Only' },
          { label: 'Departments', value: '8 Available' },
          { label: 'Facilities', value: '5 Managed' },
          { label: 'Active Accounts', value: '7 Accounts' }
        ],
        actionItems: [
          'Provision new staff or student profiles with explicit campus and department boundaries.'
        ]
      }
    },
    departments: {
      Chemistry: { hodName: 'Raghavendra Kulkarni', empId: 'CEI-CKM-HOD-CH', qual: 'M.Sc., B.Ed.', experience: '11 Years', compensation: 'Rs. 85,000 / Month', phone: '+91 94481 10101', email: 'hod.chem.ckm@chigilaredu-demo.in', cabin: 'Chemistry HOD Cabin - CKM', hours: '02:30 PM - 04:00 PM', labStatus: 'Titration & Volumetric Lab Ready', syllabusPct: 86 },
      Physics: { hodName: 'Harishchandra Naik', empId: 'CEI-CKM-HOD-PH', qual: 'M.Sc.', experience: '12 Years', compensation: 'Rs. 86,000 / Month', phone: '+91 94481 10102', email: 'hod.phy.ckm@chigilaredu-demo.in', cabin: 'Physics HOD Cabin - CKM', hours: '02:30 PM - 04:00 PM', labStatus: 'Optics & Mechanics Bench Ready', syllabusPct: 84 },
      Mathematics: { hodName: 'Spoorthi Hegde', empId: 'CEI-CKM-HOD-MA', qual: 'M.Sc.', experience: '9 Years', compensation: 'Rs. 80,000 / Month', phone: '+91 94481 10103', email: 'hod.math.ckm@chigilaredu-demo.in', cabin: 'Mathematics Dept Room - CKM', hours: '02:00 PM - 03:30 PM', labStatus: 'Problem & Test Practice Wing Ready', syllabusPct: 88 },
      'Computer Science': { hodName: 'Vikramaditya Rao', empId: 'CEI-CKM-HOD-CS', qual: 'M.Tech.', experience: '8 Years', compensation: 'Rs. 84,000 / Month', phone: '+91 94481 10104', email: 'hod.cs.ckm@chigilaredu-demo.in', cabin: 'CS Dept Room - CKM', hours: '02:00 PM - 03:30 PM', labStatus: 'C++ & Python Programming Lab Ready', syllabusPct: 85 },
      Biology: { hodName: 'Dr. Pallavi Hebbar', empId: 'CEI-CKM-HOD-BI', qual: 'Ph.D., M.Sc.', experience: '10 Years', compensation: 'Rs. 83,000 / Month', phone: '+91 94481 10105', email: 'hod.bio.ckm@chigilaredu-demo.in', cabin: 'Biology Dept Room - CKM', hours: '02:30 PM - 04:00 PM', labStatus: 'Microscopy & Specimen Lab Ready', syllabusPct: 87 },
      Commerce: { hodName: 'Prashanth Shetty', empId: 'CEI-CKM-HOD-CM', qual: 'M.Com.', experience: '10 Years', compensation: 'Rs. 82,000 / Month', phone: '+91 94481 10106', email: 'hod.comm.ckm@chigilaredu-demo.in', cabin: 'Commerce Dept Room - CKM', hours: '02:00 PM - 03:30 PM', labStatus: 'Accountancy & Commerce Wing Ready', syllabusPct: 89 },
      English: { hodName: 'Meenakshi Sundaram', empId: 'CEI-CKM-HOD-EN', qual: 'M.A., B.Ed.', experience: '12 Years', compensation: 'Rs. 78,000 / Month', phone: '+91 94481 10107', email: 'hod.eng.ckm@chigilaredu-demo.in', cabin: 'Languages Dept - CKM', hours: '02:00 PM - 03:30 PM', labStatus: 'Composition & Reading Wing Ready', syllabusPct: 90 },
      Kannada: { hodName: 'Siddalingappa M', empId: 'CEI-CKM-HOD-KN', qual: 'M.A., B.Ed.', experience: '14 Years', compensation: 'Rs. 79,000 / Month', phone: '+91 94481 10108', email: 'hod.kan.ckm@chigilaredu-demo.in', cabin: 'Languages Dept - CKM', hours: '02:00 PM - 03:30 PM', labStatus: 'Sahitya & Language Wing Ready', syllabusPct: 91 }
    },
    students: [
      { rollNo: 'CKM-26-01', name: 'Aarav Gowda', stream: '1st PUC PCMB', classSec: '1st PUC PCMB-A', ut1: '23.0 / 25', midTerm: '46.0 / 50', preparatory: '64.0 / 70', attendance: '95.0%', status: 'DISTINCTION TRACK', guardian: 'Prakash Gowda (Mock)', mentor: 'Kavitha Deshmukh' },
      { rollNo: 'CKM-26-02', name: 'Bhavana Rao', stream: '1st PUC PCMC', classSec: '1st PUC PCMC-A', ut1: '21.5 / 25', midTerm: '42.0 / 50', preparatory: '58.0 / 70', attendance: '91.0%', status: 'FIRST CLASS', guardian: 'Sunitha Rao (Mock)', mentor: 'Kavitha Deshmukh' },
      { rollNo: 'CKM-26-03', name: 'Chethan Naik', stream: '2nd PUC CEBA', classSec: '2nd PUC CEBA-A', ut1: '19.0 / 25', midTerm: '38.0 / 50', preparatory: '52.0 / 70', attendance: '84.0%', status: 'REGULAR', guardian: 'Mohan Naik (Mock)', mentor: 'Kavitha Deshmukh' }
    ]
  },

  'Shivamogga Branch': {
    code: 'SMG',
    location: 'Nehru Extension, Shivamogga, Karnataka',
    boardAffiliation: 'Dept. of Pre-University Education (Karnataka)',
    principal: {
      name: 'Prof. Vishwanath Bhat',
      qual: 'M.Sc., M.Phil.',
      empId: 'CEI-SMG-PRN-01',
      experience: '15 Years',
      compensation: 'Rs. 1,02,000 / Month',
      phone: '+91 94482 20001',
      email: 'principal.smg@chigilaredu-demo.in',
      cabin: 'Principal Office - SMG Campus',
      hours: '09:30 AM - 04:30 PM',
      authorities: [
        { id: 'PRN-SMG-01', deptOrFacility: 'All SMG Departments', authority: 'Approve Term & Preparatory Exam Schedule', status: 'Approved' },
        { id: 'PRN-SMG-02', deptOrFacility: 'SMG Evening Study Hall', authority: 'Authorize Evening Supervised Study Hours', status: 'Pending Approval' },
        { id: 'PRN-SMG-03', deptOrFacility: 'SMG Attendance Monitor', authority: 'Issue Attendance Alerts (<75%)', status: 'Pending Approval' }
      ],
      individualReport: {
        title: 'SMG Principal — Full Departmental & Facility Authority Report',
        preparedBy: 'Prof. Vishwanath Bhat (Principal, SMG)',
        summary: 'Exercises campus-level operational approvals across all 8 departments and 5 facilities at Shivamogga Branch.',
        kpis: [
          { label: 'Departments Covered', value: '8 Depts' },
          { label: 'Facilities Monitored', value: '5 Wings' },
          { label: 'Avg Attendance', value: '82.2%' },
          { label: 'Authority Queue', value: '3 Actions' }
        ],
        actionItems: [
          'Review attendance remediation for SMG-26-03 and approve evening study hall slots.'
        ]
      }
    },
    admissionOfficer: {
      name: 'Maheshwar Patil',
      qual: 'M.Com.',
      empId: 'CEI-SMG-ADM-01',
      experience: '8 Years',
      compensation: 'Rs. 54,000 / Month',
      phone: '+91 94482 20002',
      email: 'admission.smg@chigilaredu-demo.in',
      cabin: 'Admission Office - SMG Block A',
      hours: '09:00 AM - 05:00 PM',
      applications: [
        { id: 'ADM-SMG-201', studentName: 'Inchara Murthy', stream: '1st PUC PCMS', tcVerified: false, feeStatus: 'Pending', status: 'Under Review' },
        { id: 'ADM-SMG-202', studentName: 'Jeevan Kumar', stream: '1st PUC PCMB', tcVerified: true, feeStatus: 'Installment 1 Paid', status: 'Verified' }
      ],
      individualReport: {
        title: 'SMG Admission Officer — Enrollment & TC Authority Report',
        preparedBy: 'Maheshwar Patil (Admission Officer, SMG)',
        summary: 'Holds operational authority over admission verification, TC checks, and fee ledgers at Shivamogga Branch.',
        kpis: [
          { label: 'SMG Applications', value: '2 Records' },
          { label: 'Verified Queue', value: '1 Active' },
          { label: 'Under Review', value: '1 Pending' },
          { label: 'Fee Ledger Lock', value: 'Active' }
        ],
        actionItems: [
          'Verify Transfer Certificate for Inchara Murthy (ADM-SMG-201).'
        ]
      }
    },
    trustOfficer: {
      name: 'Ganesh Prasad',
      qual: 'B.Com., LLB',
      empId: 'CEI-SMG-TR-01',
      experience: '10 Years',
      compensation: 'Rs. 64,000 / Month',
      phone: '+91 94482 20003',
      email: 'trust.smg@chigilaredu-demo.in',
      cabin: 'Trust Coordinator Desk - SMG',
      hours: '10:00 AM - 04:00 PM',
      trustSchemes: [
        { id: 'TR-SMG-01', title: 'Shivamogga Library & Study Wing Grant', facility: 'Library & Reading Rooms', allocation: 'Rs. 3,80,000', status: 'Approved' },
        { id: 'TR-SMG-02', title: 'SMG Science & Lab Equipment Grant', facility: 'Science Labs', allocation: 'Rs. 2,20,000', status: 'In Review' }
      ],
      individualReport: {
        title: 'SMG Trust Officer — Grants & Facility Funding Report',
        preparedBy: 'Ganesh Prasad (Trust Officer, SMG)',
        summary: 'Exercises operational authority over trust grant approvals and facility funding at Shivamogga Branch.',
        kpis: [
          { label: 'Trust Schemes', value: '2 Grants' },
          { label: 'Total Pool (Mock)', value: 'Rs. 6,00,000' },
          { label: 'Approved Grants', value: '1 Active' },
          { label: 'Pending Review', value: '1 Scheme' }
        ],
        actionItems: [
          'Review SMG Science & Lab Equipment Grant (TR-SMG-02).'
        ]
      }
    },
    teachingStaff: {
      name: 'Deepa Kulkarni',
      qual: 'M.Sc., B.Ed.',
      department: 'Chemistry',
      empId: 'CEI-SMG-TCH-01',
      experience: '5 Years',
      compensation: 'Rs. 49,000 / Month',
      phone: '+91 94482 20005',
      email: 'd.kulkarni.smg@chigilaredu-demo.in',
      cabin: 'Faculty Room - SMG',
      hours: '03:15 PM - 04:30 PM',
      timetable: [
        { id: 'TT-SMG-1', day: 'Monday', slot: '09:30 AM - 10:30 AM', cls: '1st PUC PCMB-S1', subject: 'Chemistry', room: 'SMG-Room-101', completed: true },
        { id: 'TT-SMG-2', day: 'Thursday', slot: '11:30 AM - 12:30 PM', cls: '2nd PUC PCMB-S2', subject: 'Chemistry', room: 'SMG-Lab-1', completed: false }
      ],
      mentees: [
        { rollNo: 'SMG-26-01', name: 'Farhan Pasha', classSec: '1st PUC PCMB-S1', attendance: '96.5%', note: 'Top performer in SMG mock assessments' },
        { rollNo: 'SMG-26-02', name: 'Gauthami Shenoy', classSec: '1st PUC PCMS-S1', attendance: '78.0%', note: 'Steady progress; encourage extra problem drills' },
        { rollNo: 'SMG-26-03', name: 'Harshith Gowda', classSec: '2nd PUC PCMB-S2', attendance: '72.0%', note: 'Attendance below 75%; follow-up scheduled' }
      ],
      individualReport: {
        title: 'SMG Teaching Staff — Period & Mentee Authority Report',
        preparedBy: 'Deepa Kulkarni (Faculty, SMG)',
        summary: 'Holds authority to mark period completion and update mentee notes at Shivamogga Branch.',
        kpis: [
          { label: 'Scheduled Slots', value: '2 Listed' },
          { label: 'Assigned Mentees', value: '3 Students' },
          { label: 'Department', value: 'Chemistry' },
          { label: 'Campus', value: 'SMG' }
        ],
        actionItems: [
          'Conduct follow-up with Harshith Gowda (SMG-26-03).'
        ]
      }
    },
    supportStaff: {
      name: 'Basavarajappa K',
      qual: 'B.A.',
      role: 'Facilities, Labs & Estate Authority',
      empId: 'CEI-SMG-NT-01',
      experience: '11 Years',
      compensation: 'Rs. 36,000 / Month',
      phone: '+91 94482 20004',
      email: 'b.k.smg@chigilaredu-demo.in',
      cabin: 'Campus & Estate Office - SMG',
      hours: '07:00 AM - 03:30 PM',
      facilities: [
        { id: 'FAC-SMG-LAB-SCI', facilityName: 'Science Laboratories', status: 'Operational', lastCheck: 'Lab apparatus checked' },
        { id: 'FAC-SMG-LAB-CS', facilityName: 'Computer & Digital Lab', status: 'Operational', lastCheck: 'Systems active' },
        { id: 'FAC-SMG-LIB', facilityName: 'Library & Reading Room', status: 'Operational', lastCheck: 'Reading tables & books ready' },
        { id: 'FAC-SMG-HOSTEL', facilityName: 'Hostel & Study Hall Wing', status: 'Operational', lastCheck: 'Study hall & hostel ready' },
        { id: 'FAC-SMG-ESTATE', facilityName: 'Campus Estate, Water & Safety Wing', status: 'Maintenance Required', lastCheck: 'Drainage & compound check due' }
      ],
      individualReport: {
        title: 'SMG Support & Facility Authority — All 5 Campus Facilities Report',
        preparedBy: 'Basavarajappa K (Facility Lead, SMG)',
        summary: 'Direct authority to toggle operational readiness across all 5 facilities at Shivamogga Branch.',
        kpis: [
          { label: 'Total Facilities', value: '5 Wings' },
          { label: 'Operational', value: '4 Active' },
          { label: 'Maintenance', value: '1 Flagged' },
          { label: 'Shift Window', value: '07:00-15:30' }
        ],
        actionItems: [
          'Complete Campus Estate drainage & compound check at Shivamogga Branch.'
        ]
      }
    },
    adminStaff: {
      name: 'Santosh Belagavi',
      qual: 'BCA',
      role: 'Branch System & Access Administrator',
      empId: 'CEI-SMG-ADM-SYS-01',
      experience: '5 Years',
      compensation: 'Rs. 55,000 / Month',
      phone: '+91 94482 20006',
      email: 'admin.smg@chigilaredu-demo.in',
      cabin: 'IT Desk - SMG',
      hours: '09:00 AM - 05:00 PM',
      accounts: [
        { user: 'smg_principal', role: 'PRINCIPAL', scope: 'SMG All 8 Depts & 5 Facilities', active: true },
        { user: 'smg_admission', role: 'ADMISSION', scope: 'SMG Admissions, TC & Fee Ledger', active: true },
        { user: 'smg_trust', role: 'TRUST', scope: 'SMG Trust Grants', active: true },
        { user: 'smg_hod_all', role: 'HOD', scope: 'SMG Dept-Locked HOD Access (8 Depts)', active: true },
        { user: 'smg_teacher_1', role: 'TEACHING_STAFF', scope: 'SMG Timetable & Mentees', active: true },
        { user: 'smg_staff_1', role: 'NON_TEACHING_STAFF', scope: 'SMG All 5 Facilities Authority', active: true },
        { user: 'smg_student_1', role: 'STUDENT', scope: 'SMG Student Read-Only View', active: true }
      ],
      individualReport: {
        title: 'SMG System Admin — Account & Role Authority Report',
        preparedBy: 'Santosh Belagavi (Branch Admin, SMG)',
        summary: 'Holds authority to create and manage accounts across all 8 departments and 5 facilities at Shivamogga Branch.',
        kpis: [
          { label: 'Campus Scope', value: 'SMG Only' },
          { label: 'Departments', value: '8 Available' },
          { label: 'Facilities', value: '5 Managed' },
          { label: 'Active Accounts', value: '7 Accounts' }
        ],
        actionItems: [
          'Maintain strict SMG campus isolation for newly created accounts.'
        ]
      }
    },
    departments: {
      Chemistry: { hodName: 'Dr. Sumangala Joshi', empId: 'CEI-SMG-HOD-CH', qual: 'Ph.D., M.Sc.', experience: '13 Years', compensation: 'Rs. 88,000 / Month', phone: '+91 94482 20101', email: 'hod.chem.smg@chigilaredu-demo.in', cabin: 'Chemistry HOD Cabin - SMG', hours: '02:30 PM - 04:00 PM', labStatus: 'Chemistry Lab Ready', syllabusPct: 84 },
      Physics: { hodName: 'Narayana Swamy', empId: 'CEI-SMG-HOD-PH', qual: 'M.Sc.', experience: '10 Years', compensation: 'Rs. 81,000 / Month', phone: '+91 94482 20102', email: 'hod.phy.smg@chigilaredu-demo.in', cabin: 'Physics Dept - SMG', hours: '02:30 PM - 04:00 PM', labStatus: 'Physics Lab Ready', syllabusPct: 82 },
      Mathematics: { hodName: 'Anantha Padmanabha', empId: 'CEI-SMG-HOD-MA', qual: 'M.Sc.', experience: '11 Years', compensation: 'Rs. 82,000 / Month', phone: '+91 94482 20103', email: 'hod.math.smg@chigilaredu-demo.in', cabin: 'Math Dept - SMG', hours: '02:00 PM - 03:30 PM', labStatus: 'Math Practice Wing Ready', syllabusPct: 83 },
      'Computer Science': { hodName: 'Shraddha Kulkarni', empId: 'CEI-SMG-HOD-CS', qual: 'MCA', experience: '7 Years', compensation: 'Rs. 78,000 / Month', phone: '+91 94482 20104', email: 'hod.cs.smg@chigilaredu-demo.in', cabin: 'CS Dept - SMG', hours: '02:00 PM - 03:30 PM', labStatus: 'Computer Lab Ready', syllabusPct: 85 },
      Biology: { hodName: 'Dr. Chaitra Hegde', empId: 'CEI-SMG-HOD-BI', qual: 'Ph.D., M.Sc.', experience: '9 Years', compensation: 'Rs. 80,000 / Month', phone: '+91 94482 20105', email: 'hod.bio.smg@chigilaredu-demo.in', cabin: 'Biology Dept - SMG', hours: '02:30 PM - 04:00 PM', labStatus: 'Biology Lab Ready', syllabusPct: 84 },
      Commerce: { hodName: 'Vidyadhar Kamath', empId: 'CEI-SMG-HOD-CM', qual: 'M.Com.', experience: '9 Years', compensation: 'Rs. 79,000 / Month', phone: '+91 94482 20106', email: 'hod.comm.smg@chigilaredu-demo.in', cabin: 'Commerce Dept - SMG', hours: '02:00 PM - 03:30 PM', labStatus: 'Commerce Wing Ready', syllabusPct: 86 },
      English: { hodName: 'Rekha Bhaskar', empId: 'CEI-SMG-HOD-EN', qual: 'M.A.', experience: '10 Years', compensation: 'Rs. 76,000 / Month', phone: '+91 94482 20107', email: 'hod.eng.smg@chigilaredu-demo.in', cabin: 'Languages Dept - SMG', hours: '02:00 PM - 03:30 PM', labStatus: 'English Wing Ready', syllabusPct: 87 },
      Kannada: { hodName: 'Basavaraj Patil', empId: 'CEI-SMG-HOD-KN', qual: 'M.A.', experience: '12 Years', compensation: 'Rs. 77,000 / Month', phone: '+91 94482 20108', email: 'hod.kan.smg@chigilaredu-demo.in', cabin: 'Languages Dept - SMG', hours: '02:00 PM - 03:30 PM', labStatus: 'Kannada Wing Ready', syllabusPct: 88 }
    },
    students: [
      { rollNo: 'SMG-26-01', name: 'Farhan Pasha', stream: '1st PUC PCMB', classSec: '1st PUC PCMB-S1', ut1: '24.5 / 25', midTerm: '48.0 / 50', preparatory: '67.0 / 70', attendance: '96.5%', status: 'DISTINCTION TRACK', guardian: 'Salman Pasha (Mock)', mentor: 'Deepa Kulkarni' },
      { rollNo: 'SMG-26-02', name: 'Gauthami Shenoy', stream: '1st PUC PCMS', classSec: '1st PUC PCMS-S1', ut1: '18.5 / 25', midTerm: '37.0 / 50', preparatory: '50.0 / 70', attendance: '78.0%', status: 'REGULAR', guardian: 'Vivek Shenoy (Mock)', mentor: 'Deepa Kulkarni' },
      { rollNo: 'SMG-26-03', name: 'Harshith Gowda', stream: '2nd PUC PCMB', classSec: '2nd PUC PCMB-S2', ut1: '15.0 / 25', midTerm: '31.0 / 50', preparatory: '43.0 / 70', attendance: '72.0%', status: 'ATTENDANCE ALERT', guardian: 'Kumar Gowda (Mock)', mentor: 'Deepa Kulkarni' }
    ]
  },

  'Bengaluru South Centre': {
    code: 'BLR',
    location: 'Banashankari Extension, Bengaluru, Karnataka',
    boardAffiliation: 'Karnataka State High School & PU Framework',
    principal: {
      name: 'Dr. Hemanth Kumar',
      qual: 'Ph.D., M.Tech.',
      empId: 'CEI-BLR-PRN-01',
      experience: '14 Years',
      compensation: 'Rs. 1,08,000 / Month',
      phone: '+91 94483 30001',
      email: 'principal.blr@chigilaredu-demo.in',
      cabin: 'Principal Office - BLR South Centre',
      hours: '09:30 AM - 04:30 PM',
      authorities: [
        { id: 'PRN-BLR-01', deptOrFacility: 'All BLR Departments', authority: 'Approve Exam & Preparatory Schedules', status: 'Approved' },
        { id: 'PRN-BLR-02', deptOrFacility: 'BLR Computer & Digital Lab', authority: 'Approve Practical & Lab Slot Allocation', status: 'Pending Approval' },
        { id: 'PRN-BLR-03', deptOrFacility: 'BLR Academic Governance', authority: 'Sign Off Departmental Evaluation Reports', status: 'Pending Approval' }
      ],
      individualReport: {
        title: 'BLR Principal — Full Departmental & Facility Authority Report',
        preparedBy: 'Dr. Hemanth Kumar (Principal, BLR)',
        summary: 'Exercises campus-level operational approvals across all 8 departments and 5 facilities at Bengaluru South Centre.',
        kpis: [
          { label: 'Departments Covered', value: '8 Depts' },
          { label: 'Facilities Monitored', value: '5 Wings' },
          { label: 'Avg Attendance', value: '93.0%' },
          { label: 'Authority Queue', value: '3 Actions' }
        ],
        actionItems: [
          'Review pending digital lab slot allocation and departmental evaluation sign-offs.'
        ]
      }
    },
    admissionOfficer: {
      name: 'Priya Venkatesh',
      qual: 'MBA (HR & Ops)',
      empId: 'CEI-BLR-ADM-01',
      experience: '7 Years',
      compensation: 'Rs. 56,000 / Month',
      phone: '+91 94483 30002',
      email: 'admission.blr@chigilaredu-demo.in',
      cabin: 'Admission Desk - BLR Centre',
      hours: '09:00 AM - 05:00 PM',
      applications: [
        { id: 'ADM-BLR-301', studentName: 'Nikhil Bharadwaj', stream: '1st PUC PCMC', tcVerified: true, feeStatus: 'Full Fee Paid', status: 'Approved' },
        { id: 'ADM-BLR-302', studentName: 'Omkar Kulkarni', stream: '2nd PUC SEBA', tcVerified: true, feeStatus: 'Installment 1 Paid', status: 'Verified' }
      ],
      individualReport: {
        title: 'BLR Admission Officer — Enrollment & Fee Authority Report',
        preparedBy: 'Priya Venkatesh (Admission Officer, BLR)',
        summary: 'Holds operational authority over admission verification, TC checks, and fee ledgers at Bengaluru South Centre.',
        kpis: [
          { label: 'BLR Applications', value: '2 Records' },
          { label: 'Approved Seats', value: '1 Confirmed' },
          { label: 'Verified Queue', value: '1 Active' },
          { label: 'Fee Ledger Lock', value: 'Active' }
        ],
        actionItems: [
          'Complete final approval for Omkar Kulkarni (ADM-BLR-302).'
        ]
      }
    },
    trustOfficer: {
      name: 'Ranganath Rao',
      qual: 'M.Com., CA-Inter',
      empId: 'CEI-BLR-TR-01',
      experience: '11 Years',
      compensation: 'Rs. 68,000 / Month',
      phone: '+91 94483 30003',
      email: 'trust.blr@chigilaredu-demo.in',
      cabin: 'Trust Office - BLR Centre',
      hours: '10:00 AM - 04:30 PM',
      trustSchemes: [
        { id: 'TR-BLR-01', title: 'Bengaluru Computer Center Equipment Pool', facility: 'Computer & Digital Lab', allocation: 'Rs. 5,00,000', status: 'Approved' },
        { id: 'TR-BLR-02', title: 'BLR Library & Reference Grant', facility: 'Library & Reading Rooms', allocation: 'Rs. 2,10,000', status: 'In Review' }
      ],
      individualReport: {
        title: 'BLR Trust Officer — Grants & Facility Funding Report',
        preparedBy: 'Ranganath Rao (Trust Officer, BLR)',
        summary: 'Exercises operational authority over trust grants and facility budgets at Bengaluru South Centre.',
        kpis: [
          { label: 'Trust Schemes', value: '2 Grants' },
          { label: 'Total Pool (Mock)', value: 'Rs. 7,10,000' },
          { label: 'Approved Grants', value: '1 Active' },
          { label: 'Pending Review', value: '1 Scheme' }
        ],
        actionItems: [
          'Review BLR Library & Reference Grant (TR-BLR-02).'
        ]
      }
    },
    teachingStaff: {
      name: 'Archana Nair',
      qual: 'M.Sc., B.Ed.',
      department: 'Chemistry',
      empId: 'CEI-BLR-TCH-01',
      experience: '6 Years',
      compensation: 'Rs. 53,000 / Month',
      phone: '+91 94483 30005',
      email: 'a.nair.blr@chigilaredu-demo.in',
      cabin: 'Faculty Room - BLR Centre',
      hours: '03:15 PM - 04:30 PM',
      timetable: [
        { id: 'TT-BLR-1', day: 'Tuesday', slot: '09:00 AM - 10:00 AM', cls: '1st PUC PCMC-B1', subject: 'Chemistry', room: 'BLR-Room-101', completed: true },
        { id: 'TT-BLR-2', day: 'Friday', slot: '10:15 AM - 11:15 AM', cls: 'Class 10-B', subject: 'Science', room: 'BLR-Room-202', completed: false }
      ],
      mentees: [
        { rollNo: 'BLR-26-01', name: 'Kavya Deshmukh', classSec: '1st PUC PCMC-B1', attendance: '93.0%', note: 'Consistent performance in tests' },
        { rollNo: 'BLR-26-02', name: 'Lokesh Reddy', classSec: '2nd PUC SEBA-B1', attendance: '89.0%', note: 'Steady progress in quantitative subjects' },
        { rollNo: 'BLR-26-03', name: 'Megha Shastri', classSec: 'Class 10-B', attendance: '97.0%', note: 'High attendance and board readiness' }
      ],
      individualReport: {
        title: 'BLR Teaching Staff — Period & Mentee Authority Report',
        preparedBy: 'Archana Nair (Faculty, BLR)',
        summary: 'Holds authority to mark period completion and update mentee guidance notes at Bengaluru South Centre.',
        kpis: [
          { label: 'Scheduled Slots', value: '2 Listed' },
          { label: 'Assigned Mentees', value: '3 Students' },
          { label: 'Department', value: 'Chemistry' },
          { label: 'Campus', value: 'BLR' }
        ],
        actionItems: [
          'Complete Friday Class 10-B session and log completion status.'
        ]
      }
    },
    supportStaff: {
      name: 'Manjunath B S',
      qual: 'B.Sc., PGDCA',
      role: 'Facilities, Labs & Estate Authority',
      empId: 'CEI-BLR-NT-01',
      experience: '8 Years',
      compensation: 'Rs. 41,000 / Month',
      phone: '+91 94483 30004',
      email: 'm.bs.blr@chigilaredu-demo.in',
      cabin: 'IT & Lab Support - BLR Centre',
      hours: '08:00 AM - 04:30 PM',
      facilities: [
        { id: 'FAC-BLR-LAB-SCI', facilityName: 'Science Laboratories', status: 'Operational', lastCheck: 'Lab apparatus verified' },
        { id: 'FAC-BLR-LAB-CS', facilityName: 'Computer & Digital Lab', status: 'Operational', lastCheck: 'Workstations & network online' },
        { id: 'FAC-BLR-LIB', facilityName: 'Library & Reading Room', status: 'Operational', lastCheck: 'Reading wing open' },
        { id: 'FAC-BLR-HOSTEL', facilityName: 'Hostel & Study Hall Wing', status: 'Operational', lastCheck: 'Study hall & hostel ready' },
        { id: 'FAC-BLR-ESTATE', facilityName: 'Campus Estate, Water & Safety Wing', status: 'Operational', lastCheck: 'Water & safety systems active' }
      ],
      individualReport: {
        title: 'BLR Support & Facility Authority — All 5 Campus Facilities Report',
        preparedBy: 'Manjunath B S (Facility Lead, BLR)',
        summary: 'Direct authority to toggle operational readiness across all 5 facilities at Bengaluru South Centre.',
        kpis: [
          { label: 'Total Facilities', value: '5 Wings' },
          { label: 'Operational', value: '5 Active' },
          { label: 'Maintenance', value: '0 Flagged' },
          { label: 'Shift Window', value: '08:00-16:30' }
        ],
        actionItems: [
          'Keep daily facility status checks updated across all 5 BLR wings.'
        ]
      }
    },
    adminStaff: {
      name: 'Karthik Gowda',
      qual: 'M.Tech.',
      role: 'Centre System & Access Administrator',
      empId: 'CEI-BLR-ADM-SYS-01',
      experience: '6 Years',
      compensation: 'Rs. 60,000 / Month',
      phone: '+91 94483 30006',
      email: 'admin.blr@chigilaredu-demo.in',
      cabin: 'Admin Systems Desk - BLR',
      hours: '09:00 AM - 05:00 PM',
      accounts: [
        { user: 'blr_principal', role: 'PRINCIPAL', scope: 'BLR All 8 Depts & 5 Facilities', active: true },
        { user: 'blr_admission', role: 'ADMISSION', scope: 'BLR Admissions, TC & Fee Ledger', active: true },
        { user: 'blr_trust', role: 'TRUST', scope: 'BLR Trust Grants', active: true },
        { user: 'blr_hod_all', role: 'HOD', scope: 'BLR Dept-Locked HOD Access (8 Depts)', active: true },
        { user: 'blr_teacher_1', role: 'TEACHING_STAFF', scope: 'BLR Timetable & Mentees', active: true },
        { user: 'blr_staff_1', role: 'NON_TEACHING_STAFF', scope: 'BLR All 5 Facilities Authority', active: true },
        { user: 'blr_student_1', role: 'STUDENT', scope: 'BLR Student Read-Only View', active: true }
      ],
      individualReport: {
        title: 'BLR System Admin — Account & Role Authority Report',
        preparedBy: 'Karthik Gowda (Centre Admin, BLR)',
        summary: 'Holds authority to create and manage accounts across all 8 departments and 5 facilities at Bengaluru South Centre.',
        kpis: [
          { label: 'Campus Scope', value: 'BLR Only' },
          { label: 'Departments', value: '8 Available' },
          { label: 'Facilities', value: '5 Managed' },
          { label: 'Active Accounts', value: '7 Accounts' }
        ],
        actionItems: [
          'Ensure new BLR users receive explicit role and department lock boundaries.'
        ]
      }
    },
    departments: {
      Chemistry: { hodName: 'Nalini Shankar', empId: 'CEI-BLR-HOD-CH', qual: 'M.Sc., M.Phil.', experience: '12 Years', compensation: 'Rs. 86,000 / Month', phone: '+91 94483 30101', email: 'hod.chem.blr@chigilaredu-demo.in', cabin: 'Chemistry HOD Cabin - BLR', hours: '02:30 PM - 04:00 PM', labStatus: 'Chemistry Lab Ready', syllabusPct: 88 },
      Physics: { hodName: 'Kiran Kumar V', empId: 'CEI-BLR-HOD-PH', qual: 'M.Sc.', experience: '9 Years', compensation: 'Rs. 80,000 / Month', phone: '+91 94483 30102', email: 'hod.phy.blr@chigilaredu-demo.in', cabin: 'Physics Dept - BLR', hours: '02:30 PM - 04:00 PM', labStatus: 'Physics Lab Ready', syllabusPct: 86 },
      Mathematics: { hodName: 'Dinesh Chandra', empId: 'CEI-BLR-HOD-MA', qual: 'M.Sc.', experience: '10 Years', compensation: 'Rs. 81,000 / Month', phone: '+91 94483 30103', email: 'hod.math.blr@chigilaredu-demo.in', cabin: 'Math Dept - BLR', hours: '02:00 PM - 03:30 PM', labStatus: 'Math Practice Wing Ready', syllabusPct: 87 },
      'Computer Science': { hodName: 'Harshavardhan Rao', empId: 'CEI-BLR-HOD-CS', qual: 'M.Tech.', experience: '8 Years', compensation: 'Rs. 85,000 / Month', phone: '+91 94483 30104', email: 'hod.cs.blr@chigilaredu-demo.in', cabin: 'CS Dept - BLR', hours: '02:00 PM - 03:30 PM', labStatus: 'Digital Computing Lab Ready', syllabusPct: 90 },
      Biology: { hodName: 'Dr. Kavitha Iyer', empId: 'CEI-BLR-HOD-BI', qual: 'Ph.D., M.Sc.', experience: '11 Years', compensation: 'Rs. 84,000 / Month', phone: '+91 94483 30105', email: 'hod.bio.blr@chigilaredu-demo.in', cabin: 'Biology Dept - BLR', hours: '02:30 PM - 04:00 PM', labStatus: 'Biology Lab Ready', syllabusPct: 86 },
      Commerce: { hodName: 'Shubha Nagaraj', empId: 'CEI-BLR-HOD-CM', qual: 'M.Com.', experience: '11 Years', compensation: 'Rs. 83,000 / Month', phone: '+91 94483 30106', email: 'hod.comm.blr@chigilaredu-demo.in', cabin: 'Commerce Dept - BLR', hours: '02:00 PM - 03:30 PM', labStatus: 'Commerce Wing Ready', syllabusPct: 89 },
      English: { hodName: 'Ananya Menon', empId: 'CEI-BLR-HOD-EN', qual: 'M.A.', experience: '9 Years', compensation: 'Rs. 79,000 / Month', phone: '+91 94483 30107', email: 'hod.eng.blr@chigilaredu-demo.in', cabin: 'Languages Dept - BLR', hours: '02:00 PM - 03:30 PM', labStatus: 'Language Wing Ready', syllabusPct: 90 },
      Kannada: { hodName: 'Rajeshwari Devi', empId: 'CEI-BLR-HOD-KN', qual: 'M.A.', experience: '13 Years', compensation: 'Rs. 80,000 / Month', phone: '+91 94483 30108', email: 'hod.kan.blr@chigilaredu-demo.in', cabin: 'Languages Dept - BLR', hours: '02:00 PM - 03:30 PM', labStatus: 'Kannada Wing Ready', syllabusPct: 89 }
    },
    students: [
      { rollNo: 'BLR-26-01', name: 'Kavya Deshmukh', stream: '1st PUC PCMC', classSec: '1st PUC PCMC-B1', ut1: '22.5 / 25', midTerm: '45.0 / 50', preparatory: '62.0 / 70', attendance: '93.0%', status: 'DISTINCTION TRACK', guardian: 'Sanjay Deshmukh (Mock)', mentor: 'Archana Nair' },
      { rollNo: 'BLR-26-02', name: 'Lokesh Reddy', stream: '2nd PUC SEBA', classSec: '2nd PUC SEBA-B1', ut1: '20.0 / 25', midTerm: '40.0 / 50', preparatory: '55.0 / 70', attendance: '89.0%', status: 'FIRST CLASS', guardian: 'Venkat Reddy (Mock)', mentor: 'Archana Nair' },
      { rollNo: 'BLR-26-03', name: 'Megha Shastri', stream: 'Class 10 High School', classSec: 'Class 10-B', ut1: '23.0 / 25', midTerm: '47.0 / 50', preparatory: '65.0 / 70', attendance: '97.0%', status: 'DISTINCTION TRACK', guardian: 'Ramesh Shastri (Mock)', mentor: 'Archana Nair' }
    ]
  }
};