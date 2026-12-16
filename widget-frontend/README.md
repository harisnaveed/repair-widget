# RepairWidget Frontend (`widget-frontend`)

Open-source, embeddable **5-step device repair quote and booking widget** for smartphone, tablet, laptop, smartwatch, and desktop repair shops—built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **TanStack Query**, **Axios**, **Zod**, and **Vite**.

---

## 🧭 5-Step Flow

1. **Device** (`src/screens/Devices.tsx`) — Select a device category (`Smartphone`, `Tablet`, `Laptop`, `Smartwatch`, `Desktop`).
2. **Brand** (`src/screens/Brands.tsx`) — Choose the manufacturer (`Apple`, `Samsung`, `Google`, `Motorola`, `OnePlus`, `Huawei`).
3. **Model** (`src/screens/Models.tsx`) — Select the model filtered by `deviceId` and `brandId` (renders a "No Models Found" fallback if none match).
4. **Issue** (`src/screens/Issues.tsx`) — Multi-select repair issues filtered by `deviceId` and `brandId` (renders a "No Issues Found" fallback if none match).
5. **Details** (`src/screens/Detail.tsx`) — Submit contact details (`firstName`, `lastName`, `email`, `phone`, `message`) with required-field validation.

---

## 🏗️ Architecture & Key Files

```text
src/
├── components/
│   ├── Card.tsx / Card.css                  # Accessible selectable card (Enter/Space, aria-pressed, check badge)
│   ├── Header.tsx                           # Sticky top bar with logo, ProgressStepBar & "Need help?" popover
│   ├── ProgressStepBar.tsx / .css           # 5-step indicator allowing clicks back to completed steps
│   ├── SearchBar.tsx / SearchBar.css        # Search input UI with optional contextLabel pill
│   └── SidebarCart.tsx / SidebarCart.css    # Sticky repair cart with cascading remove & Next/Back controls
├── screens/
│   ├── Devices.tsx                          # Step 1 screen
│   ├── Brands.tsx                           # Step 2 screen
│   ├── Models.tsx                           # Step 3 screen
│   ├── Issues.tsx                           # Step 4 screen (multi-select)
│   └── Detail.tsx / Detail.css              # Step 5 contact form screen
├── App.tsx / App.css                        # Split-shell root state controller (repairData, currentStep, details)
├── data.ts                                  # Mock relational datasets (devices, brands, models, issues)
├── icons.tsx                                # Inline SVG icon components & DeviceCategoryIcon mapper
├── types.ts                                 # RepairData and ContactDetails interfaces
├── index.css                                # Tailwind CSS v4 setup & design tokens
└── main.tsx                                 # React root mount
```

### State & Cascading Behavior (`src/App.tsx`)
* Selection state is stored in `repairData` (`device`, `brand`, `model`, `issues[]`).
* Changing or removing an upstream item (`device`, `brand`, or `model`) automatically clears downstream selections and navigates back to that step.
* `SidebarCart` dynamically displays selected items, lists multi-selected issues as bullets, shows the next pending step placeholder, and disables the **Next** button until the current step has a valid selection.

---

## 🛠️ Scripts

```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Type-check and build for production
npm run build

# Run ESLint
npm run lint

# Preview production build
npm run preview
```

---

## 🏷️ Topics & Use Cases
Ideal for **device repair booking**, **online repair quote calculators**, **cell phone & laptop repair intake forms**, and **React TypeScript multi-step wizard** UIs.

---

## 📌 Current Notes
* Data is currently loaded from mock arrays in `src/data.ts`.
* `SearchBar.tsx` renders the search input UI and context pill; live search filtering is not yet wired to screen state.
* Submitting the form on Step 5 logs `orderPayload` to the browser console until connected to the backend API.
