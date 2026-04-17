# 🚀 Mini Project Management System

A full-stack **Project Management System** built using **React (Frontend)** and **Node.js + Express + MongoDB (Backend)**.

This application allows users to manage projects and tasks efficiently with features like task tracking, status updates, and due date sorting.

---

## 📌 Features

### 🔹 Project Management

* Create new projects
* View all projects
* Delete projects
* Pagination (5 projects per page)

### 🔹 Task Management

* Add tasks to a project
* Assign due dates to tasks
* View tasks for selected project
* Delete tasks
* Update task status (Todo / In Progress / Done)
* Sort tasks by due date

### 🔹 UI Features

* Split screen layout (Projects | Tasks)
* Responsive design
* Clean and user-friendly interface

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* CSS (Pure CSS, no framework)

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)

---

## 📂 Project Structure

```
project-management/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── server.js
│   ├── package.json
│
├── README.md
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone Repository

```
git clone https://github.com/your-username/project-management.git
cd project-management
```

---

### 🔹 2. Backend Setup

```
cd backend
npm install
```

Create `.env` file:

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Run backend:

```
npm run dev
```

---

### 🔹 3. Frontend Setup

```
cd frontend
npm install
npm run dev
```

---

## 🔗 API Endpoints

### 📁 Projects

* `POST /projects` → Create project
* `GET /projects?page=1` → Get projects (pagination)
* `GET /projects/:id` → Get single project
* `DELETE /projects/:id` → Delete project

### 📋 Tasks

* `POST /projects/:project_id/tasks` → Create task
* `GET /projects/:project_id/tasks?sort=due_date` → Get tasks
* `PUT /tasks/:id` → Update task
* `DELETE /tasks/:id` → Delete task

---


---

---

## 👨‍💻 Author

**Shivlal Gupta**

---

This project is for educational and assignment purposes.
