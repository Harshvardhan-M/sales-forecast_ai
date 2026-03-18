# Sales Forecast Pro - Quick Reference Card

## 🎯 Getting Started (2 minutes)

### Step 1: Load Data
Choose one:
- **Option A**: Click company card → "Load Data" (easiest)
- **Option B**: Upload CSV file → "Upload Data" (your data)

### Step 2: Configure Forecast
Set parameters:
- **Model**: Prophet (default), ARIMA, or Ensemble
- **Horizon**: 7, 30, or 90 days ahead
- **Confidence**: 80%, 90%, or 95%
- **Seasonality**: Toggle on/off

### Step 3: Generate Forecast
- Click "Generate Forecast" button
- Wait for analysis (demo mode: instant)
- View results in charts

---

## 📊 Understanding the Results

### Forecast Chart
- **Blue line**: Your historical sales
- **Orange line**: Predicted sales
- **Shaded areas**: Confidence band (uncertainty)

### Error Metrics
- **MAE**: Average error (dollars)
- **RMSE**: Root mean square error (penalizes big mistakes)
- **MAPE**: Mean absolute percentage error (%)

### Interpretation
- Lower metrics = more accurate model
- Wide confidence band = high uncertainty
- Tight confidence band = confident prediction

---

## 🏢 Company Datasets

| Company | Type | Pattern | Growth | Use Case |
|---------|------|---------|--------|----------|
| **TechStore** | E-commerce | 🔴 Seasonal | 15% | Tech retailers |
| **Fashion** | Retail | 🟠 Seasonal | 8% | Fashion stores |
| **Grocery** | Retail | 🟢 Stable | 3% | Grocery stores |
| **Manufacturing** | B2B | 🟡 Cyclical | 5% | Production |
| **SaaS** | Subscription | 🔵 Growing | 25% | Subscription |

---

## 📁 CSV File Format

```
date,value
2023-01-01,5000
2023-01-02,5100
2023-01-03,4950
```

**Rules**:
- ✓ Date format: YYYY-MM-DD
- ✓ Numeric values only
- ✓ Minimum: 30 days
- ✓ Maximum: 10 MB file

---

## 🎛️ Forecast Settings Guide

### Model Selection

**Prophet** (Default)
- Best for: Seasonal data
- Companies: TechStore, Fashion
- Forecast: 30-90 days
- Accuracy: Good for trends

**ARIMA**
- Best for: Stable data
- Companies: Grocery
- Forecast: 7-30 days
- Accuracy: Good for patterns

**Ensemble**
- Best for: Hybrid approach
- Companies: All
- Forecast: 30 days
- Accuracy: Balanced

### Horizon (How far ahead)

**7 Days**
- For: Weekly planning
- Accuracy: Very high
- Use: Inventory management

**30 Days**
- For: Monthly planning
- Accuracy: High
- Use: Budget forecasting

**90 Days**
- For: Quarterly planning
- Accuracy: Moderate
- Use: Strategic planning

### Confidence Level

**95% Confidence** (Conservative)
- Wider range
- More cautious planning
- Better for risk-averse

**90% Confidence** (Balanced)
- Mid-range
- Practical planning
- Most common choice

**80% Confidence** (Aggressive)
- Narrower range
- Optimistic planning
- Good for analysis

---

## 💡 Pro Tips

### For Seasonal Businesses
- ✓ Use **Prophet** model
- ✓ Enable seasonality toggle
- ✓ Set 30-90 day horizon
- ✓ Use 95% confidence

### For Stable Businesses
- ✓ Use **ARIMA** model
- ✓ Disable seasonality if flat
- ✓ Set 7-30 day horizon
- ✓ Use 90% confidence

### For Growing Businesses
- ✓ Use **Ensemble** model
- ✓ Enable seasonality
- ✓ Set 90 day horizon
- ✓ Use 80-90% confidence

### General Best Practices
1. **Start with 2 years data** (if available)
2. **Use 30-day forecasts** first
3. **Compare models** side-by-side
4. **Monitor accuracy** over time
5. **Adjust seasonality** based on your business

---

## 🚀 Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Dark Mode | No shortcut (use button) |
| Download CSV | Right-click company card |
| Load Data | Click company card |
| Generate | Click button or Enter |

---

## ❓ FAQ

**Q: Why is the confidence band so wide?**
A: Your data might have high volatility. Try 30-day forecasts instead of 90-day.

**Q: Can I use my own data?**
A: Yes! Use the "Upload Data" section with a CSV file in the right format.

**Q: Which model should I use?**
A: Try Prophet first (works for most data). Switch to ARIMA for stable data.

**Q: How accurate are the forecasts?**
A: Error metrics (MAPE) tell you. < 5% is excellent, < 15% is good.

**Q: Can I download the data?**
A: Yes! Click the download icon on any company card to get the CSV.

**Q: What does seasonality toggle do?**
A: Turns seasonal pattern detection on/off. Enable for retail, disable for manufacturing.

---

## 📞 Troubleshooting

| Problem | Solution |
|---------|----------|
| Data won't load | Check CSV format (date,value) |
| Forecast takes long | Demo mode should be instant |
| Error is high (MAPE > 30%) | Use shorter forecast horizon |
| Confidence band too wide | Try different model or more data |

---

## 📚 Learn More

- **CSV_GUIDE.md** - Complete data guide
- **EXAMPLE_CSV.md** - Example files and formats
- **IMPROVEMENTS_SUMMARY.md** - Feature details
- **README.md** - Full documentation

---

## 🎓 Key Concepts

| Term | Meaning |
|------|---------|
| **Forecast** | Predicted sales for future dates |
| **Seasonality** | Recurring patterns (weekly, monthly, yearly) |
| **Trend** | Overall direction (up, down, or flat) |
| **Volatility** | How much data bounces around |
| **Confidence Band** | Range where actual value might fall |
| **MAE** | Average prediction error |
| **RMSE** | Error penalizing big mistakes |
| **MAPE** | Percentage error (easier to understand) |

---

## ✨ Feature Highlights

✅ **5 Realistic Companies** - Different industries, different patterns
✅ **2 Years of Data** - Enough history for accurate forecasting
✅ **Multiple Models** - Prophet, ARIMA, Ensemble
✅ **Easy Upload** - Drag & drop your CSV
✅ **Download Data** - Export for external analysis
✅ **Dark/Light Mode** - Choose your preference
✅ **Instant Demo Mode** - No backend required
✅ **Professional Metrics** - MAE, RMSE, MAPE

---

**Ready to forecast? Pick a company and click "Load Data"!**
