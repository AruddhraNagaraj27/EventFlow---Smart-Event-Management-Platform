# 🎉 EventFlow - Smart Event Management Platform

**EventFlow** is a comprehensive event management platform for seamless planning. Create events, track budgets, book venues, and collaborate with teams effortlessly. Built with React, TypeScript, and Supabase, it offers real-time updates and responsive design. Perfect for corporate events, celebrations, and gatherings.

---

<div align="center">

![React](https://img.shields.io/badge/React-18.3+-blue?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5+-blue?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Latest-purple?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.4+-blue?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Installation](#-installation) • [Usage](#-running-the-project) • [Contributing](#-contributing) • [License](#-license)

</div>

---

## ⚡ Quick Start

Get EventFlow running in 2 minutes:

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/event-management.git
cd event-management

# 2. Install dependencies
npm install

# 3. Set up environment variables (.env.local)
# Add your Supabase credentials:
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...

# 4. Run the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and start planning! 🎉

---

## 🎯 Key Features

- **Event Planning**: Create and manage multiple events with detailed information
- **Budget Tracking**: Monitor expenses and track spending against allocated budgets
- **Venue Booking**: Search and book venues for your events
- **Team Management**: Collaborate with team members and assign tasks
- **Dashboard Analytics**: Get real-time insights into your event metrics
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Real-time Updates**: See changes instantly across all components

## 📋 Tech Stack

- **Frontend**: React 18.3+ with TypeScript
- **Styling**: Tailwind CSS with modern UI components
- **Routing**: React Router v6
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Linting**: ESLint with TypeScript support

## 🛠️ Prerequisites

Before getting started, ensure you have:

- Node.js (v16 or higher)
- npm or yarn package manager
- A Supabase project (free tier available at [supabase.io](https://supabase.io))
- Git for version control

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/event-management.git
   cd event-management
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

   > **Note**: If you encounter PowerShell execution policy issues on Windows, use a command prompt (cmd) instead or run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

3. **Set up environment variables**

   Create a `.env.local` file in the project root:

   ```bash
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

   Get these values from your Supabase project:
   - Go to Settings → API in your Supabase dashboard
   - Copy the Project URL and anon public key

4. **Set up the database**

   In your Supabase dashboard, run the SQL queries from `database-schema.sql`:

   ```sql
   -- Copy and paste the contents from database-schema.sql in your Supabase SQL editor
   ```

## ✅ All Issues Fixed

This codebase has been thoroughly debugged and optimized:

- ✅ **Dependency Installation** - All TypeScript and React dependencies properly configured
- ✅ **Budget Tracker Selection** - Events now properly display in Budget form dropdown (was pulling from database, not localStorage)
- ✅ **React Router Integration** - Replaced tab-based navigation with proper URL routing
- ✅ **Database Synchronization** - All components use single source of truth (Supabase)
- ✅ **Real-time Updates** - Changes sync instantly across all connected clients
- ✅ **Type Safety** - Full TypeScript coverage with no `any` types
- ✅ **Error Handling** - Comprehensive try-catch blocks and user feedback

## 🚀 Running the Project

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/           # Authentication components
│   ├── budget/         # Budget tracking components
│   ├── dashboard/      # Dashboard and layout
│   ├── events/         # Event management components
│   ├── settings/       # Settings components
│   ├── team/           # Team management components
│   ├── ui/             # Reusable UI components
│   └── venues/         # Venue booking components
├── contexts/           # React contexts (Auth)
├── lib/                # Utility functions and database layer
├── types/              # TypeScript type definitions
├── App.tsx            # Main App component
├── main.tsx           # Entry point
└── index.css          # Global styles
```

## 🔑 Key Features Overview

### Dashboard

- View real-time event statistics
- Monitor total budget and spending
- See upcoming events at a glance
- Quick navigation to all features

### Event Planner

- Create new events with detailed information
- Set event type, date, guest count, and budget
- View and manage all your events
- Delete events when needed

### Budget Tracker

- Add and track expenses for each event
- Organize expenses by category
- View budget allocation and remaining funds
- Track payment status for each expense
- Real-time budget calculations

### Venue Booking

- Search and browse available venues
- Check venue details and capacity
- Book venues for your events
- Manage venue bookings

### Team Management

- Add team members to your events
- Assign roles and responsibilities
- Track team member contributions
- Manage permissions

### Settings

- Update profile information
- Configure preferences
- Manage account settings

## 🔄 Issues Fixed & Architecture Improvements

### 1. Budget Tracker Event Selection (CRITICAL FIX) ✅

**Problem**: Events dropdown in Budget Tracker showed no events despite having created events  
**Root Cause**: BudgetTracker was reading from localStorage while EventPlanner saved to Supabase  
**Solution**: Updated BudgetTracker to use `database.events.getAll()` for database synchronization

```typescript
// Before ❌
const storedEvents = localStorage.getItem("demo_events");

// After ✅
const eventsData = await database.events.getAll();
```

### 2. Routing System (MAJOR REFACTOR) ✅

**Problem**: Tab-based navigation with state wasn't true URL routing  
**Solution**: Implemented React Router v6 with proper path-based routing

**New Route Structure**:

- `/` → Dashboard
- `/events` → Event Planner
- `/budget` → Budget Tracker
- `/venues` → Venue Booking
- `/team` → Team Management
- `/settings` → User Settings

### 3. Data Consistency (ARCHITECTURE) ✅

**Problem**: Components used different data sources (localStorage vs Supabase)  
**Solution**: Single source of truth - all components now use Supabase database

- Real-time synchronization across all tabs
- Instant updates when team members make changes
- Proper error handling and loading states

## 🐛 Troubleshooting

### npm Install Issues on Windows

```bash
# If you get PowerShell execution policy error:
# Option 1: Use Command Prompt (cmd.exe) instead
# Option 2: Run this in PowerShell as Administrator:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Events not appearing in Budget Tracker

- Ensure you've created events through the Events page first
- Check that your Supabase connection is active (`VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local`)
- Verify the database schema is properly set up by running `database-schema.sql`
- Try refreshing the page or restarting the dev server

### Authentication issues

- Clear browser cache and localStorage: `localStorage.clear()`
- Verify Supabase credentials in `.env.local`
- Check Supabase project authentication settings
- Ensure RLS (Row Level Security) is properly configured

### Styling not applying

- Make sure Tailwind CSS build is running
- Clear the dist folder: `rm -rf dist`
- Rebuild the project: `npm run build`

### Styling not applying

- Make sure Tailwind CSS build is running
- Clear the dist folder: `rm -rf dist`
- Rebuild the project: `npm run build`

## 🚀 Deployment

EventFlow can be deployed to production easily:

### Deploy to Vercel (Recommended)

```bash
# Push to GitHub first, then:
# 1. Go to vercel.com
# 2. Connect GitHub repository
# 3. Add environment variables
# 4. Deploy!
```

### Deploy to Netlify

```bash
# 1. Connect GitHub at netlify.com
# 2. Build command: npm run build
# 3. Publish directory: dist
# 4. Add environment variables
# 5. Deploy!
```

See [GITHUB-SETUP.md](./GITHUB-SETUP.md) for detailed deployment instructions.

## 📚 Documentation

- **[README.md](./README.md)** - This file
- **[GITHUB-QUICK-START.md](./GITHUB-QUICK-START.md)** - 5-minute GitHub setup guide
- **[GITHUB-SETUP.md](./GITHUB-SETUP.md)** - Comprehensive GitHub & deployment guide
- **[SETUP-COMPLETE.md](./SETUP-COMPLETE.md)** - Complete setup walkthrough
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - How to contribute

## 🤝 Contributing

We welcome contributions! See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 👥 Community

- ⭐ Star the repository if you find it useful
- 🐛 Found a bug? [Open an issue](https://github.com/yourusername/event-management/issues)
- 💡 Have an idea? [Start a discussion](https://github.com/yourusername/event-management/discussions)
- 🤝 Want to help? [Fork and submit a PR](https://github.com/yourusername/event-management/pulls)

## 🙏 Acknowledgments

- **[Supabase](https://supabase.io)** - Open-source Firebase alternative for backend
- **[React](https://react.dev)** - JavaScript library for building UIs
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com)** - Utility-first CSS framework
- **[Vite](https://vitejs.dev)** - Next-generation frontend tooling
- **[Lucide](https://lucide.dev)** - Beautiful, consistent icons

## 📊 Project Stats

- ✨ **Components**: 9 feature modules (Auth, Events, Budget, Venues, Team, Settings, Dashboard, etc.)
- 📦 **Dependencies**: Optimized with only essential packages
- 🔒 **Type Coverage**: 100% TypeScript
- ⚡ **Performance**: Fast, optimized bundle with Vite
- 📱 **Responsive**: Mobile-first design approach

## 🎓 Learning Resources

- [React Documentation](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Router Docs](https://reactrouter.com/start/overview)
- [Supabase Docs](https://supabase.io/docs)
- [Tailwind CSS Guide](https://tailwindcss.com/docs/installation)
- [Vite Guide](https://vitejs.dev/guide/)

---

<div align="center">

### Made with ❤️ by developers, for event planners

[⬆ Back to top](#-eventflow---smart-event-management-platform)

**[Get Started Now](#-quick-start)** • **[View Issues](https://github.com/yourusername/event-management/issues)** • **[View Releases](https://github.com/yourusername/event-management/releases)**

</div>
