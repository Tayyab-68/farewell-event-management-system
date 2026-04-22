-- =============================================
-- Farewell Event Management System
-- Database Schema
-- =============================================

CREATE DATABASE IF NOT EXISTS farewell;
USE farewell;

-- Events table
CREATE TABLE IF NOT EXISTS event (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    event_name    VARCHAR(255)   NOT NULL,
    event_date    DATE           NOT NULL,
    event_location VARCHAR(255)  NOT NULL,
    event_budget  DECIMAL(10,2)  NOT NULL,
    created_at    TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);

-- Menu items table
CREATE TABLE IF NOT EXISTS menu (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    item_name        VARCHAR(255)   NOT NULL,
    item_description TEXT,
    price            DECIMAL(10,2)  NOT NULL,
    created_at       TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);

-- Teachers table
CREATE TABLE IF NOT EXISTS teacher (
    teacher_id      VARCHAR(50)  PRIMARY KEY,
    first_name      VARCHAR(100) NOT NULL,
    last_name       VARCHAR(100) NOT NULL,
    email           VARCHAR(255) NOT NULL UNIQUE,
    department      VARCHAR(100) NOT NULL,
    phone_number    VARCHAR(20)  NOT NULL,
    invites_family  ENUM('yes','no') NOT NULL,
    family_count    INT          DEFAULT 0,
    created_at      TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- Students table
CREATE TABLE IF NOT EXISTS student (
    student_id   VARCHAR(50)  PRIMARY KEY,
    first_name   VARCHAR(100) NOT NULL,
    last_name    VARCHAR(100) NOT NULL,
    email        VARCHAR(255) NOT NULL UNIQUE,
    phone_number VARCHAR(20)  NOT NULL,
    batch        VARCHAR(50)  NOT NULL,
    created_at   TIMESTAMP    DEFAULT CURRENT_TIMESTAMP
);

-- Budget table
CREATE TABLE IF NOT EXISTS budget (
    id                   INT AUTO_INCREMENT PRIMARY KEY,
    total_budget         DECIMAL(10,2) NOT NULL,
    miscellaneous_budget DECIMAL(10,2) NOT NULL,
    category             VARCHAR(100)  NOT NULL,
    allocated_budget     DECIMAL(10,2) NOT NULL,
    budget_spent         DECIMAL(10,2) DEFAULT 0,
    created_at           TIMESTAMP     DEFAULT CURRENT_TIMESTAMP
);
