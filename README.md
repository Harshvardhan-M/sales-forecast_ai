# Sales Forecast Pro 📊

An AI-powered sales forecasting application with interactive visualizations, business impact analysis, and production-ready deployment.

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![Python 3.9+](https://img.shields.io/badge/Python-3.9%2B-blue)](https://python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green)](https://fastapi.tiangolo.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

### 🎯 Core Capabilities

- **Multiple Forecasting Models**
  - ARIMA (AutoRegressive Integrated Moving Average)
  - Prophet (Facebook's time series library)
  - Ensemble (combined model for better accuracy)

- **Interactive Dashboard**
  - Dark/Light mode toggle
  - Real-time visualizations with Recharts
  - Responsive design for desktop and mobile
  - Drag-and-drop CSV upload

- **Advanced Analytics**
  - Confidence bands (80%, 90%, 95%)
  - Anomaly detection with statistical analysis
  - Error metrics (MAE, RMSE, MAPE)
  - Trend decomposition

- **Business Intelligence**
  - Inventory cost optimization calculator
  - Stockout prevention valuation
  - Promotion impact analyzer
  - Industry-specific insights

- **Production Ready**
  - Demo mode (works offline without backend)
  - Python FastAPI backend for advanced models
  - Easy deployment to Vercel + Railway/Render
  - Full API documentation

## Quick Start

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open browser
# http://localhost:3000
```

### With Python Backend (Optional)

```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd python_backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000

# Set environment variable
export FORECAST_API_URL=http://localhost:8000

# Reload frontend at http://localhost:3000
```

## Usage Guide

### 1. Upload Data

- **Option A**: Click "Select File" and choose a CSV
- **Option B**: Click "Load Sample Data" to use 3 years of retail data
- **CSV Format Required**:
  ```
  date,value
  2024-01-01,1000
  2024-01-02,1050
  ```

### 2. Configure Forecast

- **Model**: Choose ARIMA, Prophet, or Ensemble
- **Horizon**: 7-180 days ahead
- **Confidence**: 80%, 90%, or 95% confidence bands
- **Seasonality**: Enable for recurring patterns

### 3. Generate Forecast

- Click "Generate Forecast"
- View results in tabs: Forecast, Anomalies, Trends
- Download results if needed

### 4. Analyze Impact

- Adjust industry, inventory costs, and promotion lift
- See estimated annual savings
- Export insights for stakeholders

## Architecture

```
Sales Forecast Pro
├── Frontend (Next.js 16)
│   ├── Dashboard with dark mode
│   ├── Data upload & configuration
│   ├── Interactive visualizations
│   └── Business impact calculator
│
└── Backend (Python FastAPI) - Optional
    ├── ARIMA forecasting
    ├── Prophet forecasting
    ├── Ensemble models
    └── Anomaly detection
```

## API Reference

### Frontend API Routes

**GET /api/sample**
- Returns 3 years of sample retail data

```bash
curl http://localhost:3000/api/sample
```

**POST /api/forecast**
- Generates forecast (uses backend if available, demo mode otherwise)

```bash
curl -X POST http://localhost:3000/api/forecast \
  -H "Content-Type: application/json" \
  -d '{
    "data": [...],
    "config": {
      "model": "prophet",
      "horizon": 30,
      "confidence": 95,
      "seasonality": true
    }
  }'
```

### Backend API Routes

**GET /health**
```bash
curl http://localhost:8000/health
# {"status": "healthy", "version": "1.0.0"}
```

**POST /forecast**
```bash
curl -X POST http://localhost:8000/forecast \
  -H "Content-Type: application/json" \
  -d '{
    "timeseries": [1000, 1050, 1020, ...],
    "model": "prophet",
    "horizon": 30,
    "confidence_level": 95,
    "seasonality": true
  }'
```

## Deployment

### Deploy Frontend to Vercel

```bash
# 1. Push to GitHub
git push origin main

# 2. Import in Vercel
# https://vercel.com/new

# 3. (Optional) Set environment variable
# FORECAST_API_URL=https://your-backend.com
```

### Deploy Backend to Railway

```bash
# 1. Create new repository with python_backend/ contents
# 2. Push to GitHub
# 3. Go to Railway.app
# 4. New Project → Import from GitHub
# 5. Railway deploys automatically
```

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for detailed instructions.

## Configuration

### Environment Variables

```bash
# .env.local (optional, for production backend)
FORECAST_API_URL=https://your-api.railway.app
```

### Model Performance

| Model | Best For | Speed | Accuracy |
|-------|----------|-------|----------|
| ARIMA | Stationary data | Fast | Medium |
| Prophet | Seasonal data | Slow | High |
| Ensemble | General use | Medium | Very High |

## Data Requirements

- **Minimum**: 7 data points
- **Recommended**: 30+ data points for better patterns
- **Ideal**: 2-3 years of historical data
- **Format**: CSV with `date` and `value` columns

## Technologies

### Frontend
- **Framework**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS 4.1
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Theme**: next-themes (dark/light mode)
- **State**: React hooks + SWR

### Backend
- **Framework**: FastAPI 0.104
- **Server**: Uvicorn
- **ML Models**:
  - Prophet (Facebook)
  - ARIMA (statsmodels)
  - Scikit-learn (ensemble)
- **Data Processing**: NumPy, Pandas

### DevOps
- **Frontend Hosting**: Vercel
- **Backend Hosting**: Railway or Render
- **Version Control**: GitHub
- **Database**: Optional (PostgreSQL)

## Performance

### Forecast Generation Times
- **Demo mode**: <100ms (no backend)
- **ARIMA**: 2-5 seconds
- **Prophet**: 5-15 seconds
- **Ensemble**: 10-20 seconds

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome)

## Troubleshooting

### "Forecast API not reachable"
1. Check if backend is running: `curl http://localhost:8000/health`
2. Verify `FORECAST_API_URL` environment variable
3. Falls back to demo mode automatically

### "CSV parsing error"
1. Ensure CSV has headers: `date,value`
2. Check for special characters
3. Values must be numeric

### "Forecast takes too long"
1. Try ARIMA model (faster)
2. Reduce data points (use recent 2 years)
3. Increase backend timeout if self-hosted

## Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## License

MIT License - see [LICENSE](./LICENSE) file for details

## Acknowledgments

- Prophet: https://facebook.github.io/prophet/
- Statsmodels: https://www.statsmodels.org/
- Recharts: https://recharts.org/
- shadcn/ui: https://ui.shadcn.com/

## Support

- 📖 [Documentation](./DEPLOYMENT_GUIDE.md)
- 🐛 [Report Issues](https://github.com/your-repo/issues)
- 💬 [Discussions](https://github.com/your-repo/discussions)

---

**Built with ❤️ for demand forecasting professionals**
