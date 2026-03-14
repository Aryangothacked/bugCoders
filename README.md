# CoreInventory 🚀

CoreInventory is a production-ready, modern Inventory Management System built with **Next.js 15, Supabase, Tailwind CSS, and Shadcn UI**. It replaces manual tracking with a centralized, real-time platform.

## ✨ Features

- **📊 Dashboard**: Real-time KPIs (Total Stock, Low Stock, Pending Orders) with Stock Movement trends using Recharts.
- **📦 Product Management**: Complete CRUD with SKU tracking, categories, and stock thresholds.
- **📥 Operations**:
  - **Receipts**: Manage incoming goods from suppliers.
  - **Deliveries**: Track outgoing customer shipments.
  - **Internal Transfers**: Move stock between warehouse locations (Infrastructure ready).
  - **Adjustments**: Physical count reconciliation (Infrastructure ready).
- **📜 Stock Ledger**: Full traceability of every movement (Timestamp, User, Route).
- **🏢 Warehouse Management**: Support for multiple warehouses and storage locations.
- **🔐 Secure Authentication**: Supabase Auth integration with role-based access.
- **💎 Premium UI**: Built with a custom design system, Outfit & Inter fonts, and glassmorphism effects.

## 🛠️ Tech Stack

- **Frontend**: Next.js (App Router), React 19, Tailwind CSS 4, Framer Motion.
- **UI Components**: Shadcn UI, Lucide Icons.
- **Database/Auth**: Supabase (PostgreSQL).
- **Charts**: Recharts.
- **State Management**: Zustand.

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18.x or later
- A Supabase account

### 2. Environment Setup
Create a `.env.local` file in the root directory (use `.env.local.example` as a template):
```bash
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Database Initializing
Run the SQL schema provided in the `database_schema.sql` artifact in your Supabase SQL Editor. This will create all necessary tables, constraints, and relationships.

### 4. Install Dependencies
```bash
npm install
```

### 5. Run Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see CoreInventory in action.

## 📁 Project Structure

```text
src/
├── app/            # Next.js App Router (Dashboard & Auth groups)
├── components/     # UI & Dashboard specific components
├── hooks/          # Custom React hooks (Auth & Inventory logic)
├── lib/            # Supabase client, Zustand store, and Utils
└── types/          # TypeScript definitions
```

## 📜 Database Schema
The project includes a robust PostgreSQL schema including tables for:
`products`, `categories`, `warehouses`, `locations`, `suppliers`, `receipts`, `receipt_items`, `deliveries`, `delivery_items`, `transfers`, `adjustments`, `stock`, and `stock_movements`.

---
Built with ❤️ by Antigravity for a better inventory experience.
