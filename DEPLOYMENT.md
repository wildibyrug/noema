# NOEMA - Vercel Deployment Guide

## Prerequisites

1. **Vercel Account** - Sign up at [vercel.com](https://vercel.com)
2. **Git Repository** - Push your code to GitHub, GitLab, or Bitbucket
3. **Vercel CLI** (Optional) - For command-line deployment

## Deployment Methods

### Method 1: Deploy via Vercel Dashboard (Recommended)

1. **Push to Git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - NOEMA Intelligence Platform"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Click "Import Project"
   - Select your Git repository
   - Vercel will auto-detect Next.js

3. **Configure Build Settings:**
   - Framework Preset: **Next.js**
   - Build Command: `npm run build` (auto-detected)
   - Output Directory: `.next` (auto-detected)
   - Install Command: `npm install` (auto-detected)

4. **Environment Variables (if needed):**
   - Add any API keys or secrets in Vercel dashboard
   - Example: `NEXT_PUBLIC_API_URL`, `DATABASE_URL`, etc.

5. **Deploy:**
   - Click "Deploy"
   - Wait for build to complete (~2-5 minutes)
   - Your app will be live at `https://your-project.vercel.app`

### Method 2: Deploy via Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N** (first time)
   - What's your project's name? **noema**
   - In which directory is your code located? **./
**
   - Want to override settings? **N**

4. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

## Build Configuration

The project is configured with:
- **Framework:** Next.js 13.5.6
- **Node Version:** 18.x (recommended)
- **Build Command:** `next build`
- **Output:** `.next` directory
- **Region:** Singapore (sin1) - closest to your location

## Environment Variables

If your app needs environment variables, add them in Vercel:

1. Go to your project in Vercel Dashboard
2. Settings → Environment Variables
3. Add variables for all environments (Production, Preview, Development)

Example variables:
```
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
NEXT_PUBLIC_API_ENDPOINT=https://api.example.com
```

## Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS records as instructed
4. SSL certificate is automatically provisioned

## Automatic Deployments

Once connected to Git:
- **Push to main branch** → Deploys to production
- **Push to other branches** → Creates preview deployments
- **Pull requests** → Automatic preview URLs

## Performance Optimizations

Vercel automatically provides:
- ✅ Global CDN
- ✅ Edge caching
- ✅ Automatic HTTPS
- ✅ Image optimization
- ✅ Serverless functions
- ✅ Analytics (optional)

## Troubleshooting

### Build Fails

1. Check build logs in Vercel dashboard
2. Ensure `npm run build` works locally
3. Check for missing dependencies
4. Verify Node version compatibility

### Runtime Errors

1. Check Function Logs in Vercel dashboard
2. Verify environment variables are set
3. Check for API endpoint issues

### Slow Performance

1. Enable Vercel Analytics
2. Check bundle size: `npm run build` locally
3. Optimize images and assets
4. Use Next.js Image component

## Monitoring

1. **Vercel Analytics** - Enable in project settings
2. **Real-time Logs** - View in dashboard
3. **Deployment History** - Track all deployments

## Rollback

If deployment has issues:
1. Go to Deployments tab
2. Find previous working deployment
3. Click "Promote to Production"

## Support

- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Vercel Support: https://vercel.com/support

---

## Quick Deploy Checklist

- [ ] Code pushed to Git repository
- [ ] `npm run build` works locally
- [ ] No console errors in production build
- [ ] Environment variables documented
- [ ] Connected repository to Vercel
- [ ] Deployment successful
- [ ] Custom domain configured (optional)
- [ ] Analytics enabled (optional)

**Your NOEMA Intelligence Platform is ready for the world! 🚀**
