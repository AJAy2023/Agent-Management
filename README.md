# Agent Management System

A full-stack MERN application that allows administrators to manage agents, upload CSV/XLSX files, automatically distribute tasks among agents, and monitor assigned tasks through a centralized dashboard.

---


### Demo Video

```bash
Add Demo Video Link Here https://youtu.be/I-E6PpYV6Ag
```

---

## 📌 Features

### Authentication & Authorization

* JWT-based Authentication
* Secure Login System
* Protected Routes
* Role-Based Access Control (Admin/User)

### Agent Management

* Create Agent
* View Agents
* View Agent Details
* Update Agent Information
* Delete Agent

### File Upload & Processing

* Upload CSV Files
* Upload XLSX Files
* Parse Spreadsheet Data
* Validate File Structure

### Task Distribution

* Automatic Task Assignment
* Round-Robin Distribution Logic
* Equal Distribution Across Agents
* Handles Uneven Task Counts

### Task Monitoring

* View Assigned Tasks
* View Assigned Agent Information
* Track Distributed Records

### Frontend Dashboard

* Dashboard Overview
* Agent Management Screen
* File Upload Screen
* Task Management Screen
* Error Handling UI

---

# 🛠 Tech Stack

## Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS

## Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* Multer
* XLSX

---

# 📂 Project Structure

```bash
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routers
│   ├── utils
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── Layouts
│   │   ├── pages
│   │   ├── services
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone <https://github.com/AJAy2023/Agent-Management>
cd 
```

---

## Backend Setup

```bash
cd backend
npm install
```

Create `.env`

```env
PORT=9000
MONGO_URL=your_mongodb_connection_string
JWT_TOKEN=your_secret_key
```

Start Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

---

# 👨‍💼 Agent APIs

### Create Agent

```http
POST /api/agents
```

### Get All Agents

```http
GET /api/agents
```

### Get Agent By ID

```http
GET /api/agents/:id
```

### Update Agent

```http
PUT /api/agents/:id
```

### Delete Agent

```http
DELETE /api/agents/:id
```

---

# 📁 File Upload API

### Upload CSV/XLSX

```http
POST /api/file
```

Supported Formats

```bash
.csv
.xlsx
.xls
```

---

# 📋 Task APIs

### Get Distributed Tasks

```http
GET /api/tasks
```

---

# 🔄 Task Distribution Logic

The application distributes uploaded tasks among available agents using a Round-Robin Algorithm.

Example:

```bash
Agents:
A1
A2
A3

Tasks:
T1
T2
T3
T4
T5
T6
T7
```

Distribution:

```bash
A1 -> T1, T4, T7
A2 -> T2, T5
A3 -> T3, T6
```

This ensures fair and balanced task allocation.

---

# 🧪 Testing

The following functionalities have been tested:

* Authentication
* Authorization
* Agent CRUD Operations
* CSV Upload
* XLSX Upload
* File Parsing
* Task Distribution
* Task Retrieval
* Protected Routes
* Admin Access Control


---

# 🔒 Security Features

* JWT Authentication
* Password Hashing using bcrypt
* Protected APIs
* Role-Based Authorization
* Request Validation

---

# 🚀 Future Improvements

* Pagination
* Search & Filter Agents
* Task Status Tracking
* Email Notifications
* Dashboard Analytics
* Responsive Mobile UI

---

# 👨‍💻 Author

**Ajay**

