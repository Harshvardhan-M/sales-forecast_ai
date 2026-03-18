# CSV Files & Sample Data Guide

## Overview

The Sales Forecast Pro application now includes **5 realistic company datasets** with 2 years of daily historical sales data. Each dataset is generated with industry-specific patterns, seasonality, and trends to provide authentic forecasting experiences.

## Available Sample Datasets

### 1. TechStore E-commerce
- **File**: `techstore_2023_2024.csv`
- **Average Daily Sales**: $5,000
- **Characteristics**:
  - Electronics retailer with strong growth trend (15% YoY)
  - High seasonal peaks during holidays (November-December)
  - Weekend sales uplift (1.15x-1.35x multiplier)
  - Volatility: 15% (moderate with seasonal spikes)

**Use Case**: E-commerce businesses, tech retailers, online marketplaces

### 2. Fashion Brand Co
- **File**: `fashionbrand_2023_2024.csv`
- **Average Daily Sales**: $3,500
- **Characteristics**:
  - Fashion retail with seasonal collections
  - Spring (March-April) and Holiday (November-December) peaks
  - Trend: 8% growth
  - Higher volatility (18%) due to trend sensitivity
  - Weekend boost: 1.12x-1.2x

**Use Case**: Fashion retailers, apparel companies, seasonal businesses

### 3. Fresh Grocery Chain
- **File**: `grocerychain_2023_2024.csv`
- **Average Daily Sales**: $8,000
- **Characteristics**:
  - Most consistent sales pattern
  - Lowest volatility (8%) - reliable baseline sales
  - Slight seasonal variation (holiday periods boost)
  - Strong weekend pattern (1.15x-1.35x)
  - Low trend (3% growth)

**Use Case**: Grocery stores, essential retail, consistent business patterns

### 4. Manufacturing Co
- **File**: `manufacturing_2023_2024.csv`
- **Average Daily Sales**: $15,000
- **Characteristics**:
  - B2B manufacturing with order cycles
  - Weekday-focused sales (Mon-Fri peaks)
  - Weekends show significant dips (0.7x-0.85x)
  - Moderate growth trend (5%)
  - Business cycle seasonality

**Use Case**: Manufacturing, B2B sales, production companies

### 5. SaaS Company
- **File**: `saascompany_2023_2024.csv`
- **Average Daily Sales**: $12,000
- **Characteristics**:
  - Subscription revenue model
  - Consistent daily patterns (no weekly variation)
  - Strong growth trend (25% YoY) - fastest growing
  - Seasonal onboarding patterns (March, September back-to-school effect)
  - Low volatility (10%) - predictable revenue

**Use Case**: SaaS platforms, subscription services, recurring revenue businesses

## CSV File Format

All CSV files follow this simple 2-column format:

```
date,value
2023-01-01,5234.50
2023-01-02,4892.75
2023-01-03,5145.20
...
```

### Columns:
- **date**: YYYY-MM-DD format (daily)
- **value**: Sales in dollars (2 decimal places)

### Data Range:
- **Start Date**: 2023-01-01
- **End Date**: 2024-12-31 (or current date - 365 days)
- **Total Records**: ~730 days (2 years)

## How to Use Sample Data

### Option 1: Load from UI
1. Open the application
2. Go to "Select Company" section on the left
3. Click the company card
4. Click "Load Data" button
5. Data automatically loads for forecasting

### Option 2: Download CSV
1. Click the download icon on any company card
2. CSV file downloads to your computer
3. Upload via "Upload Data" section if needed

### Option 3: Using the API
```javascript
// Get CSV data for a company
const response = await fetch('/api/download-sample?company=techstore')
const csv = await response.text()
```

## Data Generation Algorithm

Each dataset is generated using a realistic mathematical model combining:

1. **Base Sales**: Company-specific average daily sales
2. **Trend**: Year-over-year growth or decline
3. **Seasonal Pattern**: Monthly variation (12-month cycle)
4. **Weekly Pattern**: Day-of-week patterns (e.g., weekends vs weekdays)
5. **Volatility**: Random noise and realistic fluctuations
6. **Autocorrelation**: Smoothed noise for realistic consecutive-day patterns

### Calculation:
```
FinalValue = BaseSales × Trend × SeasonalPattern × WeeklyPattern × (1 + Noise)
```

## Uploading Your Own CSV

You can also upload your own sales data in the same format:

1. Prepare a CSV file with `date` and `value` columns
2. Use the "Upload Data" section
3. Drag & drop or click to select file
4. Data validates and loads automatically

### Requirements:
- CSV format with headers
- `date` column in YYYY-MM-DD format
- `value` column with numeric sales data
- Minimum 30 days of data recommended
- Maximum 10 MB file size

## Realistic Data Features

The sample datasets are designed to be production-ready with:

✓ **Realistic Patterns**: Based on actual business patterns
✓ **Seasonal Cycles**: Holiday effects, back-to-school, quarterly patterns
✓ **Trend**: Growth or stability matching business lifecycle
✓ **Volatility**: Industry-appropriate noise levels
✓ **Autocorrelation**: Consecutive days are similar (realistic)
✓ **No Anomalies**: Clean data without artificial outliers
✓ **2 Years History**: Enough data for strong forecasting models

## Use Cases for Each Dataset

| Company | Best For | Forecast Horizon |
|---------|----------|------------------|
| TechStore | E-commerce, Growth businesses | 30-90 days |
| Fashion Brand | Seasonal retail, Fashion | 30 days (seasonal) |
| Grocery Chain | Baseline comparison, Stable business | 7-30 days |
| Manufacturing | B2B forecasting, Cycle analysis | 30-90 days |
| SaaS | Recurring revenue, Subscription | 7-90 days |

## Tips for Accurate Forecasting

1. **Use Adequate History**: All datasets have 2 years - optimal for most models
2. **Select Correct Model**:
   - Prophet: Best for data with strong seasonality (Fashion, TechStore)
   - ARIMA: Good for stable patterns (Grocery)
   - Ensemble: Balanced approach for all

3. **Set Appropriate Horizon**:
   - Short-term: 7-14 days
   - Medium-term: 30 days
   - Long-term: 90 days (higher uncertainty)

4. **Confidence Intervals**:
   - Conservative forecasts: 95% confidence
   - Normal forecasts: 90% confidence
   - Aggressive forecasts: 80% confidence

## Troubleshooting

### Data won't load?
- Check browser console for errors
- Verify CSV format matches requirements
- Ensure date format is YYYY-MM-DD

### Forecast is unrealistic?
- Use at least 30 days of historical data
- Check for missing dates in upload
- Try different models (Prophet vs ARIMA)

### Want different data?
- Adjust company-specific parameters in API
- Upload your own CSV file
- Generate custom data with your parameters

---

**Note**: All sample data is mathematically generated for demonstration purposes. Real business forecasting requires actual historical data.
