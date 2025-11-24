-- Complaint Management System Database Schema
-- Run this script to create the database and tables

-- Create Database
CREATE DATABASE IF NOT EXISTS complaint_management_system;
USE complaint_management_system;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('student', 'admin') DEFAULT 'student',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Complaints Table
CREATE TABLE IF NOT EXISTS complaints (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    category VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    priority ENUM('low', 'medium', 'high', 'critical') DEFAULT 'medium',
    status ENUM('pending', 'in_progress', 'resolved') DEFAULT 'pending',
    admin_remark TEXT DEFAULT NULL,
    image_path VARCHAR(500) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_student_id (student_id),
    INDEX idx_status (status),
    INDEX idx_category (category),
    INDEX idx_priority (priority),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Complaint History Table
CREATE TABLE IF NOT EXISTS complaint_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    complaint_id INT NOT NULL,
    old_status ENUM('pending', 'in_progress', 'resolved') NOT NULL,
    new_status ENUM('pending', 'in_progress', 'resolved') NOT NULL,
    changed_by INT NOT NULL,
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (complaint_id) REFERENCES complaints(id) ON DELETE CASCADE,
    FOREIGN KEY (changed_by) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_complaint_id (complaint_id),
    INDEX idx_changed_by (changed_by),
    INDEX idx_changed_at (changed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert Default Admin User
-- Password: admin123 (hashed with bcrypt)
INSERT INTO users (name, email, password_hash, role) VALUES
('Admin User', 'admin@complaint.com', '$2a$10$uQchWZkKgvGxq1sUUHyF5uZH.7ZwzooN2m4zP1iVbg6gd9qyaA86a', 'admin')
ON DUPLICATE KEY UPDATE name=name;

-- Insert Sample Student User for Testing
-- Password: student123 (hashed with bcrypt)
INSERT INTO users (name, email, password_hash, role) VALUES
('John Doe', 'student@complaint.com', '$2a$10$7Yt0gEPuHQf1hn6XES8/XOJ2MBjyB3jqdBxC8ZmMu/DX6PEYhYQsu', 'student')
ON DUPLICATE KEY UPDATE name=name;

-- Create uploads directory trigger (for reference - actual directory created by Node.js)
-- Ensure the Node.js application has write permissions to the uploads folder
