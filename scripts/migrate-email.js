const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const envLines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  envLines.forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      process.env[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, '');
    }
  });
}

const { query } = require('../lib/db');

async function migrateEmailSchema() {
  try {
    console.log('Adding email column to Neon PostgreSQL users table...');
    await query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS email VARCHAR(150) DEFAULT '';`);
    
    // Seed initial demo email addresses
    await query("UPDATE users SET email = 'chigilarnishanth687@gmail.com' WHERE username IN ('chairman_demo', 'chairman_chigilar');");
    await query("UPDATE users SET email = 'PES1UG24CS302@stu.pes.edu' WHERE username = 'ckm_admin_1';");
    await query("UPDATE users SET email = 'principal@chigilar.edu.in' WHERE username = 'ckm_principal_1';");
    await query("UPDATE users SET email = 'hod_chem@chigilar.edu.in' WHERE username = 'ckm_hod_chem';");
    await query("UPDATE users SET email = 'teacher1@chigilar.edu.in' WHERE username = 'ckm_teacher_1';");
    await query("UPDATE users SET email = 'staff1@chigilar.edu.in' WHERE username = 'ckm_staff_1';");
    await query("UPDATE users SET email = 'admission@chigilar.edu.in' WHERE username = 'ckm_admission_1';");
    await query("UPDATE users SET email = 'trust@chigilar.edu.in' WHERE username = 'ckm_trust_1';");

    const users = await query("SELECT id, username, role, email FROM users ORDER BY id ASC;");
    console.log('\n=== Updated Accounts with Email Addresses ===');
    console.table(users);
  } catch (err) {
    console.error('Migration Error:', err.message);
  }
}

migrateEmailSchema();