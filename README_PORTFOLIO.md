# Sales Forecasting App + Professional Data Science Portfolio

Complete full-stack application featuring:
1. **Interactive Sales Forecasting Dashboard** - ARIMA & Prophet models
2. **Professional Data Science Portfolio Website** - Showcase your work

---

## Quick Start

### View Everything
```bash
npm run dev
```

Then open:
- **Dashboard**: http://localhost:3000
- **Portfolio**: http://localhost:3000/portfolio

---

## What's Included

### Part 1: Sales Forecasting Dashboard (`/`)
Interactive tool with:
- Company selector (5 realistic companies)
- CSV upload
- ARIMA & Prophet forecasting models
- Interactive charts
- Business impact calculator
- Anomaly detection
- Error metrics display

**Features:**
- Dark/light mode toggle
- Drag-drop CSV upload
- Sample data generator (2 years of daily sales)
- Multiple companies with realistic data
- Real-time forecast generation
- Model comparison

**Try it:**
1. Run `npm run dev`
2. Select a company from left panel
3. Click "Generate Forecast"
4. Explore results with tabs (Forecast, Anomalies, Trends)

---

### Part 2: Professional Portfolio (`/portfolio`)
Complete portfolio website showcasing the forecasting project:
- Professional hero section
- Business problem explanation
- Dataset overview
- Exploratory data analysis
- ARIMA & Prophet model details
- Model comparison with recommendation
- Business impact analysis ($240K+ savings)
- Tech stack showcase
- About & contact section

**Features:**
- Smooth scroll animations
- Interactive charts
- Responsive design
- Light/dark mode
- SEO optimized
- Production-ready appearance

**View it:**
1. Run `npm run dev`
2. Open http://localhost:3000/portfolio
3. Scroll through all sections
4. Click buttons to test links

---

## Key Features

### Dashboard Features
✓ 5 companies with realistic 2-year sales data
✓ ARIMA & Prophet forecasting models
✓ Adjustable forecast horizon (7/30/90 days)
✓ Confidence interval selector (80%/90%/95%)
✓ Seasonality toggle
✓ Real-time visualizations
✓ Error metrics (MAE, RMSE, MAPE)
✓ Business impact calculator
✓ Anomaly detection
✓ CSV download support

### Portfolio Features
✓ Professional design (light background, blue/teal)
✓ Smooth scroll animations
✓ Interactive visualizations
✓ Business metrics highlighted
✓ Model comparison
✓ Mobile responsive
✓ SEO optimized
✓ About & contact section
✓ Links to GitHub & LinkedIn
✓ Dark mode support

---

## Sample Data Companies

The app includes 5 realistic companies with 2 years of daily sales:

1. **TechStore E-commerce** ($5K/day avg, 15% growth)
2. **Fashion Brand Co** ($3.5K/day avg, 8% growth)
3. **Fresh Grocery Chain** ($8K/day avg, 3% growth)
4. **Manufacturing Co** ($15K/day avg, 5% growth)
5. **SaaS Company** ($12K/day avg, 25% growth)

Each company has:
- Realistic daily patterns (weekends higher)
- Seasonal trends (holiday peaks)
- Industry-specific characteristics
- Authentic growth trajectories

---

## CSV Format

If uploading your own data, use this format:

```csv
date,sales
2024-01-01,8500.50
2024-01-02,7200.25
2024-01-03,9100.00
...
```

Requirements:
- CSV format
- Two columns: `date` (YYYY-MM-DD) and `sales` (numeric)
- Minimum 30 days of data recommended
- No missing values

---

## Portfolio Sections Explained

### 1. Hero Section
- Engaging title & subtitle
- Business impact summary
- Two CTAs: Dashboard & GitHub

### 2. Business Problem
Why forecasting matters:
- Stockouts: 35% reduction potential
- Overstocking: 28% reduction
- Revenue loss prevention

### 3. Dataset Overview
- 24 months of historical data
- 730 daily records
- $6.02M total revenue
- Key features documented

### 4. EDA Section
- Sales trend visualization
- Seasonality patterns
- Decomposition analysis
- Key insights highlighted

### 5. ARIMA Model
- Configuration: ARIMA(1,1,1)
- Stationarity explanation
- Performance: MAE $342.50, MAPE 4.15%

### 6. Prophet Model
- Auto seasonality detection
- Anomaly handling
- Performance: MAE $298.75, MAPE 3.62%

### 7. Model Comparison
- Visual comparison
- Metrics breakdown
- Clear recommendation (Prophet wins)

### 8. Business Impact
- $240K annual savings potential
- $450K+ revenue impact
- Key business findings

### 9. Tech Stack
- Python, Pandas, NumPy
- Statsmodels, Prophet, Scikit-learn
- Matplotlib, Seaborn, React, Recharts

### 10. About & Contact
- Professional bio
- Social media links

---

## Technology Stack

### Frontend
- Next.js 16 (React 19)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Recharts (visualizations)
- Lucide icons

### Backend
- Next.js API routes
- CSV parsing
- Data generation
- Forecast calculations

### Optional: Python Backend
- FastAPI microservice
- ARIMA models (statsmodels)
- Prophet models (Facebook)
- Deployment ready (Railway/Render)

---

## Customization Guide

### Update Portfolio Links
Edit `/app/portfolio/page.tsx`:

```typescript
// GitHub link (line ~50)
href="https://github.com/YOUR_USERNAME"

// LinkedIn link (line ~60)
href="https://linkedin.com/in/YOUR_PROFILE"

// Email (line ~70)
href="mailto:YOUR_EMAIL@example.com"
```

### Change Portfolio Metrics
Replace demo data in portfolio components:

```typescript
// Dataset cards
<DataSummary label="Time Period" value="YOUR_VALUE" detail="YOUR_DETAIL" />

// Model performance
MAE: $YOUR_MAE, RMSE: $YOUR_RMSE, MAPE: YOUR_MAPE%

// Business impact
Savings: $YOUR_SAVINGS, Revenue: $YOUR_REVENUE
```

### Update Design Colors
Edit `/app/globals.css`:

```css
:root {
  --primary: 205 80% 48%;      /* Primary color (HSL) */
  --secondary: 180 70% 55%;    /* Secondary color */
  --accent: 205 80% 48%;       /* Accent color */
}
```

---

## Deployment

### Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Import on Vercel**
   - Go to vercel.com
   - Click "New Project"
   - Select your repo
   - Click "Deploy"

3. **Share Your Portfolio**
   - https://your-domain.vercel.app/portfolio
   - https://your-domain.vercel.app (dashboard)

### Add Custom Domain (Optional)
1. Purchase domain
2. Add in Vercel project settings
3. Update DNS records
4. Enable HTTPS

---

## Documentation

Start with these files in order:

1. **DELIVERY_SUMMARY.md** - Overview of what was built
2. **PORTFOLIO_QUICKSTART.md** - 5-minute customization guide
3. **PORTFOLIO_README.md** - Complete portfolio guide
4. **PORTFOLIO_BUILT.md** - Technical details
5. **PORTFOLIO_COMPLETE.txt** - Reference document

For the forecasting app:
- **QUICK_START.md** - Dashboard setup
- **README.md** - Full features
- **CSV_GUIDE.md** - Data format guide
- **IMPROVEMENTS_SUMMARY.md** - What's included

---

## File Structure

```
app/
├── page.tsx                          # Dashboard
├── layout.tsx                        # Root layout
├── globals.css                       # Theme & animations
├── portfolio/
│   └── page.tsx                      # Portfolio website
├── api/
│   ├── forecast/route.ts             # Forecast endpoint
│   ├── sample/route.ts               # Sample data
│   ├── upload/route.ts               # CSV upload
│   └── download-sample/route.ts      # Download samples

components/
├── portfolio/
│   ├── PortfolioChart.tsx            # Charts
│   ├── ModelComparison.tsx           # Model comparison
│   ├── DataSummary.tsx               # Summary cards
│   └── TrendDecomposition.tsx        # Decomposition
├── [Dashboard components]

lib/
├── sampleData.ts                     # Data generation

Documentation/
├── DELIVERY_SUMMARY.md
├── PORTFOLIO_README.md
├── PORTFOLIO_BUILT.md
├── PORTFOLIO_QUICKSTART.md
├── PORTFOLIO_COMPLETE.txt
├── CSV_GUIDE.md
└── [More guides]
```

---

## Key Metrics Highlighted

### Dashboard
- 35% stockout reduction potential
- 28% overstock reduction
- $240K annual savings
- $450K+ revenue impact
- 12% forecast accuracy improvement

### Portfolio Metrics
- ARIMA MAPE: 4.15%
- Prophet MAPE: 3.62%
- 12.8% better than baseline
- 24 months of data
- 730 daily records
- $6.02M revenue

---

## Next Steps

### Immediate (Right Now)
1. Run `npm run dev`
2. View dashboard: http://localhost:3000
3. View portfolio: http://localhost:3000/portfolio
4. Test sample companies & forecasts

### Short Term (Today)
1. Read DELIVERY_SUMMARY.md
2. Customize portfolio links
3. Update metrics with your data
4. Test all features locally

### Before Sharing (This Week)
1. Update GitHub/LinkedIn links
2. Replace all demo metrics
3. Test on mobile
4. Deploy to Vercel

### Deployment (This Week)
1. Push to GitHub
2. Import on Vercel
3. Test live version
4. Share portfolio link

---

## FAQ

**Q: Can I use my own data?**
A: Yes! Use the CSV upload feature. Supports date + sales columns.

**Q: How do I customize the portfolio?**
A: Edit `/app/portfolio/page.tsx` and update links/metrics.

**Q: Can I deploy to my own server?**
A: Yes! It's a Next.js app, deploy anywhere Node.js is supported.

**Q: Do I need a backend?**
A: No! Frontend-only works with demo data. Optional Python backend for production.

**Q: Can I change the design?**
A: Yes! Colors in `app/globals.css`, layout in component files.

**Q: How do I deploy?**
A: Push to GitHub, import on Vercel, click Deploy.

---

## Support

**Need help?** Check these docs:
- Dashboard issues: `README.md`, `QUICK_START.md`
- Portfolio issues: `PORTFOLIO_QUICKSTART.md`
- Data format: `CSV_GUIDE.md`
- Technical: `PORTFOLIO_BUILT.md`
- Overview: `DELIVERY_SUMMARY.md`

---

## Summary

You now have:
✓ Fully functional forecasting dashboard
✓ Professional portfolio website
✓ Sample companies with realistic data
✓ CSV upload capability
✓ Interactive visualizations
✓ Business impact calculator
✓ Complete documentation
✓ Ready to deploy
✓ Easy to customize
✓ Production-quality code

**Everything is ready. Start impressing! 🚀**

---

Built with Next.js 16, React 19, TypeScript, Tailwind CSS, and Recharts.

Made for data scientists, by developers. 📊
