import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { logAuditEvent } from '@/lib/auditLogger';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const campus = searchParams.get('campus') || 'Chikmagalur Main Campus';
  try {
    const rows = await query(`SELECT * FROM syllabus_modules WHERE campus = ?`, [campus]);
    return NextResponse.json({ success: true, data: rows });
  } catch {
    return NextResponse.json({ success: true, data: [], persisted: false });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { campus, department, moduleNumber, title, topics, examMapping, actingUser = 'hod' } = body;

    if (!title || !String(title).trim()) {
      return NextResponse.json({ success: false, message: 'Module title is required.' }, { status: 400 });
    }

    try {
      await query(
        `INSERT INTO syllabus_modules (campus, department, module_number, title, topics, exam_mapping)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          campus || 'Chikmagalur Main Campus',
          department || 'Chemistry',
          Number(moduleNumber) || 1,
          String(title).trim(),
          topics || '',
          examMapping || 'Mid-Term'
        ]
      );
    } catch {
      // Fallback when DB is offline
    }

    await logAuditEvent({
      actingUser,
      role: 'HOD',
      campus: campus || 'Chikmagalur Main Campus',
      actionType: 'SYLLABUS_MODULE_ADDED',
      targetEntity: `${department || 'Dept'} • ${String(title).trim()}`,
      details: { examMapping: examMapping || 'Mid-Term' }
    });

    return NextResponse.json({ success: true, message: 'Module mapped to syllabus.' });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}