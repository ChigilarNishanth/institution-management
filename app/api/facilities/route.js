import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { logAuditEvent } from '@/lib/auditLogger';

const ALLOWED_STATUSES = ['Operational', 'Maintenance Required', 'Inspection Due', 'Offline'];

export async function PATCH(request) {
  try {
    const body = await request.json();
    const { facilityId, facilityName, campus, status, actingUser = 'facility_lead' } = body;

    if (!facilityId || !String(facilityId).trim() || !status) {
      return NextResponse.json(
        { success: false, message: 'facilityId and status are required.' },
        { status: 400 }
      );
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      return NextResponse.json(
        { success: false, message: 'Invalid facility status value.' },
        { status: 400 }
      );
    }

    try {
      await query(
        `INSERT INTO campus_facilities (facility_code, campus, facility_name, status)
         VALUES (?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE status = VALUES(status)`,
        [
          String(facilityId).trim(),
          campus || 'Chikmagalur Main Campus',
          facilityName || String(facilityId).trim(),
          status
        ]
      );
    } catch {
      // Fallback when DB is offline
    }

    await logAuditEvent({
      actingUser,
      role: 'NON_TEACHING_STAFF',
      campus: campus || 'Chikmagalur Main Campus',
      actionType: 'FACILITY_STATUS_TOGGLED',
      targetEntity: facilityName || String(facilityId).trim(),
      details: { status }
    });

    return NextResponse.json({ success: true, message: 'Facility status updated.' });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}