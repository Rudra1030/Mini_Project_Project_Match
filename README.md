# Project Marketplace Platform

## 📖 Project Overview

**Project Marketplace** is a modern, two-way platform designed to bridge the gap between **Idea Owners** (visionaries with project concepts) and **Developers** (skilled tech professionals).

- **Idea Owners** can post their project ideas, requirements, and budget to find the right talent.
- **Developers** can create profiles showcasing their skills and experience, browse interesting projects, and express interest.
- **Collaboration** is facilitated through a connection system and real-time chat, allowing both parties to discuss and kickstart their partnership.

---

## ⚙️ How It Works

The application operates as a full-stack web application with a clear separation of concerns between the Client (Frontend) and the Server (Backend).

### 1. The Architecture
```mermaid
graph TD
    Client[Frontend (React + Vite)]
    Server[Backend (Node.js + Express)]
    DB[(Database (SQLite + Prisma))]
    Socket[Socket.io (Real-time)]

    Client -- HTTP Requests --> Server
    Client -- Events --> Socket
    Socket -- Events --> Client
    Server -- Queries --> DB
    DB -- Data --> Server
    Socket -- Integration --> Server
```
- **Frontend (Client)**: Built with **React** and **Vite**, it provides the user interface. It communicates with the backend via HTTP requests (REST API) for data and **Socket.io** for real-time features like chat.
- **Backend (Server)**: Built with **Node.js** and **Express**, it handles business logic, authentication, and API requests.
- **Database**: **SQLite** is used as the database, managed by **Prisma ORM**. It stores all users, projects, profiles, and messages.

### 2. The Data Flow
```mermaid
sequenceDiagram
    participant U as User
    participant F as Frontend
    participant B as Backend
    participant D as Database

    U->>F: Clicks "Post Project"
    F->>B: POST /api/projects
    B->>B: Validate Data
    B->>D: prisma.project.create()
    D-->>B: New Project Data
    B-->>F: JSON Response (201 Created)
    F-->>U: Show Success Message
```
1.  **User Action**: A user interacts with the UI (e.g., clicks "Post Project").
2.  **API Call**: The Frontend sends an HTTP POST request to the Backend (e.g., `/api/projects`).
3.  **Routing**: The Backend's `server.js` receives the request and routes it to the appropriate route handler (e.g., `project.routes.js`).
4.  **Controller Logic**: The route calls a function in a controller (e.g., `project.controller.js`).
5.  **Database Interaction**: The controller uses **Prisma Client** to interact with the SQLite database (e.g., `prisma.project.create()`).
6.  **Response**: The database returns data, which the controller sends back to the Frontend as a JSON response.
7.  **UI Update**: The Frontend receives the data and updates the view.

### 3. Database Schema
```mermaid
erDiagram
    User ||--o{ Project : owns
    User ||--o{ DeveloperProfile : has
    User ||--o{ Interest : expresses
    User ||--o{ Connection : initiates
    User ||--o{ Message : sends
    
    Project ||--o{ Interest : receives
    
    DeveloperProfile {
        string bio
        string skills
        string experience
    }
    
    Project {
        string title
        string description
        string requiredSkills
        string status
    }
    
    User {
        string email
        string name
        string role
    }
```

---

## 📂 Folder Structure & Detailed Explanation

Here is a detailed breakdown of the project structure, explaining what each folder does and how it links to others.

### 🏗️ Root Directory `project-marketplace/`
The main container for the entire application.
- **`backend/`**: Contains all server-side code.
- **`frontend/`**: Contains all client-side code.
- **`README.md`**: This documentation file.

---

### 🔙 Backend (`/backend`)
The engine of the application.

#### `src/` (Source Code)
- **`server.js`**: **The Entry Point**. This file starts the Express server, connects to the database, sets up Socket.io for chat, and configures global middleware (like CORS and JSON parsing). It **links** to all route files to define the API structure.
    
- **`controllers/`**: **The Brains**. Contains the logic for each feature.
    - `auth.controller.js`: Handles registration and login.
    - `project.controller.js`: Logic for creating, fetching, and updating projects.
    - `developer.controller.js`: Manages developer profiles.
    - `connection.controller.js`: Handles connection requests between users.
    - `message.controller.js`: Manages chat messages.
    - *Link*: Controllers are imported by **Routes** to handle specific requests. They import **Prisma** to talk to the DB.

- **`routes/`**: **The Traffic Directors**. Defines the API endpoints (URLs).
    - `auth.routes.js`: Defines `/api/auth/...`
    - `project.routes.js`: Defines `/api/projects/...`
    - *Link*: Routes map a URL (like `/create`) to a specific function in a **Controller**. They are imported and used by `server.js`.

- **`middleware/`**: **The Gatekeepers**. Functions that run *before* the controller.
    - `auth.middleware.js`: Checks if a user is logged in (verifies JWT token) before allowing access to protected routes.
    - *Link*: Used in **Routes** to protect specific endpoints.

#### `prisma/` (Database)
- **`schema.prisma`**: **The Blueprint**. Defines the database structure (Models like User, Project, Message) and relationships.
- **`dev.db`**: The actual SQLite database file (do not edit directly).
- **`migrations/`**: History of changes made to the database schema.

---

### 🖥️ Frontend (`/frontend`)
The face of the application.

#### `src/` (Source Code)
- **`main.jsx`**: **The Entry Point**. Renders the React application into the HTML page. Wraps the app in Providers (like AuthProvider).
- **`App.jsx`**: **The Router**. Defines the navigation structure. It maps URL paths (like `/dashboard`) to **Page** components.

- **`pages/`**: **The Views**. Full-page components representing different screens.
    - `Home.jsx`: Landing page.
    - `DashboardPage.jsx`: Main user hub.
    - `ProjectDetailsPage.jsx`: View for a single project.
    - `Login.jsx` / `Register.jsx`: Auth pages.
    - *Link*: Pages are displayed by `App.jsx` based on the URL. They use **Components** to build the UI.

- **`components/`**: **The Building Blocks**. Reusable UI elements.
    - `Navbar.jsx`: Top navigation bar.
    - `ProjectCard.jsx`: Displays a project summary.
    - `ChatWindow.jsx`: The chat interface.
    - *Link*: Imported and used by **Pages**.

- **`context/`**: **Global State**.
    - `AuthContext.jsx`: Keeps track of the logged-in user and provides login/logout functions to the whole app.
    - `SocketContext.jsx` (if present): Manages the real-time socket connection.

- **`utils/`**: **Helpers**.
    - `api.js` (or similar): Configures Axios or fetch to make requests to the **Backend**.

---

## 🔗 Key Connections Summary

1.  **Frontend -> Backend**:
    -   The Frontend (`pages/DashboardPage.jsx`) makes a `fetch` call to `http://localhost:5000/api/projects`.
    -   The Backend (`server.js`) receives it and passes it to the Router (`routes/project.routes.js`).

2.  **Backend -> Database**:
    -   The Router calls the Controller (`controllers/project.controller.js`).
    -   The Controller calls Prisma (`prisma.project.findMany()`) to get data from `dev.db`.

3.  **Real-time Chat**:
    -   Frontend connects to Socket.io in `server.js`.
    -   When a user sends a message, it goes to the server via Socket.
    -   The server saves it to the DB (via `message.controller.js`) and instantly pushes it to the recipient's Frontend.

## 🚀 Getting Started

### 1. Installation
```bash
# 1. Clone the repo
git clone <repository-url>

# 2. Setup Backend
cd backend
npm install
npm run migrate  # Sets up the database

# 3. Setup Frontend
cd ../frontend
npm install
```

### 2. Running the App
You need two terminals open:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
# Server runs on http://localhost:5000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev
# App runs on http://localhost:5173
```

## 🛠️ Tech Stack

-   **Frontend**: React, Vite, Tailwind/CSS Modules (Glassmorphism design).
-   **Backend**: Node.js, Express.
-   **Database**: SQLite, Prisma ORM.
-   **Real-time**: Socket.io.
-   **Auth**: JWT (JSON Web Tokens).
