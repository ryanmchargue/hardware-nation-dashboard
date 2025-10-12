# Deployment Guide

## Vercel Deployment (Recommended)

Vercel is the recommended platform for deploying Next.js applications, offering zero-configuration deployment.

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free tier available)
- Code pushed to a Git repository

### Steps

#### 1. Push to Git Repository
```bash
git init
git add .
git commit -m "Initial commit: HN-Content Hub Phase 1"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

#### 2. Deploy via Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your Git repository
4. Vercel auto-detects Next.js - no configuration needed
5. Click "Deploy"

#### 3. Deploy via Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd /path/to/hardware-nation-dashboard
vercel

# Follow prompts
```

### Environment Variables
Currently, the app uses localStorage and has no environment variables. For Phase 2:

```env
# Phase 2 - Add these in Vercel Dashboard
NOTION_API_KEY=your_notion_key
DATABASE_URL=your_database_url
NEXTAUTH_SECRET=your_secret
NEXTAUTH_URL=https://your-domain.vercel.app
```

### Custom Domain
1. Go to Vercel project settings
2. Navigate to "Domains"
3. Add your custom domain: `content.hardwarenation.com`
4. Update DNS records as instructed

### Build Configuration
No special configuration needed. Vercel automatically:
- Runs `npm run build`
- Optimizes images
- Handles serverless functions
- Enables edge runtime

---

## Alternative: Self-Hosted (VPS/Cloud)

### Prerequisites
- Linux server (Ubuntu 22.04+ recommended)
- Node.js 20+ installed
- PM2 for process management
- Nginx for reverse proxy

### Steps

#### 1. Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install nginx -y
```

#### 2. Deploy Application
```bash
# Clone repository
cd /var/www
git clone YOUR_REPO_URL hardware-nation-dashboard
cd hardware-nation-dashboard

# Install dependencies
npm install

# Build production
npm run build

# Start with PM2
pm2 start npm --name "hn-content-hub" -- start
pm2 save
pm2 startup
```

#### 3. Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/hn-content-hub
```

Add configuration:
```nginx
server {
    listen 80;
    server_name content.hardwarenation.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/hn-content-hub /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 4. SSL Certificate (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d content.hardwarenation.com
```

---

## Docker Deployment

### Dockerfile
Create `Dockerfile` in project root:

```dockerfile
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM node:20-alpine AS runner

WORKDIR /app

ENV NODE_ENV production

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3000

CMD ["npm", "start"]
```

### Build and Run
```bash
# Build image
docker build -t hn-content-hub .

# Run container
docker run -d -p 3000:3000 --name hn-content-hub hn-content-hub
```

### Docker Compose
Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

Run:
```bash
docker-compose up -d
```

---

## Performance Optimization

### 1. Enable Caching
In `next.config.ts`:
```typescript
const nextConfig = {
  experimental: {
    optimizeCss: true,
  },
  compress: true,
  poweredByHeader: false,
};
```

### 2. Image Optimization
When adding images, use Next.js Image:
```tsx
import Image from 'next/image';

<Image 
  src="/image.jpg" 
  alt="Description"
  width={800}
  height={600}
  priority // for above-fold images
/>
```

### 3. Font Optimization
Already implemented with Google Fonts (Inter).

---

## Security Considerations

### Phase 1 (Current)
- No authentication (internal tool)
- Data stored in browser localStorage
- No backend API

### Phase 2 (Future)
- Add NextAuth.js for authentication
- Implement team member access control
- Use environment variables for API keys
- Add CORS protection
- Implement rate limiting
- Add CSP headers

### Recommended Headers
Add to `next.config.ts`:
```typescript
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },
};
```

---

## Monitoring

### Vercel Analytics (Built-in)
Already included with Vercel deployment.

### Custom Analytics
For Phase 2, consider:
- Posthog (product analytics)
- Sentry (error tracking)
- LogRocket (session replay)

---

## Backup Strategy

### Phase 1 (localStorage)
Users should manually export their data periodically.

### Phase 2 (Database)
- Daily automated backups
- Point-in-time recovery
- Backup retention: 30 days

---

## Rollback Procedure

### Vercel
1. Go to project dashboard
2. Navigate to "Deployments"
3. Find previous successful deployment
4. Click "..." → "Promote to Production"

### Self-Hosted
```bash
# Via PM2
pm2 stop hn-content-hub
cd /var/www/hardware-nation-dashboard
git checkout PREVIOUS_COMMIT_HASH
npm install
npm run build
pm2 restart hn-content-hub
```

---

## Post-Deployment Checklist

- [ ] Application loads successfully
- [ ] All navigation links work
- [ ] Forms submit and save data
- [ ] Charts render correctly
- [ ] No console errors
- [ ] Mobile responsiveness verified
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Analytics tracking enabled
- [ ] Team members have access

---

## Support

For deployment issues:
- **Vercel**: [vercel.com/support](https://vercel.com/support)
- **Next.js**: [nextjs.org/docs](https://nextjs.org/docs)
- **Internal**: Contact Ryan McHargue

---

**Deployment Date**: October 12, 2025  
**Version**: 0.1.0 (Phase 1)

