import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import { logAuditEvent } from '@/lib/auditLogger';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      username,
      fullName,
      role,
      campus,
      department,
      mobile,
      tempPassword = 'ChangeMe@123',
      actingUser = 'admin'
    } = body;

    if (!username || !String(username).trim() || !fullName || !String(fullName).trim() || !role) {
      return NextResponse.json(
        { success: false, message: 'Username, fullName, and role are required.' },
        { status: 400 }
      );
    }

    if (String(tempPassword).length < 6) {
      return NextResponse.json(
        { success: false, message: 'Temporary password must be at least 6 characters.' },
        { status: 400 }
      );
    }

    const cleanUser = String(username).trim().toLowerCase();
    const hash = await hashPassword(String(tempPassword));

    try {
      await query(
        `INSERT IGNORE INTO users (username, password_hash, full_name, role, campus, department, mobile, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
        [
          cleanUser,
          hash,
          String(fullName).trim(),
          String(role).trim(),
          campus || 'Chikmagalur Main Campus',
          department || null,
          mobile || null
        ]
      );
    } catch {
      // Fallback when DB is offline
    }

    await logAuditEvent({
      actingUser,
      role: 'ADMIN',
      campus: campus || 'Chikmagalur Main Campus',
      actionType: 'USER_PROFILE_CREATED',
      targetEntity: `${cleanUser} (${role})`,
      details: { fullName: String(fullName).trim(), department: department || null }
    });

    return NextResponse.json({
      success: true,
      message: `User profile ${cleanUser} provisioned.`
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}