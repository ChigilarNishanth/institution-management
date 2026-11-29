CREATE DATABASE IF NOT EXISTS chigilar_edu_db;
USE chigilar_edu_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('CHAIRMAN', 'ADMISSION', 'TRUST', 'TEACHING_STAFF', 'NON_TEACHING_STAFF', 'HOD', 'PRINCIPAL', 'ADMIN', 'STUDENT') NOT NULL,
  department VARCHAR(100) DEFAULT NULL,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(150) DEFAULT NULL,
  phone VARCHAR(50) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Applications Table (Admission Office)
CREATE TABLE IF NOT EXISTS applications (
  id VARCHAR(50) PRIMARY KEY,
  student_name VARCHAR(150) NOT NULL,
  stream VARCHAR(100) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  tc_verified BOOLEAN DEFAULT FALSE,
  tc_file_path VARCHAR(255) DEFAULT NULL,
  fee_status VARCHAR(100) DEFAULT 'Pending',
  status ENUM('Under Review', 'Verified', 'Approved') DEFAULT 'Under Review',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Trust Grants Table (Trust Office)
CREATE TABLE IF NOT EXISTS trust_grants (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  allocation_amount VARCHAR(100) NOT NULL,
  campus VARCHAR(100) NOT NULL,
  proposal_doc_path VARCHAR(255) DEFAULT NULL,
  status ENUM('Approved', 'In Review') DEFAULT 'In Review',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Student Marks Table (HOD & Teaching Staff)
CREATE TABLE IF NOT EXISTS student_marks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no VARCHAR(50) NOT NULL,
  student_name VARCHAR(150) NOT NULL,
  department VARCHAR(100) NOT NULL,
  class_sec VARCHAR(100) NOT NULL,
  unit_test1 VARCHAR(50) DEFAULT '0 / 25',
  mid_term VARCHAR(50) DEFAULT '0 / 50',
  preparatory VARCHAR(50) DEFAULT '0 / 70',
  attendance VARCHAR(20) DEFAULT '0%',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);