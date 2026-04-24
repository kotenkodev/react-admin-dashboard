# React Admin Dashboard

A modern, responsive admin dashboard built with React, TypeScript, and SCSS. This project features a variety of data visualizations, management tables, and a clean user interface.

## 🚀 Features

- **Interactive Dashboard:** Real-time data visualization using Recharts (Line Charts, Bar Charts, Pie Charts).
- **User Management:** Comprehensive data table for users with search, filter, and "Add New User" functionality.
- **Product Management:** Dedicated view for product inventory with full CRUD UI components.
- **Fully Responsive Design:** Optimized for all screen sizes (Desktop, Tablet, and Mobile).
  - Compact side menu on smaller screens.
  - Stacked layouts for complex data views on mobile.
  - Fixes for horizontal overflow and viewport coverage.
- **Modern UI/UX:** Clean aesthetics with custom SCSS variables and responsive mixins.

## 🛠️ Tech Stack

- **Framework:** React 19 (TypeScript)
- **Bundler:** Vite
- **Styling:** Sass (SCSS) with responsive design patterns.
- **UI Components:** Material UI Data Grid for robust data handling.
- **Charts:** Recharts for scalable and interactive visualizations.
- **Routing:** React Router DOM.
- **State Management:** React Query (TanStack Query) for data fetching.

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 📱 Mobile Optimization

The dashboard has been specifically tuned for mobile devices:

- **Navbar:** Automatically collapses text and non-essential icons on small screens.
- **Menu:** Transitions to an icon-only mode on tablets and remains accessible on mobile.
- **Single View:** Charts and activity timelines automatically re-stack vertically to prevent horizontal scrolling.
- **Modals:** Backdrop and positioning fixed for consistent viewport coverage.
