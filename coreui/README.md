# CoreUI — Build smarter dashboards. Ship faster.

CoreUI is a **dashboard builder + UI kit + code export system** built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui primitives.

---

## ✨ What's included

| System | What it does |
|--------|-------------|
| **UI Component Library** | Button, Card, Badge, Input, Table, Modal, Tabs, Toast |
| **Dashboard Layout System** | Collapsible sidebar, sticky navbar, responsive 12-col grid |
| **JSON Dashboard Builder** | Define full dashboards in config → renders automatically |
| **Code Export Structure** | All components are modular and copy-ready |
| **Marketing Landing Page** | `/` — product homepage |

---

## 🚀 Getting started

### 1. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 2. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.
Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard) to see the dashboard.

### 3. Build for production

```bash
npm run build
npm start
```

---

## 📁 Project structure

```
coreui/
├── app/
│   ├── layout.tsx                  # Root layout with fonts + providers
│   ├── page.tsx                    # Marketing landing page
│   └── dashboard/
│       ├── page.tsx                # Main dashboard (driven by config)
│       ├── analytics/page.tsx      # Analytics page with charts
│       ├── builder/page.tsx        # Live JSON → dashboard builder
│       └── components/page.tsx     # Full component showcase
│
├── components/
│   ├── ui/                         # ← ADD NEW UI COMPONENTS HERE
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── table.tsx
│   │   ├── modal.tsx
│   │   ├── tabs.tsx
│   │   ├── toast.tsx
│   │   └── index.ts                # Barrel export
│   │
│   ├── layout/                     # Shell layout components
│   │   ├── sidebar.tsx             # Collapsible sidebar
│   │   ├── navbar.tsx              # Top navbar + PageHeader
│   │   └── main-layout.tsx         # AppShell, ContentGrid, GridCol
│   │
│   └── dashboard/                  # Dashboard-specific widgets
│       ├── stats-card.tsx          # StatsCard, StatsGrid
│       ├── chart.tsx               # CoreAreaChart, CoreBarChart, Sparkline
│       └── dashboard-renderer.tsx  # JSON → UI engine
│
├── config/
│   └── dashboard-config.ts         # ← EDIT THIS TO CHANGE THE DASHBOARD
│
├── lib/
│   ├── types.ts                    # All TypeScript types
│   └── utils.ts                    # cn(), formatCurrency(), etc.
│
├── styles/
│   └── globals.css                 # Global CSS + Tailwind directives
│
└── tailwind.config.ts              # ← EDIT THIS TO CHANGE THEME
```

---

## 🎨 How to change colors and typography

### Change the accent color

Open `tailwind.config.ts` and find the `colors.accent` object. Replace the hex values:

```ts
// tailwind.config.ts
accent: {
  DEFAULT: "#2563EB",   // ← Change this (currently blue)
  // To purple: "#7C3AED"
  // To green:  "#16A34A"
  // ...update all shades accordingly
}
```

### Change the font

In `styles/globals.css`, update the Google Fonts import and CSS variable:

```css
@import url('https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap');

:root {
  --font-outfit: 'YOUR_FONT', system-ui, sans-serif;
}
```

Also update `tailwind.config.ts`:

```ts
fontFamily: {
  sans: ["var(--font-your-font)", "system-ui", "sans-serif"],
}
```

---

## 🧩 How to add a new UI component

1. Create `components/ui/my-component.tsx`
2. Follow the pattern of existing components (forwardRef, typed props, cn() for classes)
3. Export it from `components/ui/index.ts`:

```ts
// components/ui/index.ts
export * from "./my-component";   // ← ADD NEW COMPONENTS HERE
```

4. Use it anywhere:

```tsx
import { MyComponent } from "@/components/ui";
```

---

## 📊 How to modify the dashboard layout

The entire dashboard is driven by **one config file**:

```
config/dashboard-config.ts
```

### Add a new stat card

```ts
// config/dashboard-config.ts → statsSection.items
{
  id: "new-metric",
  label: "My Metric",
  value: 9999,
  format: "number",   // "currency" | "number" | "percent" | "raw"
  change: 5.2,
  changePeriod: "vs last month",
  icon: "Star",       // any key from the iconMap in stats-card.tsx
  color: "blue",      // "blue" | "green" | "orange" | "purple" | "red"
}
```

### Add a new section

```ts
// config/dashboard-config.ts → sections array
{
  id: "my-table",
  type: "table",                     // "stats" | "chart" | "table" | "quick-stats"
  title: "My Table",
  columns: [
    { key: "name",   label: "Name" },
    { key: "status", label: "Status", type: "badge" },
    { key: "amount", label: "Amount", format: "currency", align: "right" },
  ],
  data: [
    { name: "Row 1", status: "success", amount: 1200 },
  ],
}
```

### Change section order

Simply reorder the objects in the `sections` array.

### Add a new section type

1. Add the type to `lib/types.ts` → `SectionType`
2. Create the renderer in `components/dashboard/dashboard-renderer.tsx` → add a `case` in `SectionRenderer`
3. Add your section to the config

---

## 🔧 How to add sidebar navigation items

In `config/dashboard-config.ts`, find `sidebarConfig.nav`:

```ts
// ADD NEW NAVIGATION ITEMS HERE
{
  group: "Main",
  items: [
    { id: "my-page", label: "My Page", icon: "Star", href: "/dashboard/my-page" },
  ],
}
```

Available icons: any key from `iconMap` in `components/layout/sidebar.tsx`.  
To add a new icon, import it from `lucide-react` and add it to the map.

---

## 🍞 Toast notifications

```tsx
"use client";
import { useToast } from "@/components/ui/toast";

function MyComponent() {
  const { toast } = useToast();

  return (
    <button onClick={() => toast({
      title: "Success!",
      description: "Your changes were saved.",
      variant: "success",   // "default" | "success" | "warning" | "danger"
      duration: 4000,
    })}>
      Save
    </button>
  );
}
```

---

## 📤 Code export philosophy

CoreUI is structured so you can copy any component into another project:

- Each component is in its own file with zero inter-dependencies beyond `lib/utils.ts`
- No magic global state — everything is explicit
- Copy `components/ui/button.tsx` + `lib/utils.ts` → it works anywhere with Tailwind

---

## 🧱 Tech stack

| Tool | Version | Purpose |
|------|---------|---------|
| [Next.js](https://nextjs.org) | 14 | Framework (App Router) |
| [TypeScript](https://www.typescriptlang.org) | 5 | Type safety |
| [Tailwind CSS](https://tailwindcss.com) | 3.4 | Styling |
| [Radix UI](https://www.radix-ui.com) | Latest | Accessible primitives |
| [Recharts](https://recharts.org) | 2.12 | Data visualizations |
| [Lucide](https://lucide.dev) | 0.378 | Icons |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | Latest | Class utilities |

---

## 📝 License

MIT — use freely in commercial and personal projects.

---

*CoreUI — Minimal. Clean. Powerful. Developer-first.*
