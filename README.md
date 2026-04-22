# 🎓 Farewell Event Management System

A full-stack web application designed to streamline the planning and management of university farewell events. Built with **Node.js**, **Express.js**, and **MySQL**, the system provides a centralized platform for event organizers to manage registrations, menus, budgets, and teams.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributors](#contributors)

---

## Overview

The **Farewell Event Management System** was developed as a semester project for the *Database Systems* course. It allows event coordinators to handle all aspects of a farewell event through a clean web interface — from registering attendees (students and teachers) to tracking the event budget and planning the catering menu.

---

## ✨ Features

- **Student & Teacher Registration** — Separate signup forms for students and faculty with full form validation
- **Event Management** — Create and store event details including date, location, and budget
- **Menu Planning** — Add and manage catering menu items with descriptions and prices
- **Budget Allocation** — Track total budget, allocate funds per category, and monitor spending
- **Responsive UI** — Mobile-friendly design using Bootstrap 4
- **Secure Configuration** — Database credentials managed via environment variables (`.env`)

---

## 🛠 Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Runtime    | Node.js                 |
| Framework  | Express.js v4           |
| Database   | MySQL                   |
| Frontend   | HTML5, CSS3, Bootstrap 4|
| Templating | Static HTML served via Express |
| Config     | dotenv                  |

---

## 📁 Project Structure

```
farewell-event-management-system/
├── app.js                  # Main server entry point
├── package.json            # Project metadata and dependencies
├── schema.sql              # MySQL database schema
├── .env.example            # Environment variable template
├── .gitignore
├── public/                 # Static assets
│   ├── css/
│   ├── js/
│   ├── fonts/
│   └── images/
├── views/                  # HTML pages
│   ├── index.html          # Landing page
│   ├── login.html
│   ├── menu-selection.html
│   ├── menu.html           # Menu management
│   ├── budget.html         # Budget allocation
│   ├── review.html
│   ├── teams.html
│   ├── signupStudents.html
│   └── signupTeachers.html
└── routes/
    └── index.js
```

---

## 🗄 Database Schema

The system uses five MySQL tables:

| Table     | Description                                      |
|-----------|--------------------------------------------------|
| `event`   | Stores event details (name, date, location, budget) |
| `student` | Student registrations with batch and contact info |
| `teacher` | Teacher registrations with department and family invite data |
| `menu`    | Catering menu items with descriptions and prices |
| `budget`  | Budget allocations per category with spend tracking |

> Run `schema.sql` to create all tables automatically.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14+)
- [MySQL](https://www.mysql.com/) (v5.7+)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Tayyab-68/farewell-event-management-system.git
   cd farewell-event-management-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up the database**
   ```bash
   mysql -u root -p < schema.sql
   ```

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Open `.env` and fill in your MySQL credentials:
   ```env
   PORT=8080
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=farewell
   ```

5. **Start the server**
   ```bash
   npm start
   ```

6. Open your browser and navigate to `http://localhost:8080`

---

## 🔌 API Endpoints

| Method | Endpoint          | Description                        |
|--------|-------------------|------------------------------------|
| GET    | `/`               | Landing page                       |
| GET    | `/login`          | Login page                         |
| GET    | `/signupStudents` | Student registration page          |
| GET    | `/signupTeachers` | Teacher registration page          |
| GET    | `/menu-selection` | Menu selection page                |
| POST   | `/signup-student` | Register a new student             |
| POST   | `/signup-teacher` | Register a new teacher             |
| POST   | `/submit-event`   | Submit event details               |
| POST   | `/submit-menu`    | Add a menu item                    |
| POST   | `/submit-budget`  | Submit budget allocation           |

---

## 👨‍💻 Contributors

| Student ID | Contribution         |
|------------|----------------------|
| 22i-1938   | Backend & DB Integration |
| 22i-2076   | Frontend & UI Design |
| 22i-1882   | Database Schema & Testing |

---

## 📄 License

This project was developed for academic purposes as part of the **Database Systems** course.
