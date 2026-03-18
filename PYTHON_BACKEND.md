# Sales Forecast Pro - Python FastAPI Backend

This document provides instructions for deploying the Python forecasting service that powers Sales Forecast Pro.

## Quick Start

### Local Development

1. **Clone and Setup**
```bash
# Create a new repository or use this directory
mkdir forecast-api && cd forecast-api

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

2. **Run Locally**
```bash
uvicorn main:app --reload --port 8000
```

3. **Test the API**
```bash
curl -X POST http://localhost:8000/forecast \
  -H "Content-Type: application/json" \
  -d '{
    "timeseries": [1000, 1050, 1020, 1100, 1150, 1080, 1120],
    "model": "prophet",
    "horizon": 30,
    "confidence_level": 95,
    "seasonality": true
  }'
```

## Deployment on Railway

### 1. Prepare Repository

Create a GitHub repository with these files:

**requirements.txt**
```
fastapi==0.104.1
uvicorn==0.24.0
numpy==1.24.3
pandas==2.0.3
scikit-learn==1.3.0
statsmodels==0.14.0
prophet==1.1.5
python-dateutil==2.8.2
```

**main.py** (see code below)

**.gitignore**
```
venv/
__pycache__/
*.pyc
.DS_Store
.env
*.csv
```

**Procfile**
```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

### 2. Deploy on Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub"
3. Select your repository
4. Set environment variable `PORT` to `8000`
5. Railway will automatically detect the Python project and deploy

### 3. Deploy on Render

1. Go to [render.com](https://render.com)
2. Click "New" → "Web Service"
3. Connect your GitHub repository
4. Set:
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
   - **Environment**: `PORT=8000`
5. Click "Create Web Service"

## API Endpoints

### POST /forecast

Generate sales forecasts using various models.

**Request:**
```json
{
  "timeseries": [1000, 1050, 1020, ...],
  "model": "prophet",
  "horizon": 30,
  "confidence_level": 95,
  "seasonality": true
}
```

**Response:**
```json
{
  "forecast": [1100, 1120, 1110, ...],
  "upper": [1150, 1170, 1160, ...],
  "lower": [1050, 1070, 1060, ...],
  "metrics": {
    "mae": 45.2,
    "rmse": 58.3,
    "mape": 4.5
  },
  "anomalies": [...],
  "model_used": "prophet"
}
```

### GET /health

Health check endpoint for monitoring.

## Configuration

Set environment variables to customize behavior:

```bash
MODEL_TIMEOUT=300          # Forecast timeout in seconds
MIN_DATA_POINTS=7          # Minimum historical data points
LOG_LEVEL=INFO             # Logging level
```

## Performance Notes

- **Prophet**: Best for seasonal data with multiple years of history
- **ARIMA**: Good for stationary data, faster computation
- **Ensemble**: Combines Prophet and ARIMA, slower but often more accurate

For large forecasts (>500 days), expect 10-30 second processing times.

## Monitoring and Logging

The API logs all requests and errors to stdout. Monitor via:

```bash
# On Railway: Dashboard → Logs
# On Render: Dashboard → Logs
```

## Troubleshooting

**Port Already in Use**
```bash
lsof -i :8000
kill -9 <PID>
```

**Prophet Installation Issues**
```bash
pip install pystan
pip install cmdstanpy
pip install prophet
```

**Memory Issues**
Increase the dyno size on Railway/Render for larger datasets.

## Next Steps

1. Deploy to Railway or Render
2. Get your API URL (e.g., `https://forecast-api-prod.railway.app`)
3. Set `FORECAST_API_URL` environment variable in Next.js app
4. Redeploy Next.js to Vercel
