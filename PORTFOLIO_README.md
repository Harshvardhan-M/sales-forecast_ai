# Data Science Portfolio Website

Professional portfolio website showcasing a time series forecasting project: **"Retail Sales Demand Forecasting Using ARIMA & Prophet"**

## Overview

This is a complete data science portfolio designed to impress recruiters, hiring managers, and data science professionals. It demonstrates:

- **Technical Expertise**: ARIMA & Prophet time series modeling
- **Business Impact**: Real-world ROI calculations and business insights
- **Communication**: Clear explanation of complex ML concepts
- **Production-Ready Code**: Professional design and implementation

## Features

### 1. Hero Section
- Eye-catching title and subtitle
- 2-3 sentence business impact summary
- CTA buttons to interactive dashboard and GitHub

### 2. Business Problem Section
- Explains why forecasting matters for retail
- Highlights key problems: stockouts (35% reduction), overstocking (28% reduction)
- Real business use case scenarios

### 3. Dataset Overview
- Time period: 24 months (Jan 2022 - Dec 2023)
- 730 daily records
- Key metrics cards: Total sales ($6.02M), Avg daily ($8,245)
- Features documented: date, sales, store, promotions, holidays

### 4. Exploratory Data Analysis
- Sales trend visualization (line chart)
- Seasonality patterns (weekly patterns, holiday peaks)
- Time series decomposition (trend & seasonal components)
- Key insights: peaks in Nov-Dec, weekend patterns, growth rate

### 5. Model Implementation

**ARIMA Model**
- Configuration: ARIMA(1, 1, 1)
- Explains stationarity importance
- Performance: MAE $342.50, RMSE $487.32, MAPE 4.15%

**Prophet Model**
- Auto seasonality: daily, weekly, yearly
- Automatic holiday/anomaly handling
- Performance: MAE $298.75, RMSE $421.18, MAPE 3.62%

### 6. Model Comparison
- Side-by-side metrics comparison
- Visual bar chart comparison
- Clear recommendation (Prophet) with reasoning

### 7. Business Impact Section
- Inventory optimization (35% stockouts ↓, 28% overstocking ↓)
- Annual savings: $240K from reduced waste
- Revenue impact: $450K+ from optimized stock levels
- Key business findings presented as cards

### 8. Tech Stack Section
- Python, Pandas, NumPy
- Statsmodels (ARIMA), Prophet, Scikit-learn
- Matplotlib, Seaborn, React & Recharts

### 9. Interactive Dashboard CTA
- Links to the live forecasting dashboard
- Users can upload data and test models

### 10. About & Contact Section
- Professional bio
- GitHub, LinkedIn, Email links
- Personal touch and approachability

## Design Highlights

- **Professional Color Scheme**: Light background with blue/teal accents
- **Clean Typography**: Modern, readable fonts
- **Smooth Animations**: Fade-in effects on scroll
- **Responsive Design**: Mobile-first, works on all devices
- **Data-Driven Visuals**: Charts and analytics-style graphs
- **SaaS Aesthetic**: Looks like a production analytics product

## Navigation Structure

```
/portfolio                    # Main portfolio page
├── Hero section             # Title & CTAs
├── Problem statement        # Business context
├── Dataset overview         # Data summary
├── EDA section             # Exploratory analysis
├── Models section          # ARIMA & Prophet details
├── Comparison             # Model evaluation
├── Business impact        # ROI & insights
├── Tech stack            # Tools used
├── CTA                   # Try dashboard
└── Contact              # Social links
```

## Components Used

### Portfolio-Specific Components
- `PortfolioChart.tsx` - Sales trend & seasonality charts
- `ModelComparison.tsx` - ARIMA vs Prophet comparison
- `DataSummary.tsx` - Dataset metric cards
- `TrendDecomposition.tsx` - Trend & seasonal components

### UI Components
- Card, Button from shadcn/ui
- Recharts for visualizations
- Lucide icons

## SEO Optimization

Metadata optimized for keywords:
- "time series forecasting"
- "ARIMA"
- "Prophet"
- "retail analytics"
- "demand prediction"
- "inventory planning"

## Viewing the Portfolio

### Live Dashboard
Click "Try Dashboard" to access the interactive forecasting tool where you can:
- Upload your own data
- Select forecasting models
- Generate predictions
- See business impact metrics

### GitHub Integration
"View Code on GitHub" links to your repository with:
- Full source code
- Data files
- Jupyter notebooks
- Setup instructions

## Customization

### To Update Your Information:
1. Edit `/app/portfolio/page.tsx`
2. Change links to your GitHub/LinkedIn
3. Update tech stack section with your tools
4. Modify dates and metrics to match your project

### To Change Design:
- Theme colors in `app/globals.css`
- Color scheme: Light background + blue/teal accents
- Animations already configured for smooth scrolling

### To Update Data:
- Edit data in `components/portfolio/*.tsx`
- Charts use realistic demo data
- Replace with actual project metrics

## Performance

- Fully optimized with Next.js 16
- Smooth scroll animations
- Responsive images
- Fast page loads
- SEO-friendly structure

## Target Audience

Perfect for applications to:
- **Data Science** roles
- **ML Engineer** positions
- **Analytics** teams
- **BI/Analytics Engineering**
- **Predictive Analytics** roles

## Key Metrics to Highlight

From the portfolio project:
- 35% reduction in stockouts
- 28% reduction in overstocking
- 12.8% forecast accuracy improvement
- $240K annual savings potential
- $450K+ revenue impact
- 4.8% YoY growth prediction
- 3.62% MAPE (Prophet model)

## Next Steps

1. **Customize** the content with your actual project details
2. **Deploy** to Vercel for free hosting
3. **Share** the portfolio link with recruiters/hiring managers
4. **Test** the interactive dashboard to showcase functionality
5. **Get feedback** from peers before sharing widely

## Technical Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Charts**: Recharts
- **Icons**: Lucide
- **Themes**: Light/Dark mode support
- **Animations**: CSS-based smooth scroll

---

Built with Next.js and designed for data science job applications.
