# 🔐 Supabase Authentication Setup Guide

## ✅ Current Status

Your Supabase is **configured** but needs the database schema to be executed.

**Environment Variables**: ✅ Set correctly in `.env.local`
**Client Code**: ✅ Auth integration complete
**Schema**: ⏳ Needs to be run in Supabase dashboard

---

## 📝 Step-by-Step Setup Instructions

### **1. Access Your Supabase Project**

Visit your Supabase dashboard:
```
https://app.supabase.com/project/bixlwgcugsvttqsffhuq
```

Or go to: https://app.supabase.com and select your project

---

### **2. Run the Database Schema**

1. **Navigate to SQL Editor**
   - Click "SQL Editor" in the left sidebar
   - Click "New query"

2. **Copy the Updated Schema**
   - Copy the entire contents of `supabase/schema.sql` (I just updated it)
   - Paste into the SQL editor

3. **Execute**
   - Click **RUN** button (or Ctrl/Cmd + Enter)
   - You should see "Success. No rows returned"

This creates:
- ✅ `profiles` table with columns: id, email, subscription_tier, razorpay_payment_id, last_sign_in_at, created_at
- ✅ Row Level Security (RLS) policies
- ✅ Automatic trigger to create profile on signup

---

### **3. Verify the Setup**

**Check the Profiles Table:**
1. Go to **Table Editor** → `profiles`
2. You should see the table structure (empty at first)

**Test Authentication:**
1. Go to **Authentication** → **Users**
2. Click **Add user** → **Create new user**
3. Enter a test email and password
4. Check **Table Editor** → `profiles` - you should see the user automatically added!

---

### **4. How the Auth Flow Works**

#### **User Signs Up:**
```
User fills signup form → Supabase creates auth.users entry → 
Trigger fires → Profile created in profiles table → User logged in
```

#### **User Logs In:**
```
User enters credentials → Supabase validates → 
Session cookie created → Redirected to /database
```

#### **Pro Access:**
Admins can manually grant Pro access in the Admin Dashboard:
- Go to `/admin` (when logged in)
- Click "Grant Pro" next to any user
- (You'll need to create the API route for this - see below)

---

### **5. Create the Pro Access API Route**

Create this file to enable the "Grant Pro" button:

**File: `app/api/admin/grant-pro/route.ts`**

```typescript
import { createServerSupabaseClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    const supabase = createServerSupabaseClient()
    
    // Check if user is authenticated
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get user_id from form data
    const formData = await request.formData()
    const userId = formData.get('user_id') as string

    // Update subscription tier
    const { error } = await supabase
        .from('profiles')
        .update({ subscription_tier: 'pro' })
        .eq('id', userId)

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Redirect back to admin dashboard
    return NextResponse.redirect(new URL('/admin', request.url))
}
```

---

### **6. Test the Complete Flow**

1. **Test Signup:**
   - Visit http://localhost:3000/signup
   - Create a new account
   - Check your email for confirmation (or disable email confirmation in Supabase → Authentication → Email Templates → Disable "Confirm signup")

2. **Test Login:**
   - Visit http://localhost:3000/login
   - Log in with your credentials
   - You should be redirected to `/database`

3. **Test Admin:**
   - Visit http://localhost:3000/admin
   - You should see your user in the table
   - Click "Grant Pro" to upgrade (once you create the API route)

4. **Test Pro Access:**
   - After being Pro, visit `/database`
   - Data should be unblurred
   - You can click through to material details

---

## 🔧 Optional: Disable Email Confirmation (for Testing)

To skip email verification during development:

1. Go to **Authentication** → **Providers** → **Email**
2. Disable **Confirm email**
3. Users can sign up and log in immediately

---

## 🚨 Common Issues & Fixes

### "User not found" error
- Check `.env.local` has correct Supabase URL and Anon Key
- Restart dev server: `npm run dev`

### "Profiles table doesn't exist"
- Run the SQL schema in Supabase dashboard

### "Grant Pro" doesn't work
- Create the API route: `app/api/admin/grant-pro/route.ts`

### Can't see user data in admin
- Make sure you've run the schema
- Check RLS policies are enabled

---

## 📊 Database Structure

**auth.users** (Managed by Supabase)
- id, email, created_at, last_sign_in_at, etc.

**public.profiles** (Your custom table)
- id → References auth.users
- email
- subscription_tier → 'free' or 'pro'
- razorpay_payment_id → For payment tracking
- last_sign_in_at
- created_at

---

## ✅ Next Steps

1. Run the SQL schema in Supabase dashboard
2. Create the `/api/admin/grant-pro` route
3. Test signup → login → admin flow
4. (Optional) Integrate Razorpay for automatic Pro upgrades

Your authentication system is ready to go! 🚀
