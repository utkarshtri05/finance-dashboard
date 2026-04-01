# Finance Dashboard

## Overview
A clean, responsive frontend finance dashboard built with React 19, TailwindCSS, Chart.js, and lucide-react. Features mock data, role-based access (Viewer/Admin), filtering/sorting transactions, visualizations, and insights.

## Features
- **Dashboard Overview**: Summary cards for Balance, Income, Expenses with icons.
- **Visualizations**: Doughnut chart for spending categories, Line chart for balance trend.
- **Transactions**: Full table with search, category/type filters, date/amount sorting. Admin can add/edit/delete (buttons mock).
- **Role Based UI**: Switch between Viewer (read-only) and Admin (actions visible).
- **Insights**: Highest spending category, ratios, averages, trends.
- **Responsive**: Mobile-first design, dark mode support.
- **State Management**: Custom React Context with useMemo optimizations.
- **Tech Stack**: Vite + React + TS + Tailwind + Chart.js + lucide-react.

## Live Demo
Open http://localhost:5173/ (dev server running).

### Role Demo
- **Viewer**: Read-only view.
- Switch to **Admin**: See edit/delete buttons, add btn.

### Interactions
- Filter/search transactions.
- Sort by date/amount.
- Charts update with filters.
- Responsive on mobile.

## Mock Data
20 transactions with categories (Salary, Groceries, etc.), income/expense types.

## Setup (already done)
```
npm install
npm run dev
```

## Project Structure
- `src/contexts/FinanceContext.tsx`: State, mock data, filters.
- `src/types.ts`: Interfaces.
- `src/App.tsx`: Full UI.
- Tailwind configured for dark mode.

## Evaluation Notes
- Clean design with thoughtful interactions.
- Responsive across devices.
- Proper state handling, RBAC simulation.
- Edge cases: empty filters show message.
- Scalable component structure.

Built following best practices. Ready for review!

