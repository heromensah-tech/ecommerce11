# GitHub Deployment Guide

Your project is ready to be pushed to GitHub! Follow these steps:

## Step 1: Create a GitHub Repository

1. Go to [GitHub](https://github.com) and log in to your account
2. Click the **+** icon in the top-right corner and select **New repository**
3. Name your repository: `ecommerce11` or `ohemaa-styles`
4. Add a description: "Premium e-commerce site for Ghanaian businesses"
5. Choose **Public** (visible to everyone) or **Private** (only you can access)
6. Do NOT initialize with README (we already have one)
7. Click **Create repository**

## Step 2: Connect Local Repository to GitHub

Copy and paste these commands in PowerShell (one at a time):

```powershell
cd c:\Users\HERO\OneDrive\Desktop\ecommerce11
```

Replace `YOUR_USERNAME` and `REPO_NAME` with your GitHub username and repository name:

```powershell
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

Example:
```powershell
git remote add origin https://github.com/johndoe/ecommerce11.git
```

## Step 3: Push to GitHub

```powershell
git branch -M main
git push -u origin main
```

You may be prompted to enter your GitHub credentials:
- **Username**: Your GitHub username
- **Password**: Your personal access token (not your GitHub password)

### Creating a Personal Access Token (if needed):

1. Go to GitHub Settings → Developer settings → Personal access tokens
2. Click "Generate new token"
3. Give it a name like "git-push"
4. Select scopes: `repo` (full control of private repositories)
5. Click "Generate token" and copy it
6. Use this token as your password when Git prompts

## Step 4: Verify Deployment

After pushing, visit:
```
https://github.com/YOUR_USERNAME/REPO_NAME
```

You should see all your files uploaded!

## Deploy Frontend to GitHub Pages (Free Hosting)

To make your site live on the web at `https://YOUR_USERNAME.github.io/REPO_NAME`:

1. Go to your GitHub repository settings
2. Scroll to **Pages** section
3. Under "Source", select **main** branch
4. Select **/ (root)** folder
5. Click **Save**

Wait 1-2 minutes, then your site will be live at:
```
https://YOUR_USERNAME.github.io/ecommerce11
```

## Making Updates

After making changes locally:

```powershell
git add .
git commit -m "Your change description"
git push
```

## Current Project Files Committed

✅ index.html - Main UI
✅ css/premium-styles.css - Premium styling  
✅ css/styles.css - Additional styles
✅ js/app.js - Main application logic
✅ js/api-client.js - API integration layer
✅ backend/server.js - Express.js API server
✅ backend/package.json - Node.js dependencies
✅ Documentation (README, QUICKSTART, etc.)
✅ Configuration files (.gitignore, etc.)

## Need Help?

Common issues:

**"fatal: The remote origin already exists"**
```powershell
git remote rm origin
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
```

**"Permission denied (publickey)"**
- Use HTTPS URL instead of SSH
- Or set up SSH keys on GitHub

**"main branch not found"**
```powershell
git branch -M main
git push -u origin main
```

Good luck! 🚀
