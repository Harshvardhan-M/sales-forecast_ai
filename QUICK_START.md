# Quick Start Guide - Sales Forecast Pro

Get up and running in 5 minutes.

## 1️⃣ Start Local Development (2 minutes)

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Visit http://localhost:3000
```

## 2️⃣ Try the App (1 minute)

1. Click **"Load Sample Data"** button
2. You now have 3 years of retail sales data
3. See the configuration panel on the left

## 3️⃣ Generate Your First Forecast (2 minutes)

1. Choose a model: **Prophet** (recommended)
2. Set horizon: **30 days**
3. Keep confidence: **95%**
4. Click **"Generate Forecast"**
5. View the chart, anomalies, and metrics

## 4️⃣ Explore Business Impact (1 minute)

1. Adjust **Inventory Cost Factor** slider
2. Add **Promotion Lift** (e.g., +10%)
3. See estimated annual savings
4. Check the insights callout

---

## Upload Your Own Data

Create a CSV file with two columns:

```
date,value
2024-01-01,1000
2024-01-02,1050
2024-01-03,980
```

Then:
1. Click **"Select File"** in the Upload Data section
2. Choose your CSV
3. Configure and generate forecast

---

## Deploy to Vercel (5 minutes)

1. Push code to GitHub
2. Go to https://vercel.com/new
3. Select your repository
4. Click **Deploy**
5. Done! Your app is live

---

## Add Python Backend (Optional, 10 minutes)

```bash
# Create Python backend repository
cd python_backend

# Setup virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run backend
uvicorn main:app --reload --port 8000

# Backend is now at http://localhost:8000/docs
```

Then set environment variable in Next.js:
```
FORECAST_API_URL=http://localhost:8000
```

---

## Key Features to Try

### Dark Mode
Click the sun/moon icon in header (top right)

### Different Models
- **Prophet**: Best for seasonal data
- **ARIMA**: Fast, good for stationary data
- **Ensemble**: Combines both models

### Confidence Intervals
Higher confidence = wider prediction bands

### Seasonality Toggle
Enable for data with repeating patterns (weekly, monthly, yearly)

### Business Impact
Adjust sliders to see different scenarios:
- Change inventory holding costs
- Add promotion uplift
- See annual savings impact

---

## Troubleshooting

### Port Already in Use
```bash
# Find and kill process on port 3000
lsof -i :3000
kill -9 <PID>
```

### Backend Not Connecting
The app works perfectly in demo mode! If you want to use Python backend:
1. Check Python service is running (`http://localhost:8000/health`)
2. Verify `FORECAST_API_URL` environment variable
3. App will fallback to demo forecast automatically

### CSV Not Uploading
- Check file has `date` and `value` columns
- Ensure values are numeric
- Minimum 7 data points required

---

## File Structure to Know

```
/app
  /page.tsx              ← Main dashboard
  /api/sample           ← Sample data endpoint
  /api/forecast         ← Forecast endpoint

/components
  /DataUploadSection    ← Upload form
  /ForecastConfigPanel  ← Configuration controls
  /ForecastChart        ← Chart visualization
  /ErrorMetrics         ← Performance metrics
  /BusinessImpactCalculator ← ROI calculator
  /AnomalyDetection     ← Anomaly chart

/python_backend
  /main.py              ← FastAPI app (if deploying)
```

---

## Next Steps

1. ✅ Run locally and explore
2. ✅ Try with sample data
3. ✅ Upload your own CSV
4. ✅ Deploy to Vercel
5. ✅ (Optional) Deploy Python backend
6. Read full docs in README.md or DEPLOYMENT_GUIDE.md

---

## Common Questions

**Q: Does this work without the Python backend?**
A: Yes! Demo mode generates realistic forecasts offline.

**Q: What forecast horizon should I use?**
A: Start with 30 days. Use 7 days for short-term, 90+ for long-term planning.

**Q: Which model is best?**
A: Prophet for most use cases. ARIMA if you want speed.

**Q: Can I use real company data?**
A: Yes! Just provide a CSV with date and sales value columns.

**Q: How do I export the forecast?**
A: Right-click the chart to save as image, or copy the numbers from the visualization.

---

## Support

- Read README.md for overview
- Check DEPLOYMENT_GUIDE.md to deploy
- See IMPLEMENTATION_SUMMARY.md for technical details
- Frontend working? Yes ✅
- Backend optional? Yes ✅
- Ready to use? Absolutely ✅

Enjoy forecasting! 🚀
