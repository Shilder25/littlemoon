# Little Moon - Vercel Deployment Guide

This project is ready for deployment on Vercel.

## Quick Deploy

### Option 1: Deploy from GitHub (Recommended)

1. Push your code to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will automatically detect the configuration
6. Click "Deploy"

### Option 2: Deploy with Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel
```

## Configuration

The project includes:
- **vercel.json**: Deployment configuration
- **Build Command**: `npm run build`
- **Output Directory**: `dist/public`
- **Framework**: Static (SPA)

## Features

✅ Optimized static build  
✅ Client-side routing configured  
✅ Asset caching headers  
✅ Production-ready

## Environment Variables

No environment variables are required for basic deployment. The site is fully static and client-side.

## Build Process

The build process:
1. Runs `npm install`
2. Executes `npm run build`
3. Outputs static files to `dist/public`
4. Deploys the static site

## Post-Deployment

After deployment, your Little Moon site will be live at:
- `https://your-project-name.vercel.app`

You can configure a custom domain in the Vercel dashboard.

## Troubleshooting

If the build fails:
1. Check that all dependencies are in `package.json`
2. Verify the build runs locally: `npm run build`
3. Check Vercel build logs for specific errors

## Performance

The site includes:
- Optimized images
- Cached assets (1 year)
- Minified CSS and JS
- Fast global CDN delivery via Vercel Edge Network
