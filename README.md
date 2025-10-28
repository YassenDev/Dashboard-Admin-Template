# Admin Dashboard Template

A modern, beautiful admin dashboard template built with React and Vite, styled with Tailwind CSS.

## Features

- 🎨 Modern and beautiful UI design
- 📱 Responsive layout
- 🎯 Clean code structure
- ⚡ Fast with Vite
- 🎭 Colorful gradient sidebar
- 📊 Dashboard statistics cards
- 📈 Interactive charts
- 📋 Data tables
- 🔔 Activity feed
- 🌈 Beautiful color scheme

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── ActivityCard.jsx    # Recent activities widget
│   │   ├── ChartCard.jsx       # Revenue chart
│   │   ├── Dashboard.jsx       # Main dashboard page
│   │   ├── Header.jsx          # Top navigation bar
│   │   ├── Sidebar.jsx         # Sidebar navigation
│   │   ├── StatCard.jsx        # Statistics cards
│   │   └── TableCard.jsx       # Transactions table
│   ├── App.jsx                 # Main app component
│   ├── index.css               # Global styles
│   └── main.jsx                # Entry point
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Technologies Used

- React 18
- Vite
- Tailwind CSS
- Lucide React (Icons)
- PostCSS
- Autoprefixer

## Color Scheme

The dashboard uses a modern color palette with:
- Primary blue gradient (#0ea5e9)
- Green for success indicators
- Orange for warnings
- Purple for special highlights
- Clean gray tones for backgrounds

## Components

### Sidebar
- Collapsible navigation menu
- Gradient background
- User profile section
- Icon-based menu items

### Header
- Search functionality
- Notification badges
- User profile dropdown
- Responsive mobile menu

### Dashboard
- Statistics cards with trend indicators
- Interactive revenue chart
- Recent transactions table
- Activity feed

## License

This project is open source and available under the MIT License.

