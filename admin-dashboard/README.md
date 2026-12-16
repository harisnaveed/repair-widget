# RepairWidget Admin Dashboard & Backend API (`admin-dashboard`)

Open-source **repair shop management backend**, **REST API**, and **session-authenticated admin dashboard** for electronics, smartphone, and computer repair businesses—built with **Node.js (ES Modules)**, **Express 5**, **EJS**, **Bootstrap 5**, **DataTables**, and **MongoDB / Mongoose**.

---

## 🛠️ Tech Stack & Packages

* **Runtime:** Node.js (`"type": "module"`)
* **Web Framework:** `express` (`^5.3.0`)
* **Database & ODM:** `mongoose` (`^9.11.4`)
* **Templating & UI:** `ejs` (`^7.0.2`), Bootstrap 5.3, Bootstrap Icons 1.11.3, DataTables 2.1.8
* **Authentication & Sessions:**
  * `express-session` (`^1.19.0`) — Stateful session cookies (`repair_widget.sid`)
  * `connect-mongo` (`^6.0.0`) — Stores sessions in MongoDB (`sessions` collection)
  * `bcrypt` (`^6.0.0`) — Password hashing (12 rounds) and verification
* **Email Notifications:** `nodemailer` (`^10.6.7`)
* **CORS & Env:** `cors` (`^2.8.6`), `dotenv` (`^18.0.10`), `slugify` (`^1.6.9`)
* **Dev Tooling:** `nodemon` (`^3.1.14`)

---

## 🔐 Authentication & Session Security

`admin-dashboard` uses **Stateful Session-Based Authentication** (OWASP-recommended for server-rendered Express + EJS apps):

* **User Model (`src/models/User.js`):** Stores `name`, `email` (unique, lowercase), `password` (`select: false`), `role` (`"admin"` | `"customer"`), and `status` (`"active"` | `"inactive"`).
* **No Public Registration:** Admin accounts are created via `src/seeders/adminSeeder.js` to prevent unauthorized sign-ups.
* **Session Configuration (`src/app.js`):**
  * Persisted in MongoDB via `MongoStore.create({ mongoUrl: process.env.MONGODB_URI })` with a 24-hour TTL.
  * Cookie flags: `httpOnly: true`, `sameSite: "lax"`, `secure: process.env.NODE_ENV === "production"`.
  * Calls `req.session.regenerate()` on login to prevent session fixation.
* **Route Guard (`src/middleware/authMiddleware.js`):**
  * `isAuthenticated` verifies `req.session.userId`, fetches the user, checks `user.status === "active"` and `user.role === "admin"`, and attaches `req.user` / `res.locals.user`.
  * Unauthenticated requests are redirected to `/login`.
* **Login & Logout UI:**
  * `src/views/auth/login.ejs` — Standalone sign-in page matching the dashboard theme.
  * `#logoutModal` in `src/views/partials/footer.ejs` — Confirmation modal triggered from both the sidebar (`sidebar.ejs`) and top navbar (`navbar.ejs`), submitting `POST /logout` to destroy the session and clear the cookie.

---

## 📁 Project Structure

```text
admin-dashboard/
├── .env.example
├── package.json
├── public/
│   ├── css/style.css                # Custom Bootstrap 5 theme & CSS variables
│   └── js/dashboard.js              # Sidebar toggle & dashboard UI scripts
└── src/
    ├── config/
    │   ├── db.js                    # MongoDB connection (MONGODB_URI)
    │   └── mailer.js                # Nodemailer transporter configuration
    ├── controllers/
    │   ├── api/                     # Public JSON API controllers (Devices, Brands, Models, Issues)
    │   ├── authController.js        # getLogin, loginUser, logoutUser
    │   ├── DeviceController.js
    │   ├── BrandController.js
    │   ├── ModelController.js
    │   ├── IssueController.js
    │   ├── LeadController.js
    │   ├── SettingController.js     # getSettings (HTML/JSON), updateSettings (PUT)
    │   └── emailController.js       # Lead notification email sender
    ├── middleware/
    │   └── authMiddleware.js        # isAuthenticated guard
    ├── models/
    │   ├── User.js
    │   ├── Setting.js               # Singleton business settings
    │   ├── Device.js
    │   ├── Brands.js
    │   ├── DeviceBrand.js           # Many-to-Many Device ↔ Brand pivot
    │   ├── Model.js
    │   ├── Issues.js
    │   └── Lead.js
    ├── routes/
    │   ├── api/                     # Public JSON API routes (/api/devices, /brands, /models, /issues)
    │   ├── authRoutes.js            # GET /login, POST /login, POST /logout
    │   ├── pageRoutes.js            # Mounts authRoutes + isAuthenticated + dashboard routes
    │   ├── deviceRoutes.js
    │   ├── brandRoutes.js
    │   ├── modelRoutes.js
    │   ├── issueRoutes.js
    │   ├── leadRoutes.js
    │   └── settingRoutes.js         # GET /settings, PUT /settings
    ├── services/                    # Data access & business logic layer
    ├── seeders/                     # Idempotent seeders for catalog, settings & admin
    ├── views/
    │   ├── auth/login.ejs
    │   ├── settings/index.ejs
    │   ├── devices/all-devices.ejs
    │   ├── brands/all-brands.ejs
    │   ├── models/all-models.ejs
    │   ├── issues/all-issues.ejs
    │   ├── partials/                # header.ejs, sidebar.ejs, navbar.ejs, footer.ejs
    │   └── dashboard.ejs
    ├── app.js
    └── server.js
```

---

## ⚙️ Environment Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your values:
   ```bash
   cp .env.example .env
   ```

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

3. Seed the database & default admin user:
   ```bash
   npm run seed:all
   npm run seed:admin
   ```
   Default admin credentials:
   * **Email:** `admin@repairwidget.com`
   * **Password:** `Admin@123`

4. Start the server:
   ```bash
   npm run dev
   ```
   Runs at **http://localhost:3000**.

---

## 🌐 Routes Overview

### Protected Admin Routes (require `isAuthenticated`)
* `GET /` — Dashboard overview
* `GET /devices`, `POST /devices/add` — Devices management
* `GET /brands` — Brands management
* `GET /models` — Models management
* `GET /issues` — Issues management
* `GET /leads` — Customer repair leads
* `GET /settings` — Business settings page (`src/views/settings/index.ejs`)
* `PUT /settings` — Update singleton settings (`business_name`, `email`, `phone`, `address`, `map_link`, `admin_notification_email`)

### Public Auth Routes
* `GET /login` — Admin login page
* `POST /login` — Authenticate admin & create MongoDB session
* `POST /logout` — Destroy session & clear cookie

### Public Widget API Routes (CORS-enabled for `CLIENT_URL`)
* `/api/devices`
* `/api/brands`
* `/api/models`
* `/api/issues`
* `/api/leads`

---

## 📜 NPM Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start development server with `nodemon` |
| `npm start` | Start production server with `node` |
| `npm run seed:devices` | Seed device categories |
| `npm run seed:brands` | Seed brands |
| `npm run seed:device-brands` | Seed Device ↔ Brand associations |
| `npm run seed:models` | Seed device models |
| `npm run seed:issues` | Seed repair issues |
| `npm run seed:settings` | Seed default business settings |
| `npm run seed:admin` | Seed default admin user |
| `npm run seed:all` / `npm run seed` | Run catalog & settings seeders |

---

## 🏷️ Topics & Use Cases
Built for **repair shop management**, **device repair ticket & lead tracking**, **repair quote catalog administration**, and **Node.js Express MongoDB session authentication**.
