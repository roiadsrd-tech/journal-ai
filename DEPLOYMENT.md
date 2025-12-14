# Deployment Guide for Journal AI

Your app is now configured for deployment! Here's what to do next:

## Quick Start (5 minutes)

### Step 1: Set Up Database

Choose **ONE** option:

#### Option A: Vercel Postgres (Recommended - Easiest)
1. Go to [vercel.com](https://vercel.com) and sign up
2. Create a new project (don't deploy yet)
3. Go to Storage tab → Create Database → Postgres
4. Copy the connection string shown

#### Option B: Neon (More Storage)
1. Go to [neon.tech](https://neon.tech) and sign up
2. Create a new project
3. Copy the connection string (format: `postgresql://user:pass@host/db`)

### Step 2: Deploy to Vercel

#### Via GitHub (Recommended):

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Ready for deployment"

# Create GitHub repo and push
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/journal-ai.git
git push -u origin main
```

Then:
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repository
3. Add these environment variables in Vercel settings:
   - `DATABASE_URL` = your database connection string
   - `OPENAI_API_KEY` = your OpenAI API key
   - `NEXTAUTH_SECRET` = generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL` = `https://your-app-name.vercel.app`
4. Click Deploy!

#### Via Vercel CLI:

```bash
npm i -g vercel
vercel login
vercel
```

Then add environment variables in the Vercel dashboard.

### Step 3: Initialize Database

After deployment, run this once:

```bash
# Install Vercel CLI if not already
npm i -g vercel

# Link to your project
vercel link

# Run database migration
vercel env pull .env.local
npx prisma db push
npx prisma db seed  # Optional: add sample data
```

## Your app will be live at: `https://your-project-name.vercel.app`

---

## What Changed?

✅ Database: SQLite → PostgreSQL (required for serverless)
✅ Added: `.env.example` template
✅ Added: `vercel.json` configuration
✅ Updated: `.gitignore` to exclude sensitive files
✅ Updated: `package.json` with postinstall script
✅ Updated: `prisma/schema.prisma` for PostgreSQL

**No visual or functional changes were made to your app!**

---

## Troubleshooting

**Build fails with "Prisma Client not generated"**
- The `postinstall` script should handle this automatically

**Database connection fails**
- Check that `DATABASE_URL` is set correctly in Vercel environment variables
- Ensure connection string includes `?sslmode=require` for PostgreSQL

**App works locally but not in production**
- Make sure all environment variables are set in Vercel dashboard
- Check Vercel deployment logs for specific errors

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Prisma Docs: https://www.prisma.io/docs
- Neon Docs: https://neon.tech/docs
