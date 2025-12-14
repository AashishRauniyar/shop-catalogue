# Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Setup
- [ ] Create Supabase project
- [ ] Copy Supabase URL and anon key
- [ ] Update `.env` with actual values
- [ ] Test database connection locally

### 2. Database Migration
```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref YOUR_PROJECT_REF

# Apply migrations
supabase db push
```

### 3. Test Build Locally
```bash
# Check for TypeScript errors
pnpm typecheck

# Check for linting issues
pnpm lint

# Test production build
pnpm build

# Preview production build
pnpm preview
```

### 4. Create Admin Account
- After deployment, visit your site
- You'll see the signup form for the first admin
- Create your admin account
- The site will automatically switch to login-only mode

## Deployment Options

### Option A: Vercel (Recommended)

1. **Connect GitHub**
   - Push your code to GitHub
   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository

2. **Environment Variables**
   Add these in Vercel dashboard:
   ```
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Deploy**
   - Vercel will automatically build and deploy
   - Your site will be live in minutes

### Option B: Netlify

1. **Build and Deploy**
   ```bash
   pnpm build
   ```

2. **Upload**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repo

3. **Environment Variables**
   Add in Netlify dashboard under "Site settings" > "Environment variables"

### Option C: Manual/Custom Server

1. **Build**
   ```bash
   pnpm build
   ```

2. **Upload**
   - Upload everything in the `dist` folder to your web server
   - Ensure your server serves `index.html` for all routes (SPA routing)

3. **Server Configuration**
   For Apache, add this `.htaccess` in your web root:
   ```apache
   RewriteEngine On
   RewriteBase /
   RewriteRule ^index\.html$ - [L]
   RewriteCond %{REQUEST_FILENAME} !-f
   RewriteCond %{REQUEST_FILENAME} !-d
   RewriteRule . /index.html [L]
   ```

## Post-Deployment Steps

### 1. Verify Deployment
- [ ] Site loads correctly
- [ ] Admin signup form appears (first time)
- [ ] Database connection works
- [ ] Images upload correctly

### 2. Create Admin Account
- [ ] Complete admin registration
- [ ] Verify email (if enabled)
- [ ] Log in successfully
- [ ] Access admin panel

### 3. Test Core Features
- [ ] Create product categories
- [ ] Add products with images
- [ ] View public product catalog
- [ ] Edit/delete products

### 4. Security Verification
- [ ] Only admin can access management features
- [ ] Public users can view products
- [ ] Signup form no longer appears after admin creation

## Troubleshooting

### Common Issues

**Build Errors**
- Run `pnpm typecheck` to find TypeScript issues
- Run `pnpm lint` to find code style issues

**Environment Variables Not Working**
- Ensure variables start with `VITE_`
- Rebuild after adding environment variables
- Check browser developer tools for actual values

**Database Connection Issues**
- Verify Supabase URL and key are correct
- Check Supabase project is not paused
- Verify RLS policies are applied correctly

**Authentication Issues**
- Check Supabase Auth settings
- Verify email confirmation settings match your needs
- Check browser console for auth errors

### Getting Help
- Check browser developer tools console
- Review Supabase logs
- Verify environment variables in deployment platform

## Production Tips

1. **Performance**
   - Images are automatically optimized by Vite
   - Consider using Supabase storage for better image optimization

2. **Security**
   - RLS policies ensure data security
   - Admin access is protected by Supabase Auth
   - No sensitive data in frontend code

3. **Monitoring**
   - Use Vercel/Netlify analytics for traffic monitoring
   - Monitor Supabase usage in dashboard
   - Set up error tracking if needed