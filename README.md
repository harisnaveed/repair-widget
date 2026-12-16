# 🔧 RepairWidget — Open-Source Device Repair Booking Widget & Admin Dashboard

An open-source, full-stack **multi-step device repair booking widget**, **repair quote intake form**, and **repair shop admin dashboard** built for phone, laptop, tablet, smartwatch, and electronics repair businesses. Designed as a self-hosted, customizable open-source alternative to proprietary repair shop widgets.

<p align="left">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white" alt="Mongoose" />
  <img src="https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black" alt="EJS" />
  <img src="https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap 5" />
  <img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white" alt="TanStack Query" />
  <img src="https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white" alt="Axios" />
  <img src="https://img.shields.io/badge/Zod-3E67B1?style=for-the-badge&logo=zod&logoColor=white" alt="Zod" />
  <img src="https://img.shields.io/badge/Nodemailer-0F9D58?style=for-the-badge&logo=nodemailer&logoColor=white" alt="Nodemailer" />
</p>

---

## 🚀 Overview

**RepairWidget** consists of two interconnected applications:
1. **`widget-frontend`**: A responsive, 5-step customer repair quote & booking widget built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **TanStack Query**, **Axios**, **Zod**, and **Vite**.
2. **`admin-dashboard`**: A session-authenticated administrative portal and Express 5 REST API built with **Node.js**, **Express 5**, **EJS**, **Bootstrap 5 / DataTables**, **Nodemailer**, and **MongoDB / Mongoose**.

---

## 🛠️ Tech Stack & Packages

### Backend & Admin (`admin-dashboard`)
* **Runtime:** Node.js (ES Modules `"type": "module"`)
* **Web Framework:** Express 5 (`express` `^5.3.0`)
* **Database & ODM:** MongoDB via Mongoose (`mongoose` `^9.11.4`)
* **Authentication & Sessions:**
  * `express-session` (`^1.19.0`) — Stateful server-side session management with `HttpOnly`, `SameSite=lax` cookies
  * `connect-mongo` (`^6.0.0`) — Persists sessions in MongoDB (`sessions` collection)
  * `bcrypt` (`^6.0.0`) — Password hashing (cost factor `12`) and verification
* **Templating & UI:** EJS (`ejs` `^7.0.2`), Bootstrap 5.3, Bootstrap Icons, DataTables 2.1.8
* **Email Notifications:** `nodemailer` (`^10.6.7`) for lead/booking notifications
* **Utilities & Middleware:** `cors` (`^2.8.6`), `dotenv` (`^18.0.10`), `slugify` (`^1.6.9`), `nodemon` (`^3.1.14`)

### Frontend (`widget-frontend`)
* **Framework:** React 19 (`^19.3.1`) + TypeScript (`~6.0.3`)
* **Build Tool:** Vite (`^8.4.0`)
* **Styling:** Tailwind CSS v4 (`@tailwindcss/vite` `^4.3.5`) + modular component stylesheets
* **Data Fetching & Caching:** TanStack Query (`@tanstack/react-query` `^5.108.4` + `@tanstack/react-query-devtools`)
* **HTTP Clients:**
  * Axios (`axios` `^1.22.0` via [`widget-frontend/src/lib/axios.ts`](widget-frontend/src/lib/axios.ts)) for Models, Issues & Leads
  * Native Fetch API for Devices & Brands
* **Form Validation:** Zod (`zod` `^4.6.7` via [`widget-frontend/src/schemas/detail.schema.ts`](widget-frontend/src/schemas/detail.schema.ts))
* **Icons:** Custom inline SVG icon library ([`widget-frontend/src/icons.tsx`](widget-frontend/src/icons.tsx))

---

## 🔐 Authentication Architecture (`admin-dashboard`)

The admin dashboard uses **Stateful Session-Based Authentication** (OWASP-recommended for server-rendered Express + EJS apps):

1. **Password Storage:** Admin credentials are stored in MongoDB (`User` model) with `password: { select: false }` hashed via `bcrypt` (12 salt rounds). Public registration is disabled; admins are created via [`adminSeeder.js`](admin-dashboard/src/seeders/adminSeeder.js).
2. **Session Store:** `express-session` + `connect-mongo` stores active sessions in MongoDB (`repair_widget.sid` cookie, `httpOnly: true`, `sameSite: "lax"`, `secure: true` in production, 24-hour TTL).
3. **Session Fixation Protection:** On login (`POST /login`), `req.session.regenerate()` creates a fresh session ID before saving `userId`.
4. **Route Protection:** [`isAuthenticated`](admin-dashboard/src/middleware/authMiddleware.js) protects all dashboard routes (`/`, `/devices`, `/brands`, `/models`, `/issues`, `/leads`, `/settings`) and verifies the user exists, is `active`, and has `role === "admin"`.
5. **Logout Modal:** Both the sidebar and top-bar profile menu trigger a Bootstrap `#logoutModal` confirmation dialog that submits `POST /logout`, destroys the MongoDB session, and clears the `repair_widget.sid` cookie.
6. **Public Widget API:** `/api/devices`, `/api/brands`, `/api/models`, `/api/issues`, and `/api/leads` remain accessible to `widget-frontend` via CORS (`CLIENT_URL`).

---

## 📁 Project Structure

```text
repair-widget/
├── .gitignore
├── README.md
│
├── admin-dashboard/                 # Backend API & Admin Dashboard
│   ├── .env.example                 # Sample environment variables
│   ├── package.json
│   ├── public/
│   │   ├── css/style.css            # Custom Bootstrap 5 theme
│   │   └── js/dashboard.js
│   └── src/
│       ├── config/
│       │   ├── db.js                # Mongoose connection setup
│       │   └── mailer.js            # Nodemailer transporter config
│       ├── controllers/
│       │   ├── api/                 # Public JSON API controllers (Devices, Brands, Models, Issues)
│       │   ├── authController.js    # Login, session regeneration & logout
│       │   ├── DeviceController.js
│       │   ├── BrandController.js
│       │   ├── ModelController.js
│       │   ├── IssueController.js
│       │   ├── LeadController.js
│       │   ├── SettingController.js # Business & notification settings (GET/PUT)
│       │   └── emailController.js
│       ├── middleware/
│       │   └── authMiddleware.js    # isAuthenticated session & role guard
│       ├── models/
│       │   ├── User.js              # Admin/User schema (bcrypt password, role, status)
│       │   ├── Setting.js           # Singleton business settings schema
│       │   ├── Device.js            # Device category schema + slugify
│       │   ├── Brands.js            # Brand schema + slugify
│       │   ├── DeviceBrand.js       # Many-to-Many Device ↔ Brand pivot
│       │   ├── Model.js             # Device model schema
│       │   ├── Issues.js            # Repair issue schema
│       │   └── Lead.js              # Customer repair lead schema
│       ├── routes/
│       │   ├── api/                 # Public JSON API routes
│       │   ├── authRoutes.js        # GET /login, POST /login, POST /logout
│       │   ├── pageRoutes.js        # Protected dashboard & CRUD routes
│       │   ├── deviceRoutes.js
│       │   ├── brandRoutes.js
│       │   ├── modelRoutes.js
│       │   ├── issueRoutes.js
│       │   ├── leadRoutes.js
│       │   └── settingRoutes.js     # GET /settings, PUT /settings
│       ├── services/                # Business & DB query layer
│       ├── seeders/                 # Idempotent database seeders
│       │   ├── adminSeeder.js
│       │   ├── settingSeeder.js
│       │   ├── deviceSeeder.js
│       │   ├── brandSeeder.js
│       │   ├── deviceBrandSeeder.js
│       │   ├── modelSeeder.js
│       │   └── issueSeeder.js
│       ├── views/                   # EJS Templates
│       │   ├── auth/login.ejs       # Admin login page
│       │   ├── settings/index.ejs   # Business settings form (PUT /settings)
│       │   ├── devices/all-devices.ejs
│       │   ├── brands/all-brands.ejs
│       │   ├── models/all-models.ejs
│       │   ├── issues/all-issues.ejs
│       │   ├── partials/            # header.ejs, navbar.ejs, sidebar.ejs, footer.ejs (#logoutModal)
│       │   └── dashboard.ejs
│       ├── app.js                   # Express app, CORS, session store, EJS & routes
│       └── server.js                # Server entry point
│
└── widget-frontend/                 # Customer-Facing Repair Widget
    ├── package.json
    ├── README.md
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── components/              # Card, Header, ProgressStepBar, SearchBar, SidebarCart
        ├── hooks/                   # useBrands, useModels, useIssues (TanStack Query)
        ├── lib/                     # axios.ts, queryClient.ts
        ├── schemas/                 # detail.schema.ts (Zod)
        ├── services/                # api.ts, model.service.ts, issue.service.ts, lead.service.ts
        ├── screens/                 # Devices, Brands, Models, Issues, Detail
        ├── icons.tsx
        ├── types.ts
        ├── App.tsx
        └── main.tsx
```

---

## ⚡ Getting Started (Clone & Run)

### Prerequisites
* [Git](https://git-scm.com/)
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [MongoDB](https://www.mongodb.com/) (running locally or MongoDB Atlas URI)

---

### 1. Clone the Repository
```bash
git clone https://github.com/harisnaveed/repair-widget.git
cd repair-widget
```

---

### 2. Setting Up `admin-dashboard` (Backend & Admin Panel)

1. Navigate to `admin-dashboard` and install dependencies:
   ```bash
   cd admin-dashboard
   npm install
   ```

2. Create your `.env` file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your configuration:
   ```env
   PORT=3000
   MODE=development
   CLIENT_URL=http://localhost:5173
   MONGODB_URI=mongodb://127.0.0.1:27017/repair_widget
   SESSION_SECRET=your-long-random-session-secret

   ADMIN_EMAIL="admin@repairwidget.com"
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-email-app-password
   ```

3. Seed the database and create the default admin account:
   ```bash
   npm run seed:all
   npm run seed:admin
   ```
   *Default seeded admin credentials:*
   * **Email:** `admin@repairwidget.com`
   * **Password:** `Admin@123`

4. Start the backend/admin server:
   ```bash
   npm run dev
   ```
   Admin dashboard runs at **http://localhost:3000** (redirects to `/login` when unauthenticated).

---

### 3. Setting Up `widget-frontend` (Customer Repair Widget)

1. Open a new terminal, navigate to `widget-frontend`, and install dependencies:
   ```bash
   cd widget-frontend
   npm install
   ```

2. Create `widget-frontend/.env` and set the backend API URL:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Widget frontend runs at **http://localhost:5173**.

---

## 🎯 Key Features

### Admin Dashboard (`admin-dashboard`)
* **Session Authentication:** Protected admin panel with `/login`, `/logout` confirmation modal, MongoDB-backed sessions, and role/status checks.
* **Catalog Management:** Manage Devices, Brands, Device-Brand associations, Models, and Issues via DataTables UIs.
* **Business Settings (`/settings`):** Manage `business_name`, `email`, `phone`, `address`, `map_link`, and `admin_notification_email` via `GET /settings` and `PUT /settings`.
* **Leads & Email Notifications:** Stores customer repair inquiries in MongoDB and sends email notifications via Nodemailer.

### Customer Repair Widget (`widget-frontend`)
* **5-Step Guided Wizard:** `Devices` → `Brands` → `Models` → `Issues` (multi-select) → `Details`.
* **Live API Integration:** Loads Devices, Brands, Models, and Issues from `admin-dashboard` and submits Leads to `POST /api/leads`.
* **Live Search & Cascading Cart:** Real-time filtering on selection screens and sticky `SidebarCart` that resets downstream choices when an earlier step is changed.
* **Zod Form Validation:** Validates customer contact details before submission.

---

## 📜 Available NPM Scripts

### In `admin-dashboard/`:
| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts server with `nodemon` live-reload |
| `npm start` | Starts server with `node` |
| `npm run seed:devices` | Seeds device categories |
| `npm run seed:brands` | Seeds tech brands |
| `npm run seed:device-brands` | Seeds Device ↔ Brand pivot links |
| `npm run seed:models` | Seeds device models |
| `npm run seed:issues` | Seeds repair issues |
| `npm run seed:settings` | Seeds default business settings |
| `npm run seed:admin` | Seeds default admin user (`admin@repairwidget.com` / `Admin@123`) |
| `npm run seed:all` / `npm run seed` | Runs catalog & settings seeders in sequence |

### In `widget-frontend/`:
| Command | Description |
| :--- | :--- |
| `npm run dev` | Launches Vite local development server |
| `npm run build` | Compiles TypeScript (`tsc -b`) and builds production bundle (`vite build`) |
| `npm run lint` | Runs ESLint across the frontend codebase |
| `npm run preview` | Previews the production build locally |

---

## 🏷️ Use Cases & Topics
Ideal for **cell phone repair shops**, **computer & laptop repair stores**, **electronics service centers**, and **multi-step repair quote intake** workflows (open-source RepairDesk / RepairShopr widget alternative built with React, TypeScript, Node.js, Express, and MongoDB).

---

## 📄 License
This project is licensed under the **ISC License**.
