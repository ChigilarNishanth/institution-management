CREATE TYPE user_role AS ENUM (
    'ADMIN', 'CHAIRMAN', 'PRINCIPAL', 'HOD', 
    'TEACHING_STAFF', 'NON_TEACHING_STAFF', 
    'ADMISSION', 'TRUST', 'STUDENT'
);

CREATE TABLE users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role user_role NOT NULL,
    department VARCHAR(50), -- Required for HOD and Teaching Staff
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE student_subject_performance (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    roll_no VARCHAR(20) NOT NULL,
    student_name VARCHAR(100) NOT NULL,
    class_sec VARCHAR(30) NOT NULL,
    combination VARCHAR(15) NOT NULL,
    department VARCHAR(50) NOT NULL,
    subject_name VARCHAR(50) NOT NULL,
    isa1_score NUMERIC(5,2),
    isa2_score NUMERIC(5,2),
    esa_score NUMERIC(5,2),
    mcq_mock_avg NUMERIC(5,2),
    lab_assignment_score NUMERIC(5,2),
    subject_attendance_pct NUMERIC(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);