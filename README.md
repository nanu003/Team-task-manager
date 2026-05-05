# TaskFlow Pro (Team Task Manager)

A full-stack project management application built with **Next.js (App Router)**, **Prisma**, and **SQLite**. TaskFlow Pro enables teams to create projects, assign tasks, and track their progress efficiently using a modern, glassmorphism-inspired UI.

## 🚀 Features

- **Authentication & Security:** Custom JWT-based authentication using `jose` and `bcrypt` for secure user login and registration.
- **Role-Based Access Control (RBAC):**
  - **Admin:** Full privileges to create projects, assign tasks, modify task details, and manage teams.
  - **Member:** Can view assigned projects and update the status of their assigned tasks.
- **Interactive Dashboard:** High-level metrics tracking total tasks, completed, in-progress, and overdue items.
- **Kanban-Style Task Board:** Easily visualize and move tasks across "To Do", "In Progress", and "Done" columns.
- **Premium Design System:** A completely custom vanilla CSS design system featuring glassmorphism, smooth micro-animations, and a sleek dark theme.

## 🛠️ Technology Stack

- **Frontend:** Next.js 15 (React), Custom CSS
- **Backend:** Next.js API Routes (Serverless)
- **Database:** SQLite (Local development)
- **ORM:** Prisma
- **Authentication:** Custom JWT (jose), bcrypt for password hashing

## 📦 Getting Started

Follow these steps to run the application locally.

### 1. Clone the repository
```bash
git clone <your-github-repo-url>
cd team-task-manager
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup the Database
The project uses SQLite, so there is no need to set up an external database server. Just initialize the Prisma database:
```bash
npx prisma db push
```

### 4. Generate Prisma Client
```bash
npx prisma generate
```

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## 📝 Usage Guide

1. **Sign Up:** Create a new account. You can select either `Admin` or `Member` role during registration for testing purposes.
2. **Dashboard:** After logging in, you will be greeted by the dashboard metrics.
3. **Projects:** 
   - If you are an Admin, click "+ New Project" to create a workspace.
   - Click into a project to open the Task Board.
4. **Tasks:**
   - Admins can add tasks and assign them to any registered user.
   - Once assigned, members will automatically see the project in their dashboard and can update the task status to "In Progress" or "Done".

## 📂 Folder Structure

```text
team-task-manager/
├── prisma/                 # Prisma schema and SQLite database
├── src/
│   ├── app/                # Next.js App Router (Pages & API Routes)
│   │   ├── api/            # RESTful API endpoints
│   │   ├── dashboard/      # Protected dashboard routes
│   │   ├── login/          # Login page
│   │   ├── register/       # Registration page
│   │   ├── globals.css     # Premium UI styling and variables
│   │   └── page.tsx        # Landing Page
│   └── lib/                # Utilities (Prisma client, JWT auth)
├── middleware.ts           # Route protection and auth middleware
└── package.json
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! 
Feel free to check the issues page.
