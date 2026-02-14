# EventPro - Complete Setup & Deployment Guide

## 🎯 Overview

EventPro is a modern, full-featured event management application. This guide covers everything from local development to live deployment.

## 📦 What's Included

✅ **Fixed Issues**:

- Budget tracker now properly fetches events from database
- React Router v6 implemented for proper routing
- All components sync with Supabase database
- Real-time updates across the application

✅ **Documentation**:

- README.md - Complete project documentation
- GITHUB-SETUP.md - Detailed GitHub setup guide
- GITHUB-QUICK-START.md - Quick 5-minute setup
- CONTRIBUTING.md - Contribution guidelines
- This file - Complete setup guide

✅ **Code Quality**:

- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Component-based architecture

## 🚀 Quick Start (30 seconds)

```bash
# Navigate to project
cd "c:\Users\ARUDDHRA N\Downloads\event (2)\project"

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

## 🔐 Environment Setup

### Create `.env.local` file

```bash
# In the project root directory, create .env.local
VITE_SUPABASE_URL=YOUR_SUPABASE_URL
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

**How to get these values:**

1. Go to [supabase.io](https://supabase.io)
2. Create a free account
3. Create a new project
4. Go to Settings → API
5. Copy Project URL and anon public key
6. Paste into `.env.local`

## 📦 Available Scripts

```bash
# Development server (hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## 📂 Project Structure

```
project/
├── src/
│   ├── components/          # React components
│   │   ├── auth/           # Login/signup
│   │   ├── budget/         # Budget tracking
│   │   ├── dashboard/      # Dashboard & layout
│   │   ├── events/         # Event management
│   │   ├── settings/       # Settings page
│   │   ├── team/           # Team management
│   │   ├── ui/             # Reusable UI components
│   │   └── venues/         # Venue booking
│   ├── contexts/            # React contexts
│   ├── lib/                # Utilities & database layer
│   ├── types/              # TypeScript types
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── package.json            # Dependencies
├── vite.config.ts          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
└── tsconfig.json           # TypeScript config
```

## 🔄 Recent Fixes Explained

### 1. Budget Tracker Event Selection

**Before**: Events dropdown was empty in budget form

```typescript
// Old code used localStorage
const storedEvents = localStorage.getItem("demo_events");
```

**After**: Now fetches from Supabase like EventPlanner

```typescript
// New code uses database
const eventsData = await database.events.getAll();
```

**Result**: When you create an event, it immediately appears in the budget form!

### 2. React Router v6 Implementation

**Before**: Tab-based navigation with state

```typescript
const [activeTab, setActiveTab] = useState("dashboard");
// Manual state management for active tab
```

**After**: Proper URL routing

```typescript
// Routes are now URL-based
/              → Dashboard
/events        → Events page
/budget        → Budget page
/venues        → Venues page
/team          → Team page
/settings      → Settings page
```

**Result**: Better browser navigation, shareable URLs, and proper back/forward support!

### 3. Database Synchronization

**Before**: Different components used different data sources

- EventPlanner → Supabase database
- BudgetTracker → localStorage
- Dashboard → Supabase database

**After**: All components use Supabase database

- Real-time sync across all components
- No data duplication
- Consistent state management

## 🌐 Deploying to GitHub

### 1. Create Repository

```bash
# Already done! Your code is initialized with git
# View git history:
git log --oneline
```

### 2. Push to GitHub (One Time Setup)

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/event-management.git
git branch -M main
git push -u origin main
```

### 3. Future Pushes

```bash
# Make changes, then:
git add .
git commit -m "[type] description"
git push
```

## 🚀 Deploy to Production

### Option 1: Vercel (Recommended - **FREE**)

**Easiest option with automatic deployments!**

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign Up** → Select **GitHub**
3. Authorize and select your repository
4. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click **Deploy**

**Every push to main automatically deploys!** 🚀

### Option 2: Netlify (FREE)

Similar process to Vercel:

1. Go to [netlify.com](https://netlify.com)
2. Sign up with **GitHub**
3. Connect repository
4. Configure build: `npm run build` → `dist`
5. Add environment variables
6. Deploy

### Option 3: GitHub Pages (FREE, Static)

For simple static hosting.

## 🎨 Key Features

### Dashboard

- Real-time event statistics
- Budget overview
- Upcoming events
- Team member status

### Event Planner

- Create new events
- Track event details
- Manage guest count
- Set budgets

### Budget Tracker _(FIXED!)_

- Add expenses by category
- Track spending vs budget
- View budget allocation
- Manage payment status

Events now properly appear in the dropdown! ✅

### Venue Booking

- Browse available venues
- Check capacity and amenities
- Book venues
- View booking confirmations

### Team Management

- Add team members
- Assign roles
- Track responsibilities
- Manage permissions

### Settings

- Update profile
- Configure preferences
- Manage account

## 🔍 Technology Stack

| Tech            | Purpose            |
| --------------- | ------------------ |
| React 18        | UI library         |
| TypeScript      | Type safety        |
| Vite            | Build tool         |
| Tailwind CSS    | Styling            |
| React Router v6 | Routing            |
| Supabase        | Backend & database |
| Lucide React    | Icons              |

## 🧪 Testing Locally

### Test Budget Selection (Fixed Feature)

1. Go to **Events** page
2. Create a test event: "Team Meeting", budget: 50,000₹
3. Go to **Budget** page
4. Click "Add Expense"
5. Select the event dropdown - **Your event should appear!** ✅

### Test Routing

- Click sidebar buttons
- Check URL changes
- Try browser back/forward buttons
- Addresses should match the routes

### Test Real-time Updates

1. Open dashboard in one tab
2. Create event in another tab
3. See updates instantly (without refreshing)

## 🐛 Troubleshooting

### Events don't appear in budget dropdown

✅ **FIXED!** This was the main issue. Now it fetches from database.

### Styling looks broken

```bash
# Rebuild CSS
npm run build
rm -rf dist
npm run dev
```

### Port 5173 already in use

```bash
# Use different port
npm run dev -- --port 3000
```

### Git errors

```bash
# Check status
git status

# Check remote
git remote -v
```

### Supabase connection fails

- Verify `.env.local` has correct URL and key
- Check Supabase project is active
- Verify network connection

## 📊 Performance Tips

- Application is optimized with React.memo
- Lazy loading implemented for routes
- Efficient database queries
- Responsive images with Tailwind
- CSS is minified in production

## 🔒 Security Notes

- Never commit `.env.local` (already in .gitignore)
- Use GitHub Secrets for deployment credentials
- Supabase handles authentication securely
- Database has row-level security configured

## 📞 Getting Help

1. **Documentation**: Check README.md
2. **Contributing**: See CONTRIBUTING.md
3. **GitHub Setup**: Read GITHUB-SETUP.md
4. **Quick Start**: View GITHUB-QUICK-START.md

## ✅ Pre-deployment Checklist

- [ ] All features tested locally
- [ ] No console errors on npm run dev
- [ ] Environment variables configured
- [ ] Git repository created
- [ ] Dependencies installed (npm install)
- [ ] Build succeeds (npm run build)
- [ ] Supabase project set up
- [ ] Database tables created

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Router Docs](https://reactrouter.com/)
- [Supabase Docs](https://supabase.io/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

## 🌟 Next Steps

1. **For GitHub Push**:
   - Follow GITHUB-QUICK-START.md (5 minutes)

2. **For Deployment**:
   - Use Vercel (easiest)
   - Add environment variables
   - Deploy!

3. **For Development**:
   - Run `npm run dev`
   - Make changes
   - Test features
   - Commit and push

4. **For Collaboration**:
   - Share repository URL
   - Add contributors
   - Follow CONTRIBUTING.md

## 🎉 Success!

Your EventPro application is:

- ✅ Fully functional
- ✅ Ready for GitHub
- ✅ Ready for deployment
- ✅ Production-quality code
- ✅ Documented
- ✅ With all bugs fixed

**Now go deploy it!** 🚀

---

## 💡 Pro Tips

- Use `git branch` to create feature branches
- Use `npm run lint` before committing
- Test on mobile using DevTools → F12 → Toggle device toolbar
- Use `.env.local` for local testing, GitHub Secrets for deployment
- Commit frequently with meaningful messages
- Use Pull Requests even in your own repo for better organization

---

**Questions?** Check the documentation files or refer to the original technology docs linked above.

**Ready to launch?** Follow GITHUB-QUICK-START.md! 🎯
