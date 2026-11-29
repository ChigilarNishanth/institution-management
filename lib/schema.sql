-- Chigilar Educational Institutions MySQL Production Schema & Seed Data

CREATE DATABASE IF NOT EXISTS chigilar_institution_db;
USE chigilar_institution_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  role VARCHAR(50) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  department VARCHAR(100) DEFAULT NULL,
  mobile VARCHAR(20) DEFAULT NULL,
  is_active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS otps (
  id INT AUTO_INCREMENT PRIMARY KEY,
  identifier VARCHAR(100) NOT NULL,
  otp_code VARCHAR(10) NOT NULL,
  purpose VARCHAR(50) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_id_purpose (identifier, purpose)
);

CREATE TABLE IF NOT EXISTS student_marks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no VARCHAR(50) NOT NULL,
  student_name VARCHAR(150) NOT NULL,
  class_section VARCHAR(50) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  ut1_marks DECIMAL(5,2) DEFAULT 0.00,
  midterm_marks DECIMAL(5,2) DEFAULT 0.00,
  preparatory_marks DECIMAL(5,2) DEFAULT 0.00,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_student_dept (roll_no, department)
);

CREATE TABLE IF NOT EXISTS student_attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no VARCHAR(50) NOT NULL,
  student_name VARCHAR(150) NOT NULL,
  class_section VARCHAR(50) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  total_classes INT DEFAULT 100,
  attended_classes INT DEFAULT 0,
  shortage_notice_issued TINYINT(1) DEFAULT 0,
  notice_date DATETIME DEFAULT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_student_att (roll_no, campus)
);

CREATE TABLE IF NOT EXISTS syllabus_modules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  campus VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  module_number INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  topics TEXT NOT NULL,
  exam_mapping VARCHAR(100) NOT NULL,
  status VARCHAR(50) DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS campus_facilities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  facility_code VARCHAR(60) NOT NULL UNIQUE,
  campus VARCHAR(100) NOT NULL,
  facility_name VARCHAR(200) NOT NULL,
  status VARCHAR(60) DEFAULT 'Operational',
  last_check VARCHAR(255) DEFAULT 'Verified',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  acting_user VARCHAR(100) NOT NULL,
  role VARCHAR(50) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  action_type VARCHAR(100) NOT NULL,
  target_entity VARCHAR(255) NOT NULL,
  details TEXT
);

-- Seed initial demo users (bcrypt hash for 'demo@123')
INSERT IGNORE INTO users (username, password_hash, full_name, role, campus, department, mobile, is_active) VALUES
('chairman_chigilar', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Nishanth T Chigilar', 'CHAIRMAN', 'All Campuses', NULL, '+91 94480 00001', 1),
('ckm_principal', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Dr. Madhusudan Rao', 'PRINCIPAL', 'Chikmagalur Main Campus', NULL, '+91 94481 10001', 1),
('ckm_teacher_1', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Kavitha Deshmukh', 'TEACHING_STAFF', 'Chikmagalur Main Campus', 'Chemistry', '+91 94481 10005', 1),
('ckm_hod_chem', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Raghavendra Kulkarni', 'HOD', 'Chikmagalur Main Campus', 'Chemistry', '+91 94481 10101', 1),
('ckm_staff_1', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Suresh Hosamani', 'NON_TEACHING_STAFF', 'Chikmagalur Main Campus', NULL, '+91 94481 10004', 1),
('ckm_admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'Anil Kumar Bhat', 'ADMIN', 'Chikmagalur Main Campus', NULL, '+91 94481 10006', 1);