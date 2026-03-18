# Sales Forecast Pro - Complete Deployment Guide

A comprehensive guide to deploying Sales Forecast Pro across Vercel (frontend) and Railway/Render (backend).

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Sales Forecast Pro                       │
├─────────────────────────────────────────────────────────────┤
│  Frontend (Next.js 16)                                       │
│  - Vercel (production)                                       │
│  - Interactive dashboard with dark/light mode                │
│  - CSV upload, configuration panel, visualizations           │
│  - Demo mode works offline                                   │
├─────────────────────────────────────────────────────────────┤
│  Backend (Python FastAPI)                                    │
│  - Railway or Render (production)                            │
│  - ARIMA, Prophet, Ensemble forecasting models               │
│  - Anomaly detection, metrics calculation                    │
│  - Health monitoring, CORS enabled                           │
└─────────────────────────────────────────────────────────────┘
```

## Part 1: Deploy Next.js Frontend to Vercel

### 1.1 Prepare Repository

```bash
# Create GitHub repository
# Push the project code to GitHub
git add .
git commit -m "Initial commit: Sales Forecast Pro"
git push origin main
```

### 1.2 Connect to Vercel

1. Go to https://vercel.com/new
2. Select "Import Git Repository"
3. Choose your GitHub repository
4. Accept default settings
5. Click "Deploy"

### 1.3 Configure Environment (Optional)

If deploying the Python backend:

1. In Vercel Dashboard → Project Settings → Environment Variables
2. Add:
   ```
   FORECAST_API_URL=https://your-forecast-api.railway.app
   ```

### 1.4 Verify Deployment

- Visit your Vercel deployment URL
- Load sample data
- Test forecast generation in demo mode

---

## Part 2: Deploy Python FastAPI Backend to Railway

### 2.1 Prepare Python Repository

Create a new GitHub repository for the Python backend:

```bash
# Create new directory
mkdir forecast-api && cd forecast-api

# Initialize git
git init
git add .gitignore
git commit -m "Initial commit"

# Copy the python_backend files from the main project
# main.py, requirements.txt, Procfile, .gitignore
```

### 2.2 Deploy to Railway

1. Go to https://railway.app
2. Sign in with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your forecast-api repository
5. Railway auto-detects Python
6. Click "Deploy"

### 2.3 Configure Railway

After deployment:

1. Go to Project → Variables
2. Set `PORT=8000` (optional, default is 3000)
3. Domain will be auto-generated (e.g., `https://forecast-api-prod.railway.app`)
4. Copy the domain URL

### 2.4 Test API

```bash
# Get your Railway domain from the dashboard
curl -X GET https://your-domain.railway.app/health

# Response should be:
# {"status": "healthy", "version": "1.0.0"}
```

### 2.5 Connect Frontend to Backend

In Vercel:

1. Dashboard → Environment Variables
2. Add: `FORECAST_API_URL=https://your-railway-domain.app`
3. Redeploy: Go to Deployments → Select latest → Click "Redeploy"

---

## Part 3: Deploy to Render (Alternative to Railway)

### 3.1 Prepare Repository (same as Railway)

### 3.2 Deploy to Render

1. Go to https://render.com
2. Click "New" → "Web Service"
3. Connect GitHub account
4. Select forecast-api repository
5. Configure:
   - **Name**: `forecast-api`
   - **Runtime**: `Python 3.9`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Free Plan**: OK (note: services sleep after 15 min inactivity)

6. Click "Create Web Service"

### 3.3 Add Environment Variables

In Render Dashboard:

1. Go to your service
2. Environment → Add Environment Variable
3. Set `PORT=8000`
4. Redeploy

### 3.4 Get Your Service URL

- Found in the service dashboard (e.g., `https://forecast-api.onrender.com`)
- Add to Vercel environment variables

---

## Configuration Reference

### Environment Variables

**Next.js Frontend (.env.local)**
```
FORECAST_API_URL=https://your-forecast-api.railway.app
```

**Python Backend (optional)**
```
MODEL_TIMEOUT=300
MIN_DATA_POINTS=7
LOG_LEVEL=INFO
```

### API Endpoints

**Frontend API Routes**
- `GET /api/sample` - Get sample retail data (3 years)
- `POST /api/forecast` - Generate forecast
- `POST /api/upload` - Upload CSV data

**Backend API Routes**
- `GET /health` - Health check
- `POST /forecast` - Generate forecast
- `POST /batch-forecast` - Batch forecasting

---

## Monitoring & Maintenance

### View Logs

**Vercel:**
- Dashboard → Project → Deployments → Logs

**Railway:**
- Dashboard → Project → Logs

**Render:**
- Dashboard → Service → Logs

### Performance Optimization

1. **Cache results**: Forecasts for same data cached for 1 hour
2. **Timeout handling**: 30-second timeout with fallback to demo mode
3. **Database**: Consider adding PostgreSQL for caching (optional)

### Cost Optimization

- **Vercel**: Free tier sufficient for most use cases
- **Railway**: $5/month free credits, pay-as-you-go after
- **Render**: Free tier available (with sleep timeout)

---

## Troubleshooting

### "Forecast API unreachable"

**Solution 1: Check API URL**
```bash
curl https://your-api-url.com/health
# Should return: {"status": "healthy", "version": "1.0.0"}
```

**Solution 2: Verify Environment Variable**
```
Dashboard → Environment Variables → Check FORECAST_API_URL
```

**Solution 3: Check CORS**
The API has CORS enabled for all origins. If still failing:
- Check network tab in browser DevTools
- Verify API responds to OPTIONS request

### "Prophet/ARIMA not found"

The Python backend requires specific packages. If deployment fails:

1. Check build logs for import errors
2. Ensure all packages in requirements.txt are compatible
3. For Prophet: May need 10+ min first install on free tier

### "Service sleeping"

If using Render's free tier, service sleeps after 15 minutes. To keep awake:
1. Use paid tier
2. Or set up a cron job to ping `/health` every 10 minutes

---

## Security Considerations

### CORS Headers
- Currently allows all origins (suitable for demo)
- For production: Update to specific domain

### API Rate Limiting
- Consider adding rate limiting for public deployments
- Use Railway/Render built-in DDoS protection

### Data Privacy
- No data is stored on backend servers
- Forecasts computed on-the-fly and discarded
- For sensitive data: Deploy privately

---

## Advanced: Docker Deployment

### Build Docker Image

```dockerfile
# Dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY main.py .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Deploy via Docker

**Railway:**
1. Push Dockerfile to repository
2. Railway auto-detects and builds

**Render:**
1. Dashboard → Web Service → Runtime: Docker
2. Builds from Dockerfile automatically

---

## Next Steps

1. ✅ Deploy Next.js to Vercel
2. ✅ Deploy Python backend to Railway/Render
3. ✅ Test with sample data
4. ✅ Configure environment variables
5. Test with your own CSV data
6. Set up monitoring and alerts
7. Scale based on usage

For questions or issues, refer to:
- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://railway.app/docs
- Render Docs: https://render.com/docs
