# Vercel Deployment Fix

## Issue: Permission Denied Error

The error `sh: line 1: /vercel/path0/node_modules/.bin/react-scripts: Permission denied` occurs because Vercel's build environment doesn't have execute permissions on the react-scripts binary.

## Solutions

### Solution 1: Update Vercel Configuration (Recommended)

Replace your `vercel.json` with this simplified version:

```json
{
  "version": 2,
  "framework": "create-react-app",
  "buildCommand": "CI=false npm run build",
  "outputDirectory": "build",
  "installCommand": "npm install --production=false",
  "env": {
    "REACT_APP_WS_URL": "wss://your-server-url.railway.app"
  }
}
```

### Solution 2: Use Vercel's Automatic Detection

Delete `vercel.json` entirely and let Vercel auto-detect Create React App.

### Solution 3: Fix Package.json Scripts

Update your package.json scripts section:

```json
{
  "scripts": {
    "start": "react-scripts start",
    "build": "CI=false react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject",
    "server": "node server/index.js",
    "postinstall": "chmod +x node_modules/.bin/react-scripts || true"
  }
}
```

### Solution 4: Alternative Build Command

Add this to your package.json:

```json
{
  "scripts": {
    "build": "npx react-scripts build"
  }
}
```

## Deployment Steps

### Step 1: Push Changes to GitHub
```bash
git add .
git commit -m "Fix Vercel deployment permissions"
git push origin main
```

### Step 2: Redeploy on Vercel
1. Go to your Vercel dashboard
2. Select your project
3. Click "Redeploy" or trigger a new deployment
4. Monitor the build logs

### Step 3: Set Environment Variables
In Vercel dashboard:
1. Go to Settings > Environment Variables
2. Add: `REACT_APP_WS_URL` = `wss://your-server-url.railway.app`

## Alternative: Use Netlify

If Vercel continues to have issues, try Netlify:

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variable: `REACT_APP_WS_URL`

## Troubleshooting

### If Build Still Fails:
1. Clear Vercel cache: Settings > Functions > Clear Cache
2. Check Node.js version compatibility (use Node 18.x)
3. Ensure all dependencies are in package.json
4. Verify no syntax errors in your code

### Common Issues:
- **Node version mismatch**: Add `.nvmrc` file with `18`
- **Missing dependencies**: Run `npm install` locally first
- **Build timeout**: Increase build timeout in Vercel settings

## Quick Fix Commands

```bash
# Fix permissions locally
npm install
chmod +x node_modules/.bin/react-scripts

# Test build locally
npm run build

# Deploy to Vercel
vercel --prod
```
