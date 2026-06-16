-- Portfolio schema (MySQL)

CREATE DATABASE IF NOT EXISTS portfolio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio;

-- Projects
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  technologies TEXT,
  image_url VARCHAR(255),
  github_link VARCHAR(255),
  live_link VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Skills
CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  skill_name VARCHAR(100) NOT NULL,
  level INT NOT NULL DEFAULT 50, -- 0..100
  category VARCHAR(80) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact messages
CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(200) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Optional users table for future admin auth
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(200) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed projects
INSERT INTO projects (title, description, technologies, image_url, github_link, live_link)
VALUES
('Moducare Management System',
 'A management system that helps organize and streamline administrative workflows with a user-friendly interface.',
 'HTML, CSS, JavaScript, Node.js, Express, SQL',
 NULL,
 'https://github.com/example/moducare-management',
 NULL),
('Hospital ICT Setup Project',
 'Network and ICT deployment plan with troubleshooting steps and documentation for a hospital environment.',
 'Networking, Hardware Troubleshooting, Windows Installation',
 NULL,
 'https://github.com/example/hospital-ict-setup',
 NULL),
('Network Configuration Project',
 'Designed and configured a small network topology with IP addressing, routing concepts, and connectivity testing.',
 'Networking, T568A/T568B, Ethernet Configuration',
 NULL,
 'https://github.com/example/network-configuration',
 NULL),
('Student Management System',
 'A student management system to manage students, courses, and records using a database-backed approach.',
 'SQL, Node.js, Express, JavaScript',
 NULL,
 'https://github.com/example/student-management-system',
 NULL)
;

-- Seed skills
INSERT INTO skills (skill_name, level, category)
VALUES
('HTML', 90, 'Technical Skills'),
('CSS', 85, 'Technical Skills'),
('JavaScript', 80, 'Technical Skills'),
('Git & GitHub', 75, 'Technical Skills'),
('SQL', 80, 'Technical Skills'),
('Networking', 75, 'Technical Skills'),
('Computer Maintenance', 80, 'Hardware Skills'),
('Windows Installation', 70, 'Hardware Skills'),
('Ethernet Cable Configuration (T568A/T568B)', 70, 'Hardware Skills'),
('Teamwork', 85, 'Soft Skills'),
('Problem Solving', 80, 'Soft Skills'),
('Communication', 80, 'Soft Skills')
;

