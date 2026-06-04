# Smart School Information System

A modern School Information System (SIS) designed for elementary, junior high, senior high schools, and vocational schools.

This project is currently focused on frontend development using mock data before backend integration.

---

## Overview

The system integrates:

- Student Management
- Teacher Management
- Class Management
- Curriculum Management
- Schedule Management
- RFID Attendance
- Academic Reports
- Dashboard Analytics

RFID attendance devices will later send attendance events directly to backend APIs.

Current phase:
Frontend Prototype (Mock Data)

Future phase:
PHP Native REST API + MySQL

---

## Objectives

Build a professional and modern school management dashboard that is:

- Easy to use
- Mobile responsive
- Scalable
- Ready for backend integration
- Suitable for real school operations

---

## Tech Stack

### Frontend

- Vite
- React 19
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Router
- Zustand
- TanStack Query
- Recharts

### Mocking

- Local JSON Data
- Mock API Service Layer

### Future Backend

- PHP Native
- MySQL
- REST API
- JWT Authentication

### Future Hardware Integration

- RFID Reader
- ESP32 + RFID
- Attendance API Endpoint

---

## User Roles

### Super Admin

Can manage the entire system.

### School Admin

Manages school operational data.

### Teacher

Manages attendance and grades.

### Homeroom Teacher

Monitors students within assigned classes.

### Student

Views attendance and academic records.

### Parent

Monitors student attendance and performance.

---

## Main Modules

### Dashboard

- School Statistics
- Attendance Statistics
- Student Statistics
- Teacher Statistics
- Recent Activities
- Attendance Charts

### Student Management

- Student List
- Student Details
- RFID Card Assignment
- Student Status

### Teacher Management

- Teacher List
- Teacher Details
- Teacher Attendance

### Class Management

- Class List
- Homeroom Assignment
- Student Assignment

### Curriculum Management

- Subjects
- Academic Year
- Semester
- Teaching Schedule

### Attendance Management

- RFID Scan Monitoring
- Attendance Records
- Daily Attendance
- Monthly Attendance
- Attendance Reports

### Reporting

- Attendance Report
- Student Report
- Teacher Report
- Export Excel

---

## RFID Attendance Workflow

1. Student taps RFID card.
2. RFID Reader sends UID.
3. ESP32 sends attendance data to API.
4. API validates RFID card.
5. Attendance record created.
6. Dashboard updates in real-time.

Example Future API:

POST /api/attendance/rfid

{
  "rfid_uid": "A1B2C3D4",
  "device_id": "gate-01",
  "timestamp": "2026-05-25T07:00:00"
}

---

## Current Development Scope

Frontend only.

Requirements:

- No Backend
- No Authentication
- No Database
- Mock Data Only
- Enterprise Dashboard UI
- Responsive Layout

---

## Folder Structure

src/

├── app/

├── components/

├── features/

│   ├── dashboard/

│   ├── students/

│   ├── teachers/

│   ├── classes/

│   ├── curriculum/

│   ├── attendance/

│   └── reports/

├── layouts/

├── routes/

├── services/

├── store/

├── mocks/

├── types/

└── utils/

---

## Development Phase

Phase 1

Frontend Mock Prototype

Phase 2

PHP Native Backend

Phase 3

RFID Device Integration

Phase 4

Production Deployment

---

## Author

Rizky adi zaelani