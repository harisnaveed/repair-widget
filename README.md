# 🔧 RepairWidget

A modern, full-stack multi-step repair booking widget and administrative dashboard for electronics and device repair businesses.

---

## 🚀 Overview

**RepairWidget** consists of two interconnected applications:
1. **`widget-frontend`**: A responsive, 5-step customer repair quote & booking widget built with **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Vite**.
2. **`admin-dashboard`**: An administrative portal and Express backend built with **Node.js**, **Express 5**, **EJS**, **Bootstrap 5 / DataTables**, and **MongoDB / Mongoose**.

---

## 🛠️ Tech Stack

### Frontend (`widget-frontend`)
* **Framework:** React 19 (`^19.3.1`) + TypeScript (`~6.0.3`)
* **Build Tool:** Vite (`^8.4.0`)
* **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + modular component stylesheets
* **Data Fetching & Caching:** TanStack Query (`@tanstack/react-query` `^5.108.4` + `@tanstack/react-query-devtools`)
* **HTTP Clients:** Axios (`axios` `^1.22.0` via [`src/lib/axios.ts`](widget-frontend/src/lib/axios.ts) for Models & Issues) and native Fetch API (Devices & Brands)
* **Form Validation:** Zod (`zod` `^4.6.7` via [`src/schemas/detail.schema.ts`](widget-frontend/src/schemas/detail.schema.ts))
* **Hooks & Services:** Custom hooks (`useModels`, `useIssues`) paired with API service modules (`model.service.ts`, `issue.service.ts`)
* **Icons:** Custom inline SVG icon library ([`src/icons.tsx`](widget-frontend/src/icons.tsx)) with category icon mapping (`DeviceCategoryIcon`)
* **Architecture:** Screen-based 5-step wizard (`Devices`, `Brands`, `Models`, `Issues`, `Detail`) paired with shared UI components (`Header`, `ProgressStepBar`, `Card`, `SearchBar`, `SidebarCart`)

### Backend & Admin (`admin-dashboard`)
* **Runtime:** Node.js (ES Modules `"type": "module"`)
* **Web Framework:** Express 5 (`^5.3.0`)
* **Database:** MongoDB via Mongoose (`^9.11.4`)
* **Templating:** EJS (`^7.0.2`)
* **UI Theme:** Bootstrap 5 + DataTables 2.1.8 (with Responsive extension)
* **Data Management:** Idempotent seeders for Devices, Brands, and Many-to-Many Device-Brand associations

---

## 📁 Project Structure

```text
repair-widget/
├── .gitignore
├── README.md
│
├── admin-dashboard/                 # Backend & Admin Dashboard
│   ├── .env.example                 # Sample environment variables
│   ├── package.json
│   ├── public/
│   │   ├── css/style.css
│   │   └── js/dashboard.js
│   └── src/
│       ├── config/
│       │   └── db.js                # Mongoose connection setup
│       ├── controllers/
│       │   ├── api/                 # JSON API controllers (Devices.js, Brands.js, etc.)
│       │   └── DeviceController.js  # Admin panel device controller
│       ├── models/
│       │   ├── Device.js            # Device Mongoose schema + slugify hook
│       │   ├── Brands.js            # Brand Mongoose schema + slugify hook
│       │   ├── DeviceBrand.js       # Pivot collection (Many-to-Many Device ↔ Brand)
│       │   ├── Model.js             # Model Mongoose schema (refs Device & Brand)
│       │   └── Issues.js            # Issue Mongoose schema (refs Device)
│       ├── routes/
│       │   ├── api/                 # Public JSON API routes (devices.js, brands.js, etc.)
│       │   ├── pageRoutes.js        # Dashboard page & /devices mounting routes
│       │   └── deviceRoutes.js      # GET /devices & POST /devices/add routes
│       ├── services/                # Database query services (deviceService.js, brandService.js, etc.)
│       ├── seeders/
│       │   ├── deviceSeeder.js      # Seeds 8 initial device categories
│       │   ├── brandSeeder.js       # Seeds 12 tech brands
│       │   ├── deviceBrandSeeder.js # Seeds 36 Device ↔ Brand associations
│       │   ├── modelSeeder.js       # Seeds device models
│       │   └── issueSeeder.js       # Seeds device-specific repair issues
│       ├── views/                   # EJS UI Templates
│       │   ├── devices/
│       │   │   └── all-devices.ejs  # Devices DataTable with Add Device modal
│       │   ├── partials/            # header.ejs, navbar.ejs, sidebar.ejs, footer.ejs
│       │   ├── dashboard.ejs        # Main dashboard overview
│       │   ├── tables.ejs
│       │   ├── products.ejs
│       │   ├── modals.ejs
│       │   └── forms.ejs
│       ├── app.js                   # Express app, CORS, EJS, static & middleware setup
│       └── server.js                # Server entry point
│
└── widget-frontend/                 # Customer-Facing Repair Widget
    ├── package.json
    ├── README.md
    ├── vite.config.ts
    ├── index.html
    └── src/
        ├── components/
        │   ├── Card.tsx             # Accessible selectable card (keyboard & aria-pressed)
        │   ├── Card.css
        │   ├── Header.tsx           # Sticky header with logo, ProgressStepBar & Help popover
        │   ├── ProgressStepBar.tsx  # 5-step progress indicator (click back to done steps)
        │   ├── ProgressStepBar.css
        │   ├── SearchBar.tsx        # Search input UI with context badge pill
        │   ├── SearchBar.css
        │   ├── SidebarCart.tsx      # Sticky repair cart summary, tips & step navigation
        │   └── SidebarCart.css
        ├── hooks/
        │   ├── useModels.ts         # TanStack Query hook for device/brand models
        │   └── useIssues.ts         # TanStack Query hook for device issues
        ├── lib/
        │   ├── axios.ts             # Configured Axios instance (VITE_API_URL, timeout)
        │   └── queryClient.ts       # TanStack QueryClient configuration
        ├── schemas/
        │   └── detail.schema.ts     # Zod validation schema for contact details form
        ├── services/
        │   ├── model.service.ts     # Axios API service for models
        │   └── issue.service.ts     # Axios API service for issues
        ├── screens/
        │   ├── Devices.tsx          # Step 1: Device category selection (Fetch API)
        │   ├── Brands.tsx           # Step 2: Brand selection (TanStack Query + Fetch API)
        │   ├── Models.tsx           # Step 3: Model selection (useModels + Axios)
        │   ├── Issues.tsx           # Step 4: Multi-select issues (useIssues + Axios)
        │   ├── Detail.tsx           # Step 5: Contact form with Zod validation
        │   └── Detail.css
        ├── icons.tsx                # Centralized custom SVG icon components
        ├── types.ts                 # RepairData, ContactDetails & API item interfaces
        ├── data.ts                  # Mock relational datasets (devices, brands, models, issues)
        ├── App.tsx                  # Split-shell root controller, cascading reset & step state
        ├── App.css
        ├── index.css                # Tailwind CSS v4 entry & theme variables
        └── main.tsx                 # React DOM mount point
```

---

## ⚡ Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [MongoDB](https://www.mongodb.com/) (running locally or MongoDB Atlas connection URI)

---

### 1. Setting Up the Admin Dashboard (`admin-dashboard`)

1. Navigate to the admin dashboard directory:
   ```bash
   cd admin-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp .env.example .env
   ```
   Ensure your `.env` contains:
   ```env
   PORT=3000
   MODE=development
   CLIENT_URL=http://localhost:5173
   MONGODB_URI=mongodb://127.0.0.1:27017/repair_widget
   ```

4. Seed initial database records:
   ```bash
   npm run seed:all
   ```
   *Seeds 8 Device categories, 12 Tech Brands, and 36 Many-to-Many Device-Brand links.*

5. Start the development server:
   ```bash
   npm run dev
   ```
   Admin dashboard runs at: **http://localhost:3000**

---

### 2. Setting Up the Customer Widget (`widget-frontend`)

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd widget-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   Widget frontend runs at: **http://localhost:5173**

4. Build for production:
   ```bash
   npm run build
   ```

---

## 🎯 Key Features & Current Implementation Status

### Customer Repair Widget (`widget-frontend`)
* **5-Step Guided Flow:**
  1. **Device** (`Devices.tsx`) — Select device category (`Smartphone`, `Tablet`, `Laptop`, `Smartwatch`, `Desktop`).
  2. **Brand** (`Brands.tsx`) — Select manufacturer (`Apple`, `Samsung`, `Google`, `Motorola`, `OnePlus`, `Huawei`).
  3. **Model** (`Models.tsx`) — Filtered by selected device & brand, with an empty-state fallback screen.
  4. **Issue** (`Issues.tsx`) — Multi-select issues filtered by selected device & brand, with an empty-state fallback screen.
  5. **Details** (`Detail.tsx`) — Contact form (`firstName`, `lastName`, `email`, `phone`, `message`) with required-field validation.
* **Reactive Split-Shell Cart (`SidebarCart.tsx`):**
  * Sticky sidebar dynamically lists selected Device, Brand, Model, and multi-select Issues, plus a dashed prompt for the next pending step.
  * Removing an earlier item cascades and resets dependent downstream selections while jumping back to that step.
  * Step-aware helper tips and Next/Back CTA controls.
* **Accessible Card UI (`Card.tsx`):** Keyboard navigation (`Enter` / `Space`), `aria-pressed` state, and animated check badge.
* **Interactive Header (`Header.tsx` & `ProgressStepBar.tsx`):** Clickable completed steps for quick backward navigation and a "Need help?" support popover.
* **Current Scope Notes:**
  * Currently powered by local mock datasets in `src/data.ts` (API integration with `admin-dashboard` is pending; form submission logs `orderPayload` to the browser console).
  * `SearchBar.tsx` provides the search bar UI and context pill, with live text filtering not yet wired into screen state.

### Admin Dashboard (`admin-dashboard`)
* **Devices Management (`/devices`):** Responsive DataTable with sorting, search, pagination, and an Add Device modal (`POST /devices/add`) featuring live Bootstrap Icon preview.
* **Many-to-Many Pivot Architecture:** `Device`, `Brand`, and `DeviceBrand` Mongoose schemas with `slugify` hooks and duplicate-pairing protection.
* **Automated Seed Scripts:** Idempotent upserts for Devices, Brands, and Device-Brand pairs.

---

## 📜 Available NPM Scripts

### In `admin-dashboard/`:
| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts server with `nodemon` live-reload |
| `npm start` | Starts server with `node` |
| `npm run seed:devices` | Seeds device types into MongoDB |
| `npm run seed:brands` | Seeds brand types into MongoDB |
| `npm run seed:device-brands` | Seeds Device ↔ Brand pivot links |
| `npm run seed:all` / `npm run seed` | Runs all seeders in sequence |

### In `widget-frontend/`:
| Command | Description |
| :--- | :--- |
| `npm run dev` | Launches Vite local development server |
| `npm run build` | Compiles TypeScript (`tsc -b`) and builds production bundle (`vite build`) |
| `npm run lint` | Runs ESLint across the frontend codebase |
| `npm run preview` | Previews the production build locally |

---

## 📄 License
This project is licensed under the **ISC License**.
