# ERP Inventory and Sales Management System

This is a complete ERP system built with Spring Boot (Backend), React (Frontend), and MySQL (Database).

## Project Structure
- `/backend`: Spring Boot Java application
- `/frontend`: React.js application
- `/database`: SQL schema and sample data

---

## 1. Prerequisites
- Java 17+
- Node.js 18+
- MySQL Server 8.0+

---

## 2. Setup Instructions

### Database Setup
1. Open MySQL and run:
   ```sql
   CREATE DATABASE erp_system;
   ```
2. Run the scripts in `/database/schema.sql` and `/database/data.sql`.

### Backend Run
1. Navigate to `backend/`
2. Update `src/main/resources/application.properties` with your MySQL password.
3. Run:
   ```bash
   ./mvnw spring-boot:run
   ```
   (Wait for "Started ErpSystemApplication")

### Frontend Run
1. Navigate to `frontend/`
2. Run:
   ```bash
   npm install
   npm start
   ```
3. Open `http://localhost:3000` in your browser.

---

## 3. Login Credentials
- **Email:** `admin@erp.com`
- **Password:** `admin123`

---

## 4. Features
- JWT Authentication
- Role-Based Dashboard
- Real-time Inventory Tracking
- Multi-product Sales Orders
- Dynamic Data Visualization (Chart.js)
