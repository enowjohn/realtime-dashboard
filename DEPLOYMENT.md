# Deployment Guide

## 🚀 Quick Deployment (Recommended)

### Option 1: Vercel + Railway (Free)

#### Step 1: Deploy Server to Railway
1. Create Railway account at [railway.app](https://railway.app)
2. Connect your GitHub repository
3. Select `server/index.js` as root directory
4. Set environment variable: `PORT=8080`
5. Deploy - Railway will give you a URL like `your-app.railway.app`

#### Step 2: Deploy Frontend to Vercel
1. Create Vercel account at [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Set environment variable: `REACT_APP_WS_URL=wss://your-app.railway.app`
4. Deploy - Vercel will give you a URL

#### Step 3: Update WebSocket URL
In Railway, update your WebSocket server to accept WSS connections:

```javascript
// Add HTTPS/WSS support in server/index.js
const server = http.createServer();
const wss = new WebSocket.Server({ 
  server,
  path: '/ws' // Optional path
});
```

---

### Option 2: Netlify + Heroku

#### Deploy Server to Heroku
```bash
# Create Procfile
echo "web: npm run server" > Procfile

# Deploy
git add .
git commit -m "Deploy to Heroku"
heroku create your-app-name
git push heroku main
```

#### Deploy Frontend to Netlify
1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Set environment variable: `REACT_APP_WS_URL=wss://your-app.herokuapp.com`

---

### Option 3: Docker Deployment

#### Create Dockerfile
```dockerfile
# Frontend Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### Server Dockerfile
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY server/ ./server/
EXPOSE 8080
CMD ["node", "server/index.js"]
```

---

## 🔧 Production Configuration

### Environment Variables
```bash
# Frontend (.env)
REACT_APP_WS_URL=wss://your-server-url.com

# Server (.env)
PORT=8080
NODE_ENV=production
```

### HTTPS/WSS Configuration
For production, your WebSocket server needs HTTPS:

```javascript
// server/index.js - Production version
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('/path/to/private.key'),
  cert: fs.readFileSync('/path/to/certificate.crt')
};

const server = https.createServer(options);
const wss = new WebSocket.Server({ server });
```

---

## 📱 Mobile Considerations

### Performance Optimizations
- Enable gzip compression
- Use CDN for static assets
- Implement service workers for offline support
- Optimize bundle size with code splitting

### WebSocket Best Practices
- Handle connection drops gracefully
- Implement heartbeat/ping-pong
- Add rate limiting
- Use connection pooling

---

## 🔍 Testing Deployment

### Local Production Test
```bash
# Build for production
npm run build

# Serve built files locally
npx serve -s build -l 3000

# Test with production server
npm run server
```

### WebSocket Connection Test
```javascript
// Test in browser console
const ws = new WebSocket('wss://your-server-url.com');
ws.onopen = () => console.log('Connected!');
ws.onmessage = (e) => console.log('Data:', JSON.parse(e.data));
```

---

## 🚨 Common Issues

### CORS Issues
Add CORS headers to server:
```javascript
const wss = new WebSocket.Server({ 
  server,
  verifyClient: (info) => {
    // Allow all origins in development
    return true;
  }
});
```

### WebSocket Connection Fails
1. Check if server supports WSS (secure WebSocket)
2. Verify firewall settings
3. Check if port is open
4. Ensure correct URL protocol (wss:// for HTTPS sites)

### Build Errors
1. Clear node_modules and reinstall
2. Check Node.js version compatibility
3. Verify all dependencies are installed

---

## 📊 Monitoring

### Add Health Check Endpoint
```javascript
// server/index.js
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    connections: wss.clients.size,
    timestamp: new Date().toISOString()
  });
});
```

### Performance Monitoring
- Use Vercel Analytics for frontend
- Railway provides built-in monitoring
- Consider Sentry for error tracking
- Monitor WebSocket connection count

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        uses: railway-app/railway-action@v1
        with:
          api-token: ${{ secrets.RAILWAY_TOKEN }}
```

---

## 📈 Scaling Considerations

### When to Scale
- More than 1000 concurrent WebSocket connections
- High data update frequency
- Multiple chart types causing performance issues

### Scaling Solutions
- Use Redis for connection management
- Implement horizontal scaling with load balancers
- Consider WebSocket-as-a-Service providers
- Add database persistence for historical data
