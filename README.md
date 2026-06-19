# 🎓 Campus Event AI

A full-stack Campus Event Management Platform that enables students to discover and register for campus events while allowing organizers and administrators to manage events efficiently.

## 🚀 Live Demo

Frontend:
https://campus-event-ai-frontend-r3py.vercel.app/

Backend API:
https://campuseventai-backend.onrender.com/

Backend Repository:
https://github.com/Lahari-333/CampusEventAI-Backend

---

## 📌 Overview

Campus Event AI is a role-based event management platform designed to simplify the organization and participation of campus events.

The application allows:

- Students to browse and register for events.
- Organizers to create and publish events.
- Administrators to monitor registrations and manage the platform.

The project follows a full-stack architecture using Next.js for the frontend, Spring Boot for backend services, and PostgreSQL for persistent data storage.

---

## ✨ Features

### 👨‍🎓 Student Module
- View all available events
- Access detailed event information
- Register for events
- Track event registrations

### 🎯 Organizer Module
- Create new events
- Publish events
- Manage event information

### 👨‍💼 Admin Module
- View all registrations
- Monitor platform activity
- Manage event registrations

### 🔐 Authentication
- User Signup
- User Login
- Role-Based Access Control
- Student, Organizer, and Admin Roles

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Spring Boot
- Java
- Spring Data JPA
- REST APIs

### Database
- PostgreSQL
- Neon PostgreSQL

### Deployment
- Vercel (Frontend)
- Render (Backend)

### Version Control
- Git
- GitHub

---

## 🏗️ System Architecture

Frontend (Next.js + React)
        ↓
REST APIs
        ↓
Backend (Spring Boot)
        ↓
PostgreSQL Database (Neon)

---

## 📡 REST API Endpoints

### Events

| Method | Endpoint |
|----------|----------|
| GET | /events |
| GET | /events/{id} |
| POST | /events/add |
| PUT | /events/{id} |
| DELETE | /events/{id} |

### Authentication

| Method | Endpoint |
|----------|----------|
| POST | /signup |
| POST | /login |

### Registrations

| Method | Endpoint |
|----------|----------|
| POST | /register |
| GET | /registrations |

---

## 💾 Database Entities

### User
- id
- username
- password
- role

### Event
- id
- event
- location
- date

### Registration
- id
- studentName
- email
- eventId

---

## 🌐 Deployment

### Frontend Deployment
Hosted on Vercel:

https://campus-event-ai-frontend-r3py.vercel.app/

### Backend Deployment
Hosted on Render:

https://campuseventai-backend.onrender.com/

### Database
Hosted on Neon PostgreSQL

---

## 🎯 Sample Events

- GDG Cloud Study Jam
- AI & ML Workshop
- Web Development Bootcamp
- Campus Coding Challenge

---

## 📚 Key Concepts Demonstrated

- Full-Stack Development
- REST API Development
- Role-Based Authentication
- Spring Boot Backend Development
- React & Next.js Development
- PostgreSQL Database Integration
- CRUD Operations
- Cloud Deployment
- Client-Server Architecture
- State Management
- Responsive UI Design

---

## 👩‍💻 Author

Lahari Tummala

GitHub:
https://github.com/Lahari-333

LinkedIn:
(Add your LinkedIn URL)

---
⭐ If you found this project useful, consider giving it a star.
