# Project Management Tool

A full-stack project management application built with NestJS, MongoDB, React, and TypeScript. This application allows users to manage projects and tasks with a clean, responsive interface.




## ✨ Features

### Authentication
- ✅ User registration with email and password
- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Protected routes with JWT guards
- ✅ Automatic token refresh handling

### Project Management
- ✅ Create, read, update, and delete projects
- ✅ Project status management (Active/Completed)
- ✅ View list of all user projects
- ✅ Search projects by title or description
- ✅ Pagination support for project lists
- ✅ User-specific project isolation

### Task Management
- ✅ Create, read, update, and delete tasks
- ✅ Task status tracking (To Do/In Progress/Done)
- ✅ Task assignment to projects
- ✅ Due date management
- ✅ Filter tasks by status
- ✅ View tasks grouped by project

### User Interface
- ✅ Responsive design with Tailwind CSS
- ✅ Clean and intuitive dashboard
- ✅ Modal forms for create/edit operations
- ✅ Real-time form validation
- ✅ Error handling and user feedback
- ✅ Mobile-friendly layout

### Code Quality
- ✅ TypeScript throughout the application
- ✅ Form validation with React Hook Form and Yup
- ✅ DTOs with class-validator in backend
- ✅ Centralized API service
- ✅ Context API for state management
- ✅ Clean code architecture

## 🛠 Tech Stack

### Backend
- **Framework:** NestJS 10.x
- **Runtime:** Node.js 16+
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (jsonwebtoken, @nestjs/jwt, passport-jwt)
- **Validation:** class-validator, class-transformer
- **Security:** bcryptjs for password hashing
- **Language:** TypeScript 5.x

### Frontend
- **Framework:** React 18.x
- **Language:** TypeScript 5.x
- **Routing:** React Router DOM 6.x
- **HTTP Client:** Axios
- **Form Management:** React Hook Form
- **Validation:** Yup with @hookform/resolvers
- **Styling:** Tailwind CSS 3.x
- **State Management:** Context API

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (v8 or higher) or **yarn** (v1.22 or higher)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
  - You can use MongoDB locally or a cloud instance (MongoDB Atlas)
- **Git** - [Download](https://git-scm.com/)

### Verify Installation

node --version
npm --version
mongod --version

text




text

### Backend Setup

#### . Navigate to backend directory

cd backend

text

#### . Install dependencies

npm install

text

#### . Create environment file

Create a `.env` file in the `backend` directory:



text

#### . Configure environment variables

Edit the `.env` file with your configuration:

MongoDB Connection
MONGODB_URI=mongodb://0.0.0.0/project-management

JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

Server Port
PORT=3001

text




#### . Run the backend server

npm run start:dev


text

The backend server will start on `http://localhost:3001`

### Frontend Setup

#### 1. Navigate to frontend directory

cd ../frontend

text

#### 2. Install dependencies

npm install

text

#### 3. Configure API endpoint (Optional)

If your backend is running on a different URL, update `src/services/api.ts`:

const API_BASE_URL = '//https://crl17rz0-3001.inc1.devtunnels.ms/'; // Change if needed

text

#### 4. Run the frontend application

npm start

text

The frontend will start on `http://localhost:3000` and automatically open in your browser.

## 🎯 Running the Application

### Quick Start

**Terminal 1 - Backend:**
cd backend
npm run start:dev

text

**Terminal 2 - Frontend:**
cd frontend
npm start

text

**Terminal 3 - MongoDB (if not running as service):**
mongod

text

### Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001
- **MongoDB:** mongodb://127.0.0.1:27017

## 🌱 Database Seeding

The application includes a seeder script to populate the database with dummy data for testing.

### What the Seeder Creates

- **1 User**
  - Email: `test@example.com`
  - Password: `Test@123`

- **2 Projects**
  - E-commerce Platform (Active)
  - Mobile App Development (Active)

- **6 Tasks** (3 per project)
  - Tasks with different statuses (To Do, In Progress, Done)
  - Tasks with realistic due dates

### Running the Seeder

cd backend
npm run seed

text

### Expected Output

🌱 Starting database seeding...
Clearing existing data...
✓ Database cleared
Creating test user...
✓ User created with ID: 671fa0a8a8bd8c001de8fac1
✓ Email: test@example.com
✓ Project 1 created with ID: ...
✓ Project 2 created with ID: ...
✓ Created 6 tasks

📊 Database Summary:
Users: 1
Projects: 2
Tasks: 6

✅ Database seeding completed successfully!

📝 Test Credentials:
Email: test@example.com
Password: Test@123

🔑 User ID: 671fa0a8a8bd8c001de8fac1

text

### Login with Seeded Account

1. Navigate to http://localhost:3000
2. Click "Login"
3. Enter credentials:
   - Email: `test@example.com`
   - Password: `Test@123`
4. You'll see the pre-populated projects and tasks

### Resetting the Database

To clear all data and reseed:

cd backend
npm run seed

text

The seeder automatically clears existing data before creating new entries.

## 📚 API Documentation

### Base URL

http://localhost:3001

text

### Authentication Endpoints

#### Register User
POST /auth/register
Content-Type: application/json

{
"email": "user@example.com",
"password": "Password123"
}

Response:
{
"access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
"user": {
"id": "671fa0a8a8bd8c001de8fac1",
"email": "user@example.com"
}
}

text

#### Login
POST /auth/login
Content-Type: application/json

{
"email": "user@example.com",
"password": "Password123"
}

Response:
{
"access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
"user": {
"id": "671fa0a8a8bd8c001de8fac1",
"email": "user@example.com"
}
}

text

### Project Endpoints (Protected)

All project endpoints require authentication. Include the JWT token in the Authorization header:

Authorization: Bearer <your_jwt_token>

text

#### Get All Projects
GET /projects?page=1&limit=10&search=ecommerce

Response:
{
"projects": [...],
"total": 2,
"page": 1,
"totalPages": 1
}

text

#### Get Single Project
GET /projects/:id

Response:
{
"_id": "671fa0a8a8bd8c001de8fac2",
"title": "E-commerce Platform",
"description": "Build a modern e-commerce platform",
"status": "active",
"userId": "671fa0a8a8bd8c001de8fac1",
"createdAt": "2025-10-28T10:00:00.000Z",
"updatedAt": "2025-10-28T10:00:00.000Z"
}

text

#### Create Project
POST /projects
Content-Type: application/json

{
"title": "New Project",
"description": "Project description",
"status": "active"
}

text

#### Update Project
PATCH /projects/:id
Content-Type: application/json

{
"title": "Updated Title",
"status": "completed"
}

text

#### Delete Project
DELETE /projects/:id

Response: 200 OK (no body)

text

### Task Endpoints (Protected)

#### Get Tasks by Project
GET /tasks/project/:projectId?status=todo

Response:
[
{
"_id": "671fa0a8a8bd8c001de8fac3",
"title": "Setup Project Structure",
"description": "Initialize the project",
"status": "done",
"dueDate": "2025-11-05T00:00:00.000Z",
"projectId": "671fa0a8a8bd8c001de8fac2",
"userId": "671fa0a8a8bd8c001de8fac1",
"createdAt": "2025-10-28T10:00:00.000Z",
"updatedAt": "2025-10-28T10:00:00.000Z"
}
]

text

#### Get Single Task
GET /tasks/:id

text

#### Create Task
POST /tasks
Content-Type: application/json

{
"title": "New Task",
"description": "Task description",
"status": "todo",
"dueDate": "2025-11-30",
"projectId": "671fa0a8a8bd8c001de8fac2"
}

text

#### Update Task
PATCH /tasks/:id
Content-Type: application/json

{
"status": "done"
}

text

#### Delete Task
DELETE /tasks/:id

Response: 200 OK (no body)

text



## 📁 Project Structure

project-management-tool/
│
├── backend/ # NestJS Backend
│ ├── src/
│ │ ├── auth/ # Authentication module
│ │ │ ├── dto/ # Data Transfer Objects
│ │ │ │ ├── register.dto.ts
│ │ │ │ └── login.dto.ts
│ │ │ ├── guards/ # Auth guards
│ │ │ │ └── jwt-auth.guard.ts
│ │ │ ├── strategies/ # Passport strategies
│ │ │ │ └── jwt.strategy.ts
│ │ │ ├── auth.controller.ts
│ │ │ ├── auth.service.ts
│ │ │ └── auth.module.ts
│ │ │
│ │ ├── users/ # Users module
│ │ │ ├── user.schema.ts
│ │ │ ├── users.service.ts
│ │ │ └── users.module.ts
│ │ │
│ │ ├── projects/ # Projects module
│ │ │ ├── dto/
│ │ │ │ ├── create-project.dto.ts
│ │ │ │ └── update-project.dto.ts
│ │ │ ├── project.schema.ts
│ │ │ ├── projects.controller.ts
│ │ │ ├── projects.service.ts
│ │ │ └── projects.module.ts
│ │ │
│ │ ├── tasks/ # Tasks module
│ │ │ ├── dto/
│ │ │ │ ├── create-task.dto.ts
│ │ │ │ └── update-task.dto.ts
│ │ │ ├── task.schema.ts
│ │ │ ├── tasks.controller.ts
│ │ │ ├── tasks.service.ts
│ │ │ └── tasks.module.ts
│ │ │
│ │ ├── seeders/ # Database seeders
│ │ │ └── seed.ts
│ │ │
│ │ ├── app.module.ts # Root module
│ │ └── main.ts # Application entry point
│ │
│ ├── .env # Environment variables
│ ├── .env.example # Environment template
│ ├── package.json
│ ├── tsconfig.json
│ └── nest-cli.json
│
├── frontend/ # React Frontend
│ ├── public/
│ │ ├── index.html
│ │ └── favicon.ico
│ │
│ ├── src/
│ │ ├── components/ # Reusable components
│ │ │ ├── Layout.tsx
│ │ │ ├── Navbar.tsx
│ │ │ ├── ProjectCard.tsx
│ │ │ ├── TaskCard.tsx
│ │ │ ├── ProjectForm.tsx
│ │ │ └── TaskForm.tsx
│ │ │
│ │ ├── pages/ # Page components
│ │ │ ├── Login.tsx
│ │ │ ├── Register.tsx
│ │ │ ├── Dashboard.tsx
│ │ │ └── ProjectDetail.tsx
│ │ │
│ │ ├── services/ # API services
│ │ │ └── api.ts
│ │ │
│ │ ├── context/ # Context providers
│ │ │ └── AuthContext.tsx
│ │ │
│ │ ├── types/ # TypeScript types
│ │ │ └── index.ts
│ │ │
│ │ ├── App.tsx # Root component
│ │ ├── index.tsx # Application entry point
│ │ └── index.css # Global styles
│ │
│ ├── package.json
│ ├── tsconfig.json
│ ├── tailwind.config.js
│ └── postcss.config.js
│
└── README.md # This file

text

## 🔐 Environment Variables

### Backend (.env)

MongoDB Connection
MONGODB_URI=mongodb://127.0.0.1:27017/project-management

JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

Server Configuration
PORT=3001








text

##  Known Limitations

### Current Limitations

1. **No Role-Based Access Control**
   - All users have the same permissions
   - No admin/user distinction
   - No team collaboration features

2. **Authentication**
   - No email verification
   - No password reset functionality
   - No OAuth integration (Google, GitHub, etc.)
   - No remember me / stay logged in option

3. **Project Management**
   - No project sharing or collaboration
   - No project templates
   - No project archiving
   - No project categories or tags

4. **Task Management**
   - No task assignment to specific users
   - No task priority levels
   - No task comments or discussions
   - No file attachments
   - No task dependencies
   - No recurring tasks

5. **User Interface**
   - No dark mode
   - No customizable themes
   - No drag-and-drop for tasks
   - No Kanban board view
   - No calendar view

6. **Notifications**
   - No email notifications
   - No in-app notifications
   - No task reminders

7. **Testing**
   - No unit tests implemented
   - No integration tests
   - No E2E tests

8. **Performance**
   - No caching strategy
   - No database indexing optimization
   - No infinite scroll (using pagination only)

9. **Data Export**
   - No export to PDF/Excel
   - No data backup feature

10. **Mobile Support**
    - Responsive design only
    - No native mobile app
    - No PWA features

### Security Considerations

- JWT tokens are stored in localStorage (consider httpOnly cookies for production)
- No rate limiting on API endpoints
- No CSRF protection
- No input sanitization for XSS prevention
- No file upload validation


