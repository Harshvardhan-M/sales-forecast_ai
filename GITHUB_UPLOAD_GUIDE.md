# How to Upload Your Project to GitHub

Follow these step-by-step instructions to push your Sales Forecast AI project to GitHub.

---

## Prerequisites

1. **GitHub Account** - Create one at https://github.com/signup (free)
2. **Git Installed** - Download from https://git-scm.com/download
3. **Project Files** - You should have all your project files ready

---

## Step 1: Create a Repository on GitHub

### 1.1 Go to GitHub
- Open https://github.com
- Click **Sign In** (or Sign Up if you don't have an account)

### 1.2 Create a New Repository
- Click the **+** icon in the top right corner
- Select **New repository**
- Fill in the details:
  ```
  Repository name: sales-forecast-ai
  Description: AI-powered demand forecasting web application
  Visibility: Public (for exhibition purposes)
  Initialize repository: NO (uncheck "Add a README")
  ```
- Click **Create repository**

### 1.3 Copy the Repository URL
- You'll see a page with your repository URL
- Copy the URL (looks like: `https://github.com/your-username/sales-forecast-ai.git`)

---

## Step 2: Setup Git on Your Computer

### 2.1 Open Terminal/Command Prompt
**Windows Users**:
- Press `Win + R`, type `cmd`, press Enter
- Or search for "Command Prompt"

**Mac/Linux Users**:
- Press `Ctrl + Alt + T` (Linux) or open Terminal (Mac)

### 2.2 Configure Git (First Time Only)
Run these commands to set your identity:

```bash
git config --global user.name "Your Full Name"
git config --global user.email "your-email@example.com"
```

Example:
```bash
git config --global user.name "Harshvardhan"
git config --global user.email "harshvardhan@example.com"
```

---

## Step 3: Initialize Git in Your Project

### 3.1 Navigate to Your Project Folder

**Windows**:
```bash
cd path\to\your\sales-forecast-ai
```

**Mac/Linux**:
```bash
cd path/to/your/sales-forecast-ai
```

Example (Windows):
```bash
cd C:\Users\YourName\Desktop\sales-forecast-ai
```

### 3.2 Initialize a Git Repository
```bash
git init
```

### 3.3 Add All Project Files
```bash
git add .
```

### 3.4 Create First Commit
```bash
git commit -m "Initial commit: Sales Forecast AI project"
```

---

## Step 4: Connect to GitHub Repository

### 4.1 Add Remote Repository
Replace `REPOSITORY_URL` with the URL you copied earlier:

```bash
git remote add origin https://github.com/your-username/sales-forecast-ai.git
```

### 4.2 Verify Connection
```bash
git remote -v
```

You should see:
```
origin  https://github.com/your-username/sales-forecast-ai.git (fetch)
origin  https://github.com/your-username/sales-forecast-ai.git (push)
```

---

## Step 5: Push to GitHub

### 5.1 Push Your Code
```bash
git branch -M main
git push -u origin main
```

### 5.2 Enter GitHub Credentials
- If prompted for username: Enter your GitHub username
- If prompted for password: Create a **Personal Access Token** (not your password)

#### How to Create a Personal Access Token:

1. Go to GitHub Settings: https://github.com/settings/tokens
2. Click **Generate new token** → **Generate new token (classic)**
3. Fill in:
   - **Note**: "GitHub Upload Token"
   - **Expiration**: 90 days
   - **Select scopes**: Check `repo` (Full control of private repositories)
4. Click **Generate token**
5. **Copy the token** (you won't see it again!)
6. Use this token as your "password" when Git asks for it

---

## Step 6: Verify Upload

### 6.1 Check GitHub
- Go to your repository URL: `https://github.com/your-username/sales-forecast-ai`
- You should see all your project files listed!

### 6.2 Verify File Structure
Look for these main folders:
```
sales-forecast-ai/
├── app/
├── components/
├── lib/
├── public/
├── python_backend/
├── package.json
├── README.md
└── [other files]
```

---

## Step 7: Create a Professional README.md

GitHub automatically displays `README.md` on your repository homepage. Create a professional one:

### 7.1 Create README.md in Your Project Root
Create a file named `README.md` with this content:

```markdown
# Sales Forecast AI

AI-powered demand forecasting application using multiple machine learning models.

## Features

- Multiple forecasting models (ARIMA, Prophet, Ensemble)
- Interactive dashboard with real-time visualizations
- AI chat assistant for insights
- Business impact calculator
- Support for 18+ pre-loaded company datasets
- Drag-and-drop CSV upload

## Tech Stack

**Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, Recharts
**Backend**: Next.js API Routes
**Optional ML**: FastAPI, Prophet, ARIMA (Python)

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
# http://localhost:3000
```

## Project Team

- Harshvardhan (24BCE10079)
- Smaran (24BCE10035)
- Parth (24BCE10528)
- Saswat (24BCE10017)
- Devang (24BCE11332)

## License

MIT License - See LICENSE file for details
```

### 7.2 Push README to GitHub

```bash
git add README.md
git commit -m "Add comprehensive README"
git push
```

---

## Step 8: Make Additional Commits (When You Update Code)

Whenever you make changes to your project:

```bash
# 1. Check what changed
git status

# 2. Add changes
git add .

# 3. Commit with descriptive message
git commit -m "Fix: Improve CSV parsing error handling"

# 4. Push to GitHub
git push
```

### Good Commit Messages
- ✅ "Add AI chat functionality"
- ✅ "Fix: Resolve theme toggle hydration issue"
- ✅ "Improve: Add scrollable company selector"
- ❌ "update" (too vague)
- ❌ "test" (not descriptive)

---

## Useful Git Commands

### View Commit History
```bash
git log --oneline
```

### See What Changed
```bash
git status
```

### Undo Last Commit (Before Pushing)
```bash
git reset --soft HEAD~1
```

### Check Remote Connection
```bash
git remote -v
```

### Update from Latest Remote
```bash
git pull origin main
```

---

## Troubleshooting

### Problem: "Permission denied (publickey)"

**Solution**: 
- Generate SSH key instead of using HTTPS
- Or create a Personal Access Token (see Step 5.2)

### Problem: "fatal: not a git repository"

**Solution**:
```bash
git init
```

### Problem: "branch 'main' does not exist"

**Solution**:
```bash
git branch -M main
git push -u origin main
```

### Problem: Cannot see files on GitHub after pushing

**Solution**:
1. Refresh your GitHub page
2. Check `git log` to confirm push was successful
3. Verify `.gitignore` isn't hiding your files

---

## What to Include in Your Repository

### ✅ Include
- All source code files
- `package.json` and `package-lock.json`
- Configuration files (`.env.example`, `next.config.js`)
- README and documentation
- `.gitignore` file

### ❌ Exclude (Add to .gitignore)
- `node_modules/` (dependencies, regenerated on `npm install`)
- `.env` files (sensitive data)
- `.next/` build directory
- `dist/` or `build/` directories

---

## Showcasing Your Project on GitHub

### 1. Add Project Description
- Go to **Settings** → **General**
- Add "Description": "AI-powered sales forecasting web application"
- Add "Website": Your deployed URL (if using Vercel)
- Add "Topics": `machine-learning`, `forecasting`, `next-js`, `react`, `python`

### 2. Add a LICENSE
- Click **Add license**
- Select **MIT License**
- Commit the LICENSE file

### 3. Create Documentation
Add these files to your repository:
- `PROJECT_EXHIBITION.md` - Comprehensive project overview
- `INSTALLATION.md` - Setup instructions
- `FEATURES.md` - Detailed feature list
- `TECH_STACK.md` - Technology breakdown

### 4. Add Badges
Add to your README to showcase your tech stack:

```markdown
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-blue)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
```

---

## Deploy to Vercel (From GitHub)

Once your code is on GitHub, deploy it to Vercel:

### 1. Go to Vercel
- Visit https://vercel.com
- Click **Sign Up** (or Sign In)

### 2. Import Project
- Click **Add New** → **Project**
- Select **Import Git Repository**
- Paste your GitHub repository URL
- Click **Import**

### 3. Configure Project
- Framework Preset: **Next.js**
- Leave other settings as default
- Click **Deploy**

Your project will be live in minutes at a URL like:
```
https://sales-forecast-ai.vercel.app
```

---

## Final Checklist for Exhibition

Before presenting to faculty:

- [ ] Project uploaded to GitHub
- [ ] All code is visible in GitHub repository
- [ ] README.md is comprehensive and professional
- [ ] PROJECT_EXHIBITION.md is complete
- [ ] Technology stack clearly documented
- [ ] Team members credited
- [ ] Project deployed on Vercel (optional but impressive)
- [ ] GitHub link works and shows all files
- [ ] No sensitive data exposed (no API keys in code)

---

## Quick Reference

| Action | Command |
|--------|---------|
| Initialize repo | `git init` |
| Add all files | `git add .` |
| Commit | `git commit -m "message"` |
| Add remote | `git remote add origin URL` |
| Push to GitHub | `git push -u origin main` |
| Check status | `git status` |
| View history | `git log --oneline` |
| Pull updates | `git pull origin main` |

---

## Support

If you encounter issues:

1. Check git status: `git status`
2. Review git log: `git log --oneline`
3. Check GitHub issues documentation
4. Search GitHub help: https://help.github.com

---

## Congratulations! 🎉

Your project is now on GitHub and ready to showcase to your faculty for the exhibition!

Share your GitHub link: `https://github.com/your-username/sales-forecast-ai`
