# GitHub Setup & Deployment Guide

This guide will help you set up and deploy EventPro to GitHub.

## 📋 Prerequisites

- GitHub account (create one at [github.com](https://github.com) if needed)
- Git installed on your computer
- EventPro project cloned locally

## 🚀 Getting Started with GitHub

### Step 1: Initialize Git Repository (if not already done)

```bash
cd event-management
git init
git add .
git commit -m "Initial commit: EventPro event management application"
```

### Step 2: Create Repository on GitHub

1. Go to [GitHub](https://github.com) and log in
2. Click the **+** icon in the top right → **New repository**
3. Repository name: `event-management`
4. Description: `EventPro - A modern event management application`
5. Choose **Public** or **Private** (public is recommended for open source)
6. Don't initialize with README, .gitignore, or license (we have these)
7. Click **Create repository**

### Step 3: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Run these:

```bash
# Add remote origin
git remote add origin https://github.com/yourusername/event-management.git

# Rename branch to main if needed
git branch -M main

# Push to GitHub
git push -u origin main
```

Replace `yourusername` with your actual GitHub username.

## 🔄 Daily Development Workflow

### Before Starting Work

```bash
# Pull latest changes
git pull origin main
```

### Creating a Feature Branch

```bash
# Create and switch to new branch
git checkout -b feature/your-feature-name

# Example:
git checkout -b feature/add-event-filters
```

### Committing Changes

```bash
# Check status
git status

# Add all changes
git add .

# Or add specific files
git add src/components/YourComponent.tsx

# Commit with message
git commit -m "[feat] Add event filters by date range"

# Push changes
git push origin feature/your-feature-name
```

### Creating a Pull Request

1. Go to your repository on GitHub
2. Click **Pull requests** tab
3. Click **New pull request**
4. Select your feature branch
5. Click **Create pull request**
6. Add title and description
7. Click **Create pull request**

### Merging to Main

After pull request is reviewed and approved:

```bash
# Switch to main
git checkout main

# Pull latest
git pull origin main

# Delete feature branch locally
git branch -d feature/your-feature-name

# Delete feature branch on GitHub
git push origin --delete feature/your-feature-name
```

## 🌐 Deploying to Production

### Option 1: Vercel (Recommended)

Vercel is free, fast, and integrates seamlessly with GitHub.

1. Go to [vercel.com](https://vercel.com)
2. Click **Sign up** → Choose **Continue with GitHub**
3. Authorize Vercel
4. Click **New Project**
5. Select your `event-management` repository
6. Configure project:
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
7. Add environment variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
8. Click **Deploy**

Every push to `main` will automatically redeploy!

### Option 2: Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click **Sign up** → Choose **GitHub**
3. Authorize Netlify
4. Click **New site from Git**
5. Choose your `event-management` repository
6. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Add environment variables in **Site settings** → **Build & deploy** → **Environment**
8. Click **Deploy site**

### Option 3: GitHub Pages

For static hosting:

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Update package.json
# Add to scripts:
# "deploy": "npm run build && gh-pages -d dist"

# Deploy
npm run deploy
```

Update `vite.config.ts` to add base path for GitHub Pages.

## 📊 Repository Management

### Branch Protection Rules

1. Go to **Settings** → **Branches**
2. Under "Branch protection rules", click **Add rule**
3. Apply to branch: `main`
4. Enable:
   - Require pull request reviews before merging
   - Require status checks to pass
   - Require branches to be up to date before merging
5. Save changes

### Issues Management

1. Go to **Issues** tab
2. Click **New issue**
3. Choose issue template
4. Add labels for categorization:
   - `bug`
   - `feature`
   - `enhancement`
   - `documentation`

### GitHub Actions (CI/CD)

Create `.github/workflows/build.yml`:

```yaml
name: Build and Lint

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest

    strategy:
      matrix:
        node-version: [16.x, 18.x]

    steps:
      - uses: actions/checkout@v3

      - name: Use Node.js ${{ matrix.node-version }}
        uses: actions/setup-node@v3
        with:
          node-version: ${{ matrix.node-version }}
          cache: "npm"

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Build
        run: npm run build
```

## 🔐 Security Best Practices

1. **Never commit secrets**
   - Use `.env.local` for local development
   - Add to `.gitignore`
   - Use GitHub Secrets for CI/CD

2. **Protected branches**
   - Require code review
   - Run automated tests
   - Protect main/production branches

3. **Dependabot**
   - Enable in **Settings** → **Security & analysis**
   - Automatically checks for vulnerabilities
   - Creates pull requests for updates

4. **Secret Management**
   - Use GitHub Secrets for deployment
   - Go to **Settings** → **Secrets and variables** → **Actions**
   - Add your Supabase keys as secrets

## 📈 Repository Metrics

Monitor your project on GitHub:

1. **Insights** tab shows:
   - Network graph
   - Commit activity
   - Code frequency
   - Contributors

2. **Projects** tab for:
   - Project management
   - Kanban boards
   - Milestones

## 🤝 Collaboration Features

### Code Reviews

- Require reviews before merging
- Use Draft PRs for work-in-progress
- Request specific reviewers

### Discussions

- Enable in **Settings** → **Features**
- Great for design decisions
- Alternative to long-running issues

### Wiki

- Document project details
- Setup instructions
- API documentation

## 📚 Useful GitHub Features

1. **GitHub Discussions** - Community discussions
2. **GitHub Pages** - Host static site from repo
3. **GitHub Packages** - Publish npm packages
4. **GitHub Releases** - Create releases with tags
5. **GitHub Sponsors** - Accept support

## 🆘 Troubleshooting

### Authentication Issues

```bash
# Check remote URL
git remote -v

# Update remote if needed
git remote set-url origin https://github.com/yourusername/event-management.git

# Try SSH if HTTPS fails
git remote set-url origin git@github.com:yourusername/event-management.git
```

### Push Rejected

```bash
# Pull latest changes first
git pull origin main

# Resolve conflicts if any (edit files)
git add .
git commit -m "Merge main"
git push origin main
```

### Large Files

If you accidentally pushed large files:

```bash
# Remove from history
git filter-branch --tree-filter 'rm -f path/to/large/file' HEAD
git push origin +main
```

## 📞 Getting Help

- Check GitHub documentation: [docs.github.com](https://docs.github.com)
- Read Git documentation: [git-scm.com](https://git-scm.com/doc)
- Ask in GitHub Discussions
- Open an issue for problems

---

**Your EventPro project is now ready for GitHub! 🎉**
