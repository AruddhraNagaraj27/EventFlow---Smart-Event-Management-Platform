# EventPro - Event Management Application

A modern, feature-rich event management platform built with React, TypeScript, and Tailwind CSS. Manage events, track budgets, book venues, and coordinate with your team seamlessly.

## 🚀 Features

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

## 🔄 Recent Fixes

### Fixed Issues:

1. **Budget Menu Event Selection** - BudgetTracker now properly fetches events from the database instead of localStorage, preventing the "no events" dropdown issue
2. **Routing System** - Implemented React Router v6 for proper URL-based navigation instead of tab state management
3. **Data Consistency** - All components now sync with the same Supabase database, ensuring real-time updates across the application

## 🐛 Troubleshooting

### Events not appearing in Budget Tracker

- Ensure you've created events through the Events page
- Check that your Supabase connection is active
- Verify the database schema is properly set up

### Authentication issues

- Clear browser cache and localStorage
- Verify Supabase credentials in `.env.local`
- Check Supabase project authentication settings

### Styling not applying

- Make sure Tailwind CSS build is running
- Clear the dist folder: `rm -rf dist`
- Rebuild the project: `npm run build`

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m 'Add your feature'`
3. Push to the branch: `git push origin feature/your-feature`
4. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Your Name** - _Initial work_

## 🙏 Acknowledgments

- Supabase for the backend infrastructure
- React and TypeScript communities
- Tailwind CSS for beautiful styling
- Lucide React for icons

## 📞 Support

For issues and questions:

1. Check the troubleshooting section
2. Open an issue on GitHub
3. Contact the development team

---

**Happy event planning! 🎉**
