# 🛒 Smart Grocery Inventory Manager

## 📌 Project Overview

Smart Grocery Inventory Manager is a Full Stack Web Application designed to help users efficiently manage grocery inventory, monitor stock levels, track product expiry dates, and generate shopping reminders.

The application provides a centralized dashboard where users can add grocery items, manage inventory quantities, receive low-stock alerts, monitor expiring products, and maintain a smart shopping list.

This project demonstrates practical Full Stack Development concepts including frontend development, backend APIs, authentication, database integration, CRUD operations, inventory management, and dashboard visualization.

---

# ❗ Problem Statement

Many households, students, hostels, and small food businesses face problems such as:

- Forgetting essential grocery items
- Overstocking products unnecessarily
- Running out of important groceries
- Food wastage due to expired items
- Difficulty tracking inventory manually

This application solves these challenges by providing a digital inventory tracking system with automatic alerts and inventory monitoring.

---

# ✨ Features

### User Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes

### Inventory Management
- Add Grocery Items
- Edit Grocery Items
- Delete Grocery Items
- Update Quantity
- Category Management

### Smart Alerts
- Low Stock Alerts
- Expiry Date Alerts
- Inventory Monitoring

### Dashboard
- Total Items Overview
- Low Stock Count
- Expiry Alerts Count
- Inventory Summary

### Shopping List
- Smart Grocery List
- Quick Purchase Planning

### Additional Features
- Responsive UI
- Real-Time Updates
- Inventory Tracking
- Easy Navigation

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- React Toastify
- CSS3

## Backend

- Node.js
- Express.js

## Database

- MongoDB
- Mongoose

## Authentication

- JWT (JSON Web Token)
- bcryptjs

## Development Tools

- VS Code
- Postman / Thunder Client
- Git
- GitHub

---

# 🏗 Architecture

```text
┌─────────────────────┐
│     React Client    │
└──────────┬──────────┘
           │
           │ Axios API Calls
           ▼
┌─────────────────────┐
│    Express Server   │
└──────────┬──────────┘
           │
           │ Mongoose
           ▼
┌─────────────────────┐
│      MongoDB        │
└─────────────────────┘
```

### Application Workflow

```text
User Login/Register
        │
        ▼
Dashboard
        │
        ▼
Add Grocery Item
        │
        ▼
Inventory Management
        │
        ▼
Low Stock Detection
        │
        ▼
Expiry Tracking
        │
        ▼
Shopping List Generation
```

---

# 📂 Folder Structure

```text
Smart-Grocery-Inventory-Manager
│
├── client
│   ├── src
│   │   ├── pages
│   │   ├── components
│   │   ├── services
│   │   └── App.jsx
│   │
│   └── package.json
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── utils
│   ├── index.js
│   └── package.json
│
├── docs
│
├── README.md
├── .gitignore
└── .env.example
```

---

# 🌐 Application Routes

## Frontend Routes

| Page | URL |
|--------|--------|
| Login | http://localhost:5173/ |
| Register | http://localhost:5173/register |
| Dashboard | http://localhost:5173/dashboard |
| Inventory | http://localhost:5173/inventory |
| Add Item | http://localhost:5173/add-item |
| Shopping List | http://localhost:5173/shopping-list |

---

## Backend API Base URL

```http
http://localhost:5001/api
```

---

## Authentication APIs

### Register User

```http
POST http://localhost:5001/api/auth/register
```

### Login User

```http
POST http://localhost:5001/api/auth/login
```

---

## Grocery APIs

### Get All Grocery Items

```http
GET http://localhost:5001/api/grocery
```

### Add Grocery Item

```http
POST http://localhost:5001/api/grocery
```

### Update Grocery Item

```http
PUT http://localhost:5001/api/grocery/:id
```

Example:

```http
PUT http://localhost:5001/api/grocery/6845ab123456789
```

### Delete Grocery Item

```http
DELETE http://localhost:5001/api/grocery/:id
```

Example:

```http
DELETE http://localhost:5001/api/grocery/6845ab123456789
```

---

# 🧪 Sample Test Data

## User Registration

```json
{
  "name": "Varsha",
  "email": "varsha@gmail.com",
  "password": "12345"
}
```

## User Login

```json
{
  "email": "varsha@gmail.com",
  "password": "12345"
}
```

## Add Grocery Item

```json
{
  "name": "Milk",
  "category": "Dairy",
  "quantity": 2,
  "unit": "Packets",
  "minStock": 5,
  "expiryDate": "2026-06-15"
}
```

This item will automatically appear in:

✅ Inventory

✅ Dashboard

✅ Low Stock Alerts (because 2 < 5)

✅ Shopping List

# 🚀 How To Run Project

## Clone Repository

```
git clone https://github.com/VarshaSavalagi/Smart-Grocery-Inventory-Manager.git
```

---

## Backend Setup

```
cd server
npm install
```

### Create .env

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/smart-grocery-db
JWT_SECRET=your_jwt_secret_here
```

### Start Backend

```
npm run dev
```

Expected Output:

```bash
Server running on port 5001
MongoDB Connected Successfully
```

---

## Frontend Setup

```
cd client
npm install
npm run dev
```

Expected Output:

```bash
Local: http://localhost:5173
```

---

# 📸 Screenshots

Include the following screenshots in the repository:

## Authentication

- Register Page
![alt text](<Screenshot 2026-05-31 000923.png>)

- Login Page
![alt text](<Screenshot 2026-05-30 234509.png>)

## Dashboard

- Dashboard Overview
![alt text](<Screenshot 2026-05-31 001600.png>)

## Inventory

![alt text](<Screenshot 2026-05-31 001629.png>)

---

# 🎯 Learning Outcomes
### Frontend Development

- React Components
- React Router
- State Management
- API Integration

### Backend Development

- REST API Development
- Express.js
- Middleware
- Authentication

### Database

- MongoDB
- Mongoose Schemas
- CRUD Operations

### Security

- JWT Authentication
- Password Hashing using bcrypt

### Software Engineering

- Project Architecture
- Folder Organization
- Git Version Control
- GitHub Documentation

---

# 🌍 Real World Applications

This system can be used by:

- Families
- Students
- Hostels
- Cafeterias
- Cloud Kitchens
- Grocery Stores
- Small Businesses

to manage inventory efficiently and reduce wastage.

---

# 👨‍💻 Author

**Varsha Savalagi**

Full Stack Development Project

Built using React.js, Node.js, Express.js, MongoDB and JWT Authentication.

---
