-- PostgreSQL Schema for Chigilar Educational Institutions (24/7 Serverless Stack)

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  department VARCHAR(100) DEFAULT 'General',
  mobile VARCHAR(20) DEFAULT '',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS otps (
  id SERIAL PRIMARY KEY,
  identifier VARCHAR(100) NOT NULL,
  otp_code VARCHAR(10) NOT NULL,
  purpose VARCHAR(50) DEFAULT '2FA_LOGIN',
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS student_marks (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(50) NOT NULL,
  student_name VARCHAR(100) NOT NULL,
  class_section VARCHAR(50) NOT NULL,
  subject VARCHAR(100) NOT NULL,
  exam_type VARCHAR(50) NOT NULL,
  marks_obtained NUMERIC(5,2) NOT NULL,
  max_marks NUMERIC(5,2) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  recorded_by VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS student_attendance (
  id SERIAL PRIMARY KEY,
  student_id VARCHAR(50) NOT NULL,
  student_name VARCHAR(100) NOT NULL,
  class_section VARCHAR(50) NOT NULL,
  attended_classes INT NOT NULL,
  total_classes INT NOT NULL,
  campus VARCHAR(100) NOT NULL,
  recorded_by VARCHAR(100) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS syllabus_modules (
  id SERIAL PRIMARY KEY,
  department VARCHAR(100) NOT NULL,
  module_name VARCHAR(200) NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending',
  target_date DATE,
  completion_pct INT DEFAULT 0,
  campus VARCHAR(100) NOT NULL,
  updated_by VARCHAR(100) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS campus_facilities (
  id SERIAL PRIMARY KEY,
  facility_name VARCHAR(150) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'Operational',
  last_inspected TIMESTAMPTZ DEFAULT NOW(),
  managed_by VARCHAR(100) NOT NULL
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id SERIAL PRIMARY KEY,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  acting_user VARCHAR(100) NOT NULL,
  role VARCHAR(50) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  action_type VARCHAR(100) NOT NULL,
  target_entity VARCHAR(200) NOT NULL,
  details JSONB
);

-- Seed Initial Users (Default hashed password for demo@123: $2b$10$uSkP7mEgzcocG...)
INSERT INTO users (username, password_hash, role, campus, department, mobile)
VALUES 
  ('chairman_demo', '$2b$10$uSkP7mEgzcocG', 'CHAIRMAN', 'All Campuses', 'Administration', '9900000001'),
  ('ckm_admin_1', '$2b$10$uSkP7mEgzcocG', 'ADMIN', 'Chikmagalur Main Campus', 'Administration', '9900000002'),
  ('ckm_principal_1', '$2b$10$uSkP7mEgzcocG', 'PRINCIPAL', 'Chikmagalur Main Campus', 'Academics', '9900000003'),
  ('ckm_hod_chem', '$2b$10$uSkP7mEgzcocG', 'HOD', 'Chikmagalur Main Campus', 'Chemistry', '9900000004'),
  ('ckm_teacher_1', '$2b$10$uSkP7mEgzcocG', 'TEACHING_STAFF', 'Chikmagalur Main Campus', 'Chemistry', '9900000005'),
  ('ckm_staff_1', '$2b$10$uSkP7mEgzcocG', 'NON_TEACHING_STAFF', 'Chikmagalur Main Campus', 'Facilities', '9900000006'),
  ('ckm_admission_1', '$2b$10$uSkP7mEgzcocG', 'ADMISSION', 'Chikmagalur Main Campus', 'Admissions', '9900000007'),
  ('ckm_trust_1', '$2b$10$uSkP7mEgzcocG', 'TRUST', 'Chikmagalur Main Campus', 'Trust Operations', '9900000008')
ON CONFLICT (username) DO NOTHING;