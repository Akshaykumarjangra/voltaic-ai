# Voltaic-AI Deployment Guide

Complete guide for deploying Voltaic-AI to production.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Supabase Setup](#supabase-setup)
3. [Vercel Deployment](#vercel-deployment)
4. [Environment Variables](#environment-variables)
5. [Post-Deployment](#post-deployment)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before deploying, ensure you have:

- ✅ Supabase account (free tier works)
- ✅ Vercel account (free tier works)
- ✅ Razorpay account for payments
- ✅ Domain name (optional, Vercel provides free subdomain)
- ✅ Git repository (GitHub, GitLab, or Bitbucket)

---

## Supabase Setup

### Step 1: Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Choose organization
4. Set project name: `voltaic-ai`
5. Set database password (save this!)
6. Choose region closest to your users
7. Click "Create new project"

### Step 2: Execute Database Schema

1. Wait for project to finish setting up
2. Go to **SQL Editor** in left sidebar
3. Click "New Query"
4. Copy entire contents of `supabase/schema.sql`
5. Paste into editor
6. **IMPORTANT**: Update admin email on line 50:
   ```sql
   'your-actual-admin-email@gmail.com'
   ```
7. Click "Run" or press `Ctrl+Enter`
8. Verify success - should see "Success. No rows returned"

### Step 3: Get API Keys

1. Go to **Settings** → **API** in left sidebar
2. Copy these values:
   - **Project URL** (e.g., `https://xxx.supabase.co`)
   - **anon public key** (long string starting with `eyJ...`)
3. Save these for environment variables

### Step 4: Configure Email (Optional but Recommended)

1. Go to **Authentication** → **Email Templates**
2. Customize "Confirm signup" template
3. Customize "Reset password" template
4. Go to **Settings** → **Auth**
5. Set **Site URL** to your production domain
6. Add redirect URLs for password reset

---

## Vercel Deployment

### Step 1: Prepare Repository

```bash
# Initialize git if not already done
git init

# Add all files
git add .

# Commit
git commit -m "feat: initial commit - Voltaic-AI v1.0.0"

# Create GitHub repository and push
git remote add origin https://github.com/your-username/voltaic-ai.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Configure project:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

5. **Add Environment Variables** (see below)
6. Click "Deploy"

### Step 3: Wait for Deployment

- First deployment takes 2-5 minutes
- Vercel will provide a URL like `voltaic-ai.vercel.app`
- You can add custom domain later

---

## Environment Variables

Add these in Vercel Dashboard → Settings → Environment Variables:

### Required Variables

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...your-anon-key

# Application URL
NEXT_PUBLIC_APP_URL=https://your-domain.com

# Admin Configuration
ADMIN_EMAIL=your-admin-email@gmail.com

# Razorpay (Get from dashboard.razorpay.com)
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_your_key_id
```

### Optional Variables

```bash
# For data processing (if running extract_physics.py)
GEMINI_API_KEY=your-gemini-api-key

# For future email integration
SENDGRID_API_KEY=your-sendgrid-key
```

### Setting Variables in Vercel

1. Go to project → **Settings** → **Environment Variables**
2. For each variable:
   - Enter **Name** (e.g., `NEXT_PUBLIC_SUPABASE_URL`)
   - Enter **Value**
   - Select environments: **Production**, **Preview**, **Development**
   - Click "Add"

---

## Post-Deployment

### Step 1: Update Supabase Settings

1. Go to Supabase → **Authentication** → **URL Configuration**
2. Set **Site URL**: `https://your-domain.vercel.app`
3. Add **Redirect URLs**:
   - `https://your-domain.vercel.app/auth/callback`
   - `https://your-domain.vercel.app/reset-password`

### Step 2: Create Admin Account

```bash
# Option 1: Via signup page
1. Go to https://your-domain.vercel.app/signup
2. Sign up with admin email (from ADMIN_EMAIL env var)
3. Check email and confirm
4. You now have admin access at /admin

# Option 2: Via Supabase Dashboard
1. Go to Supabase → Authentication → Users
2. Click "Add user"
3. Enter admin email and password
4. Go to Database → Table Editor → profiles
5. Find your user and set subscription_tier to 'pro'
```

### Step 3: Test Everything

Visit your deployed site and test:

- ✅ Homepage loads
- ✅ Database page shows materials
- ✅ Signup works
- ✅ Login works
- ✅ Profile page accessible
- ✅ Admin dashboard works (if admin)
- ✅ Password reset flow
- ✅ Payment integration (test mode)
- ✅ Material detail pages
- ✅ Search functionality

### Step 4: Configure Razorpay

1. Go to [dashboard.razorpay.com](https://dashboard.razorpay.com)
2. Switch to **Live Mode** (top left)
3. Go to **Settings** → **API Keys**
4. Generate live keys
5. Update `NEXT_PUBLIC_RAZORPAY_KEY_ID` in Vercel
6. **Important**: Set up webhook for payment verification
   - Go to **Webhooks**
   - Add endpoint: `https://your-domain.vercel.app/api/webhooks/razorpay`
   - Select events: `payment.captured`, `payment.failed`
   - Save webhook secret

### Step 5: Custom Domain (Optional)

1. Go to Vercel → Project → **Settings** → **Domains**
2. Click "Add"
3. Enter your domain (e.g., `voltaic-ai.com`)
4. Follow DNS configuration instructions
5. Update `NEXT_PUBLIC_APP_URL` environment variable
6. Update Supabase redirect URLs

---

## Production Checklist

Before going live:

### Security
- [ ] All API keys are in environment variables
- [ ] Admin email is correct in schema.sql
- [ ] RLS policies are active in Supabase
- [ ] HTTPS is enabled (automatic with Vercel)
- [ ] Rate limiting considered for API routes

### Functionality
- [ ] Signup/login works
- [ ] Email confirmation works
- [ ] Password reset works
- [ ] Profile updates work
- [ ] Payment flow works (test with Razorpay test mode first)
- [ ] Admin dashboard accessible
- [ ] Material search works
- [ ] LCA scoring displays correctly

### Performance
- [ ] Build completes without errors
- [ ] Lighthouse score > 90
- [ ] Images optimized
- [ ] Database indexes created
- [ ] No console.errors in production

### Content
- [ ] database.json uploaded (if not in git)
- [ ] Blog posts reviewed
- [ ] Pricing page accurate
- [ ] Contact information updated
- [ ] Social links updated

### Legal
- [ ] Privacy policy created
- [ ] Terms of service created
- [ ] Cookie consent (if collecting analytics)
- [ ] GDPR compliance (if EU users)

---

## Monitoring & Maintenance

### Vercel Analytics

1. Go to project → **Analytics** tab
2. Enable Vercel Analytics (free)
3. Monitor visitor stats

### Error Tracking

Consider integrating:
- **Sentry** for error tracking
- **LogRocket** for session replay
- **Google Analytics** for traffic

### Database Backups

1. Go to Supabase → **Database** → **Backups**
2. Enable automatic daily backups
3. Test restore process

### Update Workflow

```bash
# Make changes locally
git checkout -b feature/my-feature

# Test locally
npm run dev

# Commit and push
git add .
git commit -m "feat: add feature"
git push origin feature/my-feature

# Merge to main via PR
# Vercel auto-deploys on main branch push
```

---

## Troubleshooting

### Build Errors

**Error**: "Module not found"
```bash
# Solution: Install missing dependency
npm install <package-name>
git push
```

**Error**: "Environment variable not defined"
```bash
# Solution: Add in Vercel dashboard
# Settings → Environment Variables
```

### Database Connection Issues

**Error**: "Failed to fetch"
```bash
# Check:
1. NEXT_PUBLIC_SUPABASE_URL is correct
2. NEXT_PUBLIC_SUPABASE_ANON_KEY is correct
3. Supabase project is not paused
4. RLS policies allow access
```

### Authentication Not Working

```bash
# Check:
1. Site URL matches deployment URL in Supabase
2. Redirect URLs are configured
3. Email confirmation is optional (Settings → Auth)
4. User exists in auth.users table
```

### Payment Integration Issues

```bash
# Check:
1. Using correct Razorpay key (test vs live)
2. Webhook configured correctly
3. Payment ID being saved to database
4. Admin approving payments if needed
```

---

## Scaling Considerations

As your app grows:

### Database
- Monitor query performance
- Add indexes for frequently queried fields
- Consider upgrading Supabase plan
- Enable read replicas if needed

### Hosting
- Vercel Pro for better performance
- Enable Edge Functions for faster responses
- Consider CDN for static assets

### Caching
- Implement Redis for session caching
- Use ISR for material pages
- Cache database.json in memory

---

## Support

If you encounter issues:

1. Check [troubleshooting](#troubleshooting) above
2. Review [Vercel docs](https://vercel.com/docs)
3. Review [Supabase docs](https://supabase.com/docs)
4. Check GitHub issues
5. Contact support@voltaic-ai.com

---

## Quick Command Reference

```bash
# Local development
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Deploy to Vercel (manual)
vercel --prod

# Check for errors
npm run lint

# Update dependencies
npm update

# Database schema changes
# 1. Update supabase/schema.sql
# 2. Run in Supabase SQL Editor
```

---

**Deployment completed?** 🎉

Your Voltaic-AI platform should now be live!

Visit your URL and start accepting users!

---

*Last updated: 2026-01-19*
