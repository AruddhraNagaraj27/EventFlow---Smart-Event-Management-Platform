# Event Planning Management System - Setup Instructions

## Database Setup (Supabase)

Your app now uses **Supabase** (PostgreSQL database) instead of localStorage!

### Step 1: Run the Database Schema

1. Go to your Supabase Dashboard: https://0ec90b57d6e95fcbda19832f.supabase.co
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**
4. Copy and paste the entire contents of `database-schema.sql` file
5. Click **Run** to execute the SQL

This will create:
- **events** table - Store all your events
- **expenses** table - Track event expenses
- **team_members** table - Manage your team
- **venues** table - Venue catalog (pre-populated with 12 venues)
- **venue_bookings** table - Track venue bookings

All tables have **Row Level Security (RLS)** enabled so users can only access their own data.

### Step 2: Sign Up for a New Account

1. Start the dev server (already running)
2. Go to the login page
3. Click "Sign Up" and create a new account
4. You'll be automatically logged in

### Step 3: Start Using the App

Once signed in, you can:
- Create events in the **Events** tab
- Track expenses in the **Budget** tab
- Book venues in the **Venues** tab (12 venues pre-loaded!)
- Manage your team in the **Team** tab
- Customize settings in the **Settings** tab

## What Changed?

### Authentication
- Now uses real Supabase authentication (email/password)
- No more localStorage mock auth
- Secure session management

### Data Storage
- All data stored in PostgreSQL database
- Real-time data persistence
- Proper relationships between tables
- Row Level Security for data privacy

### Database Features
- **Foreign Keys**: Events → Expenses, Events → Bookings
- **Automatic Updates**: Event spending auto-calculated from expenses
- **Secure Access**: RLS policies ensure users only see their own data
- **Indexes**: Optimized queries for better performance

## Database Structure

```
auth.users (Supabase built-in)
    ↓
events
    ├── expenses (many-to-one)
    ├── venue_bookings (many-to-one)
    └── team_members (via events_assigned array)

venues (public catalog)
    └── venue_bookings (many-to-one)
```

## API Functions

All database operations are in `src/lib/database.ts`:

```typescript
// Events
database.events.getAll()
database.events.getById(id)
database.events.create(event)
database.events.update(id, updates)
database.events.delete(id)
database.events.getStats()

// Expenses
database.expenses.getAll()
database.expenses.getByEventId(eventId)
database.expenses.create(expense)
database.expenses.update(id, updates)
database.expenses.delete(id)

// Venues
database.venues.getAll()
database.venues.getById(id)

// Venue Bookings
database.venueBookings.getAll()
database.venueBookings.create(booking)
database.venueBookings.update(id, updates)
database.venueBookings.delete(id)

// Team Members
database.teamMembers.getAll()
database.teamMembers.create(member)
database.teamMembers.update(id, updates)
database.teamMembers.delete(id)
```

## Components Updated

- ✅ AuthContext - Real Supabase auth
- ✅ AuthForm - Sign up/Sign in with Supabase
- ✅ DashboardLayout - Sign out functionality
- ✅ EventPlanner - Database CRUD operations
- ✅ Dashboard - Real-time stats from database
- ⚠️ BudgetTracker - Uses mock data (update needed)
- ⚠️ VenueBooking - Uses mock data (update needed)
- ⚠️ TeamManagement - Uses mock data (update needed)

## Next Steps

The core functionality is connected to the database. The remaining components (Budget, Venues, Team) still use localStorage for demo purposes but can easily be updated to use the database functions.

## Troubleshooting

**Issue**: Can't sign up or login
- Check that the SQL schema was run successfully in Supabase
- Check browser console for errors
- Verify Supabase credentials in `.env` file

**Issue**: Data not persisting
- Make sure you're signed in with a real Supabase account
- Check that RLS policies were created (run the SQL schema)
- Check browser console for database errors

**Issue**: "User not found" errors
- Sign out and sign back in
- Clear browser cache and localStorage
- Create a new account

## Support

For issues with Supabase:
- Check the Supabase dashboard for errors
- View the logs in the Supabase dashboard
- Check the RLS policies are configured correctly
