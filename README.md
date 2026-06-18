# TaskFlow 🚀

A modern task management dashboard built with **React**, **Vite**, **Tailwind CSS**, and **Express.js**.

TaskFlow helps users organize, track, and manage daily tasks through a clean and responsive interface featuring task creation, task management, progress tracking, priority handling, calendar views, and user settings.

---

## ✨ Features

### 📊 Dashboard Analytics
- Total task overview
- Completed task tracking
- Pending task monitoring
- Overdue task alerts
- Due today reminders
- Completion rate statistics
- High-priority task indicators

### ✅ Task Management
- Create new tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as completed
- Task priority levels:
  - Low
  - Medium
  - High
- Task status management:
  - Todo
  - In Progress
  - Completed

### 🔍 Search & Filtering
- Search tasks instantly
- Filter tasks by status
- Quick task access

### 📅 Calendar View
- Dedicated calendar page
- Visual task scheduling
- Deadline tracking

### 👤 User Features
- Login authentication
- Protected routes
- Account management
- Settings management

### 🎨 Modern UI
- Responsive design
- Dark mode support
- Clean dashboard layout
- Mobile-friendly interface
- Modern card-based components

---

## 🛠️ Tech Stack

### Frontend
- React 19
- Vite
- React Router DOM
- Tailwind CSS
- React Icons
- Headless UI

### Backend
- Node.js
- Express.js
- CORS

### Data Storage
- JSON File Storage
- REST API Architecture

---

## 📂 Project Structure

```text
taskflow/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskForm.jsx
│   │   ├── TaskModal.jsx
│   │   ├── Topbar.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── CreateTask.jsx
│   │   ├── Calendar.jsx
│   │   ├── Login.jsx
│   │   ├── Account.jsx
│   │   ├── Settings.jsx
│   │   └── Help.jsx
│   │
│   ├── utils/
│   └── assets/
│
├── server/
│   ├── data/
│   │   └── tasks.json
│   └── index.js
│
└── package.json
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/taskflow.git
cd taskflow
```

---

### 2. Install Frontend Dependencies

```bash
npm install
```

---

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

---

## ▶️ Running the Application

### Start Backend Server

```bash
cd server
npm run dev
```

Server runs on:

```text
http://localhost:5000
```

---

### Start Frontend

Open a new terminal:

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔌 API Endpoints

### Get All Tasks

```http
GET /api/tasks
```

### Create Task

```http
POST /api/tasks
```

### Update Task

```http
PUT /api/tasks/:id
```

### Delete Task

```http
DELETE /api/tasks/:id
```

---

## 📈 Task Model

```json
{
  "id": 1,
  "title": "Learn Express",
  "description": "Create APIs",
  "priority": "Medium",
  "status": "Todo",
  "dueDate": "2026-06-20",
  "category": "Learning",
  "completed": false,
  "createdAt": "2026-06-18T00:00:00.000Z"
}
```

---

## 🔒 Authentication

The application includes protected routes to prevent unauthorized access to dashboard pages.

Protected pages include:

- Dashboard
- Create Task
- Calendar
- Account
- Settings
- Help

---

## 🚀 Future Improvements

- User registration system
- Database integration (MongoDB/PostgreSQL)
- Team collaboration
- Notifications & reminders
- Drag-and-drop task boards
- Recurring tasks
- Cloud deployment
- Task attachments
- Activity logs
- Real-time updates

---

## 📸 Screenshots

<img width="1915" height="944" alt="image" src="https://github.com/user-attachments/assets/ca6fa838-59b2-47a4-a960-53a97b44d299" />
<img width="1919" height="1079" alt="image" src="https://github.com/user-attachments/assets/242cea17-5ed2-4424-adb4-b981409776c5" />
<img width="1916" height="942" alt="image" src="https://github.com/user-attachments/assets/070fc9fc-5e61-420a-8e77-27a069aa03e5" />
<img width="1898" height="945" alt="image" src="https://github.com/user-attachments/assets/fc273f8f-7f4f-4c7c-8060-a7ee9ea51c1f" />
<img width="1914" height="942" alt="image" src="https://github.com/user-attachments/assets/9ce0f87c-551c-418f-b148-749b823938b7" />
<img width="785" height="326" alt="image" src="https://github.com/user-attachments/assets/6902aa52-f248-4b96-a0a5-c33d341413da" />
<img width="1915" height="943" alt="image" src="https://github.com/user-attachments/assets/505352a3-db05-4b72-9b2e-5648c8328e2c" />
<img width="1901" height="941" alt="image" src="https://github.com/user-attachments/assets/8c5fc2ef-7d59-45fd-b186-e7ce7e9016c8" />


```

---

## 👨‍💻 Author

Developed by **Kavinda**

Network Engineer 
