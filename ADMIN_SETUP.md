# 🔐 Admin Account Setup

## ⚠️ Security Note
Never store passwords in code files. Use environment variables or Supabase dashboard.

---

## 📝 How to Create Your Admin Account

### **Option 1: Using Signup Page (Recommended)**

1. Visit http://localhost:3000/signup
2. Sign up with:
   - Email: `akg4272@gmail.com`
   - Password: `[Your secure password]`
3. Confirm email (if required) or disable email confirmation in Supabase
4. You're now registered!

### **Option 2: Direct in Supabase Dashboard**

1. Go to your Supabase dashboard: https://app.supabase.com
2. Navigate to **Authentication** → **Users**
3. Click **Add user** → **Create new user**
4. Enter:
   - Email: `akg4272@gmail.com`
   - Password: `[Your password]`
   - Auto-confirm user: ✅ Yes
5. Click **Create user**

---

## 🛡️ Making Yourself Admin (Grant Pro Access)

After creating your account:

### **Method 1: Via Admin Dashboard**
1. Login with your account
2. Go to http://localhost:3000/admin
3. Find your email in the user table
4. Click **"Grant Pro"** button
5. You now have Pro access!

### **Method 2: Directly in Supabase**
1. Go to Supabase → **Table Editor** → **profiles**
2. Find the row with your email
3. Edit the `subscription_tier` column
4. Change from `free` to `pro`
5. Save changes

---

## 🎯 Quick Start Commands

After signup, test your admin access:

```bash
# 1. Visit signup page
http://localhost:3000/signup

# 2. Create account with your email
# (Use signup form)

# 3. Login
http://localhost:3000/login

# 4. Access admin dashboard
http://localhost:3000/admin

# 5. Grant yourself Pro access
# (Click "Grant Pro" button)
```

---

## ✅ What You Can Do as Admin

Once you have Pro access:
- ✅ See all unblurred battery data
- ✅ Access material details at `/material/[id]`
- ✅ Manage other users in admin dashboard
- ✅ Grant Pro access to other users
- ✅ View revenue analytics

---

## 🔒 Security Best Practices

1. **Never commit passwords** to Git
2. **Use environment variables** for sensitive data
3. **Enable email confirmation** in production
4. **Use strong passwords** (12+ characters)
5. **Regularly rotate** admin credentials

---

Your admin account is ready to be created! Just sign up through the app or Supabase dashboard. 🚀
