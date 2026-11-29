import { query } from '@/lib/db';

export async function logAuditEvent({ actingUser, role, campus, actionType, targetEntity, details }) {
  try {
    await query(
      `INSERT INTO audit_logs (acting_user, role, campus, action_type, target_entity, details)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        actingUser || 'SYSTEM',
        role || 'UNKNOWN',
        campus || 'GLOBAL',
        actionType || 'GENERIC_ACTION',
        targetEntity || 'N/A',
        typeof details === 'object' ? JSON.stringify(details) : details || ''
      ]
    );
  } catch (err) {
    console.error('Audit Logging Error (Fallback active):', err);
  }
}