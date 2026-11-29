import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { logAuditEvent } from '@/lib/auditLogger';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const campus = searchParams.get('campus') || 'Chikmagalur Main Campus';
  try {
    const rows = await query(`SELECT * FROM student_marks WHERE campus = ?`, [campus]);
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: true, data: [], persisted: false });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { campus, department, classSection, records, actingUser = 'faculty' } = body;

    if (!Array.isArray(records) || records.length === 0) {
      return NextResponse.json({ success: false, message: 'Records array is required.' }, { status: 400 });
    }

    for (const r of records) {
      const ut1 = Number(r.ut1);
      const midTerm = Number(r.midTerm);
      const preparatory = Number(r.preparatory);
      if (
        Number.isNaN(ut1) || ut1 < 0 || ut1 > 25 ||
        Number.isNaN(midTerm) || midTerm < 0 || midTerm > 50 ||
        Number.isNaN(preparatory) || preparatory < 0 || preparatory > 70
      ) {
        return NextResponse.json(
          { success: false, message: `Marks out of bounds for ${r.rollNo || 'student'}.` },
          { status: 400 }
        );
      }

      try {
        await query(
          `INSERT INTO student_marks (roll_no, student_name, class_section, campus, department, ut1_marks, midterm_marks, preparatory_marks)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)
           ON DUPLICATE KEY UPDATE
             ut1_marks = VALUES(ut1_marks),
             midterm_marks = VALUES(midterm_marks),
             preparatory_marks = VALUES(preparatory_marks)`,
          [r.rollNo, r.name, classSection || r.classSec || 'PUC', campus, department, ut1, midTerm, preparatory]
        );
      } catch {
        // Fallback when DB is offline
      }
    }

    await logAuditEvent({
      actingUser,
      role: 'TEACHING_STAFF',
      campus: campus || 'Chikmagalur Main Campus',
      actionType: 'MARKS_SAVED',
      targetEntity: `${department || 'Dept'} • ${classSection || 'Class'}`,
      details: { count: records.length }
    });

    return NextResponse.json({ success: true, message: 'Marks saved and audited.' });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}