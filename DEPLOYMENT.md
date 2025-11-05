# Deployment Guide

This guide covers deploying the Advanced Freelance Portal to production.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Database Setup](#database-setup)
- [Environment Configuration](#environment-configuration)
- [Docker Deployment](#docker-deployment)
- [Cloud Platforms](#cloud-platforms)

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 16+ database
- Redis instance
- Domain name
- SSL certificate
- Cloud storage (AWS S3, CloudFlare R2, etc.)

## Backend Deployment

### Option 1: VPS/Server Deployment

1. **Install Dependencies**
```bash
cd apps/api
pnpm install --prod
pnpm build
```

2. **Setup PM2**
```bash
npm install -g pm2
pm2 start dist/main.js --name afp-api
pm2 save
pm2 startup
```

3. **Nginx Configuration**
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 2: Docker Deployment

```bash
cd apps/api
docker build -t afp-api .
docker run -d -p 3001:3001 --name afp-api afp-api
```

### Option 3: Platform-as-a-Service

#### Heroku
```bash
heroku create afp-api
heroku addons:create heroku-postgresql:hobby-dev
heroku addons:create heroku-redis:hobby-dev
git push heroku main
```

#### Railway
```bash
railway init
railway add postgresql
railway add redis
railway up
```

#### Render
1. Connect your GitHub repository
2. Select "Web Service"
3. Build Command: `cd apps/api && pnpm install && pnpm build`
4. Start Command: `cd apps/api && pnpm start:prod`

## Frontend Deployment

### Option 1: Vercel (Recommended)

```bash
cd apps/web
vercel --prod
```

Or connect your GitHub repository in Vercel dashboard.

**Build Settings:**
- Framework: Next.js
- Root Directory: `apps/web`
- Build Command: `pnpm build`
- Output Directory: `.next`

### Option 2: Netlify

```bash
cd apps/web
netlify deploy --prod
```

**Build Settings:**
- Base directory: `apps/web`
- Build command: `pnpm build`
- Publish directory: `.next`

### Option 3: VPS with Nginx

```bash
cd apps/web
pnpm build
pnpm start
```

**Nginx Configuration:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;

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

## Database Setup

### PostgreSQL

1. **Create Database**
```sql
CREATE DATABASE afp_db;
CREATE USER afp_user WITH ENCRYPTED PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE afp_db TO afp_user;
```

2. **Run Migrations**
```bash
cd apps/api
DATABASE_URL="postgresql://afp_user:your_password@host:5432/afp_db" pnpm prisma migrate deploy
```

### Managed Databases

- **Supabase**: Free PostgreSQL database
- **Neon**: Serverless PostgreSQL
- **Railway**: PostgreSQL with easy setup
- **AWS RDS**: Managed PostgreSQL

## Environment Configuration

### Backend Environment Variables

```env
# Production
NODE_ENV=production
PORT=3001

# Database
DATABASE_URL=postgresql://user:pass@host:5432/db

# Redis
REDIS_HOST=your-redis-host
REDIS_PORT=6379

# JWT
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRATION=7d
REFRESH_TOKEN_SECRET=your-refresh-secret-min-32-chars
REFRESH_TOKEN_EXPIRATION=30d

# OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-secret
GOOGLE_CALLBACK_URL=https://api.yourdomain.com/auth/google/callback

GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-secret
GITHUB_CALLBACK_URL=https://api.yourdomain.com/auth/github/callback

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PUBLISHABLE_KEY=pk_live_...

# Email
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=your-sendgrid-api-key
SMTP_FROM=noreply@yourdomain.com

# File Storage (AWS S3)
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_S3_BUCKET=afp-uploads
AWS_REGION=us-east-1

# URLs
API_URL=https://api.yourdomain.com
WEB_URL=https://yourdomain.com
```

### Frontend Environment Variables

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
NEXT_PUBLIC_WS_URL=wss://api.yourdomain.com
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...

NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-nextauth-secret-min-32-chars
```

## Docker Deployment

### Full Stack with Docker Compose

```yaml
# docker-compose.prod.yml
version: '3.8'

services:
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: afp_db
      POSTGRES_USER: afp_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    restart: unless-stopped

  api:
    build:
      context: .
      dockerfile: apps/api/Dockerfile
    environment:
      DATABASE_URL: postgresql://afp_user:${DB_PASSWORD}@postgres:5432/afp_db
      REDIS_HOST: redis
    depends_on:
      - postgres
      - redis
    ports:
      - "3001:3001"
    restart: unless-stopped

  web:
    build:
      context: .
      dockerfile: apps/web/Dockerfile
    environment:
      NEXT_PUBLIC_API_URL: https://api.yourdomain.com/api/v1
    ports:
      - "3000:3000"
    restart: unless-stopped

volumes:
  postgres_data:
```

**Deploy:**
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## Cloud Platforms

### AWS Deployment

1. **Backend**: Deploy to AWS ECS/Fargate or EC2
2. **Frontend**: Deploy to AWS Amplify or S3 + CloudFront
3. **Database**: AWS RDS PostgreSQL
4. **Cache**: AWS ElastiCache Redis
5. **Storage**: AWS S3

### Google Cloud Platform

1. **Backend**: Cloud Run or GKE
2. **Frontend**: Firebase Hosting or Cloud Run
3. **Database**: Cloud SQL PostgreSQL
4. **Cache**: Memorystore Redis
5. **Storage**: Cloud Storage

### Microsoft Azure

1. **Backend**: Azure App Service or Container Instances
2. **Frontend**: Azure Static Web Apps
3. **Database**: Azure Database for PostgreSQL
4. **Cache**: Azure Cache for Redis
5. **Storage**: Azure Blob Storage

## SSL/TLS Setup

### Using Let's Encrypt with Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com -d api.yourdomain.com
sudo certbot renew --dry-run
```

## Monitoring & Logging

### Recommended Tools

- **Application Monitoring**: Sentry, DataDog, New Relic
- **Logging**: LogRocket, Papertrail, CloudWatch
- **Uptime Monitoring**: UptimeRobot, Pingdom
- **Analytics**: Google Analytics, Plausible

### Setup Sentry

```bash
npm install @sentry/node @sentry/nestjs

# In main.ts
import * as Sentry from '@sentry/nestjs';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
});
```

## Performance Optimization

1. **Enable caching** with Redis
2. **Use CDN** for static assets
3. **Enable Gzip** compression
4. **Optimize images** with Next.js Image
5. **Database indexing** for frequently queried fields
6. **Rate limiting** to prevent abuse

## Security Checklist

- [ ] Use HTTPS everywhere
- [ ] Enable CORS properly
- [ ] Set secure headers (Helmet.js)
- [ ] Use environment variables for secrets
- [ ] Enable rate limiting
- [ ] Implement CSRF protection
- [ ] Regular security updates
- [ ] Database backups
- [ ] Implement monitoring

## Backup Strategy

### Database Backups

```bash
# Automated daily backup
pg_dump -h host -U user -d afp_db > backup_$(date +%Y%m%d).sql

# Restore
psql -h host -U user -d afp_db < backup_20240101.sql
```

### File Backups

Use automated backups for user uploads:
- AWS S3 versioning
- Regular snapshots
- Cross-region replication

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check DATABASE_URL format
   - Verify database is running
   - Check firewall rules

2. **JWT Authentication Errors**
   - Ensure JWT_SECRET is set
   - Check token expiration
   - Verify CORS settings

3. **WebSocket Connection Failed**
   - Enable WebSocket on reverse proxy
   - Check firewall rules for WS traffic

## Support

For deployment issues:
- GitHub Issues: https://github.com/yourusername/afp/issues
- Email: devops@yourdomain.com
