# Portfolio Website - Quick Start Guide

## View Your Portfolio

### Local Development
```bash
npm run dev
```

Then open:
- Dashboard: http://localhost:3000
- Portfolio: http://localhost:3000/portfolio

## Portfolio Sections (Scroll Through)

The portfolio is organized into 11 professional sections:

### 1. Hero Section
- Title: "Retail Sales Demand Forecasting"
- Subtitle: "Predicting Future Demand Using Time Series Models (ARIMA & Prophet)"
- Two CTA buttons:
  - "View Live Dashboard" - Links to interactive forecasting tool
  - "View Code on GitHub" - Links to your repository

### 2. Business Problem
Shows why demand forecasting matters:
- 📦 Stockouts: Insufficient inventory → Lost sales
- 📉 Overstocking: Excess inventory → Higher costs
- 💰 Revenue Loss: Inaccurate forecasting → Missed opportunities

### 3. Dataset Overview
- **Time Period**: 24 months (Jan 2022 - Dec 2023)
- **Total Records**: 730 days
- **Avg Daily Sales**: $8,245
- **Total Revenue**: $6.02M
- Key features listed (date, sales, store, promotions)

### 4. Exploratory Data Analysis
- Sales trend visualization
- Seasonality patterns
- Time series decomposition (trend & seasonal)
- Key insights about patterns and growth

### 5. Model Implementation - ARIMA
- Configuration: ARIMA(1, 1, 1)
- Why stationarity matters
- Performance: MAE $342.50, RMSE $487.32, MAPE 4.15%

### 6. Model Implementation - Prophet
- Auto seasonality features
- Handles missing data & anomalies
- Performance: MAE $298.75, RMSE $421.18, MAPE 3.62%

### 7. Model Comparison
- Visual bar chart comparison
- Metrics breakdown
- Clear recommendation: Prophet wins
- Reasoning: 12.8% better MAPE

### 8. Business Impact
**Inventory Optimization**
- 35% reduction in stockouts
- 28% less overstocking
- $240K annual savings

**Planning & Revenue**
- 12% forecast accuracy improvement
- Data-driven decisions replace guesswork
- $450K+ revenue impact

### 9. Tech Stack
- Data: Python, Pandas, NumPy
- ML: Statsmodels, Prophet, Scikit-learn
- Viz: Matplotlib, Seaborn, React, Recharts

### 10. Interactive Dashboard CTA
- Button to try the live forecasting tool
- Users can upload their own data

### 11. About & Contact
- Professional biography
- GitHub link
- LinkedIn link
- Email link

## Customization in 5 Minutes

### Step 1: Update Your Links
Edit `/app/portfolio/page.tsx` line ~50:

```typescript
// Change GitHub link
<a href="https://github.com/YOUR_USERNAME" target="_blank">

// Change LinkedIn link  
<a href="https://linkedin.com/in/YOUR_PROFILE" target="_blank">

// Change email
<a href="mailto:YOUR_EMAIL@example.com">
```

### Step 2: Update Your Metrics
Edit `/app/portfolio/page.tsx` to replace demo data with your actual project metrics:

```typescript
// Dataset Overview (line ~180)
<DataSummary label="Time Period" value="YOUR_PERIOD" detail="..." />
<DataSummary label="Total Records" value="YOUR_RECORDS" detail="..." />
<DataSummary label="Avg Daily Sales" value="YOUR_AMOUNT" detail="..." />
<DataSummary label="Total Revenue" value="YOUR_REVENUE" detail="..." />
```

### Step 3: Update Project Details
- Business problem context
- Model configurations
- Performance metrics
- Business impact numbers

### Step 4: Change Color Scheme (Optional)
Edit `/app/globals.css` to match your brand:

```css
:root {
  --primary: 205 80% 48%;        /* Blue - change HSL values */
  --secondary: 180 70% 55%;      /* Teal - change HSL values */
  --accent: 205 80% 48%;         /* Accent - change HSL values */
}
```

### Step 5: Deploy to Vercel
```bash
git push origin main
# Then go to vercel.com and import your GitHub repo
```

## Design Features

✓ **Professional Layout**: Clean, minimal design
✓ **Smooth Animations**: Fade-in on scroll
✓ **Responsive**: Mobile, tablet, desktop
✓ **Light/Dark Mode**: Toggle at top of dashboard
✓ **Analytics Aesthetic**: Looks like production SaaS
✓ **Interactive Charts**: Recharts visualizations
✓ **SEO Optimized**: Keywords for job searches

## Feature Highlights

### Interactive Charts
- Sales trend (area chart)
- Seasonality (line chart)
- Model comparison (bar chart)
- Trend & seasonal components

### Business Metrics Cards
- Color-coded cards for each impact area
- Clear value proposition
- Specific numbers and percentages

### Model Comparison
- Side-by-side ARIMA vs Prophet
- Visual metrics comparison
- Clear recommendation with reasoning

### Professional Navigation
- Sticky header with portfolio link
- Smooth scroll to sections
- Mobile-friendly navigation

## Files Included

```
app/
├── portfolio/
│   └── page.tsx                    # Main portfolio page (545 lines)
├── layout.tsx                      # Updated metadata
├── page.tsx                        # Dashboard with portfolio link
└── globals.css                     # Updated theme & animations

components/
├── portfolio/
│   ├── PortfolioChart.tsx          # Sales & seasonality charts
│   ├── ModelComparison.tsx         # ARIMA vs Prophet comparison
│   ├── DataSummary.tsx             # Metric cards
│   └── TrendDecomposition.tsx       # Trend & seasonal visualizations
└── [other dashboard components]

Documentation/
├── PORTFOLIO_README.md             # Comprehensive portfolio guide
├── PORTFOLIO_BUILT.md              # What was created
└── PORTFOLIO_QUICKSTART.md         # This file
```

## Deployment Checklist

Before sharing:

- [ ] Update GitHub link (line 50 in portfolio/page.tsx)
- [ ] Update LinkedIn link (line 60 in portfolio/page.tsx)
- [ ] Update email (line 70 in portfolio/page.tsx)
- [ ] Update project metrics with real numbers
- [ ] Update business problem context
- [ ] Update model configurations if different
- [ ] Change dataset time period if needed
- [ ] Update business impact numbers
- [ ] Test locally: `npm run dev`
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Test deployed version
- [ ] Share with recruiters!

## Preview

The portfolio includes:

**Hero Section**
- Compelling title & subtitle
- Business impact teaser
- Two prominent CTAs

**Content Sections** (with smooth scroll animations)
- Business context
- Data overview
- Technical analysis
- Model details
- Business impact
- Tech stack
- About & contact

**Interactive Elements**
- Live charts with hover effects
- Responsive metric cards
- Color-coded insights
- Social media links

## Tips for Success

1. **Customize Everything**
   - Update all metrics to your actual project
   - Add your real GitHub repo
   - Include your actual contact info

2. **Keep It Professional**
   - Use business-focused language
   - Show real financial impact
   - Demonstrate technical depth

3. **Make It Personal**
   - Write authentic bio
   - Use actual project results
   - Link to real code repositories

4. **Optimize for Mobile**
   - All sections are responsive
   - Test on phone before sharing
   - Easy navigation on small screens

5. **Share Strategically**
   - Send to recruiters
   - Post on LinkedIn
   - Include in resume/CV
   - Use in interviews

## Troubleshooting

**Charts not showing?**
- Check if Recharts is installed: `npm list recharts`
- Clear cache: `npm run dev` with CTRL+C restart

**Colors look wrong?**
- Check `/app/globals.css` for theme values
- Clear browser cache (CTRL+SHIFT+DEL)
- Try different browser

**Portfolio link not working?**
- Verify path is `/portfolio` not `/Portfolio`
- Check navigation link in `/app/page.tsx`

**Animations not smooth?**
- Check if scroll behavior is enabled in globals.css
- Browser may need cache clear
- Try different browser

## Getting Help

1. Check `PORTFOLIO_README.md` for comprehensive guide
2. Check `PORTFOLIO_BUILT.md` for technical details
3. Look at component files in `/components/portfolio/`
4. Review `/app/portfolio/page.tsx` for structure

## Next: Share with the World!

1. Deploy to Vercel
2. Get custom domain (optional)
3. Share link on LinkedIn
4. Send to recruiters
5. Use in job applications
6. Reference in interviews

---

**Your professional portfolio is ready to impress!** 🚀

Good luck with your data science career! 📊
