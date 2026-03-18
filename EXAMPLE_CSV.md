# Example CSV Data

## Sample CSV File Format

### TechStore E-commerce (First 30 Days)

```csv
date,value
2023-01-01,4923.47
2023-01-02,4667.89
2023-01-03,4892.34
2023-01-04,5234.56
2023-01-05,5567.23
2023-01-06,6234.89
2023-01-07,7123.45
2023-01-08,5012.34
2023-01-09,4845.67
2023-01-10,5123.45
2023-01-11,5456.78
2023-01-12,5789.12
2023-01-13,6234.56
2023-01-14,7145.89
2023-01-15,5234.23
2023-01-16,4956.78
2023-01-17,5234.56
2023-01-18,5567.89
2023-01-19,5890.12
2023-01-20,6234.45
2023-01-21,7012.78
2023-01-22,5456.34
2023-01-23,5089.67
2023-01-24,5345.89
2023-01-25,5678.12
2023-01-26,5945.34
2023-01-27,6234.78
2023-01-28,7089.45
2023-01-29,5523.67
2023-01-30,4998.34
```

### Fashion Brand (First 30 Days)

```csv
date,value
2023-01-01,3234.56
2023-01-02,3012.34
2023-01-03,3145.67
2023-01-04,3367.89
2023-01-05,3456.23
2023-01-06,4123.45
2023-01-07,4456.78
2023-01-08,3345.23
2023-01-09,3123.67
2023-01-10,3234.89
2023-01-11,3456.12
2023-01-12,3678.45
2023-01-13,3890.78
2023-01-14,4234.56
2023-01-15,3567.89
2023-01-16,3345.23
2023-01-17,3456.78
2023-01-18,3678.90
2023-01-19,3834.12
2023-01-20,4012.45
2023-01-21,4234.78
2023-01-22,3567.23
2023-01-23,3345.67
2023-01-24,3456.89
2023-01-25,3678.12
2023-01-26,3845.34
2023-01-27,3956.78
2023-01-28,4134.56
2023-01-29,3645.23
2023-01-30,3456.67
```

### Grocery Chain (First 30 Days)

```csv
date,value
2023-01-01,7845.23
2023-01-02,7456.67
2023-01-03,7612.34
2023-01-04,8012.56
2023-01-05,8234.78
2023-01-06,9123.45
2023-01-07,9756.89
2023-01-08,8234.56
2023-01-09,7923.12
2023-01-10,8145.67
2023-01-11,8356.78
2023-01-12,8567.89
2023-01-13,8723.45
2023-01-14,9234.56
2023-01-15,8456.23
2023-01-16,8234.67
2023-01-17,8367.89
2023-01-18,8567.23
2023-01-19,8734.56
2023-01-20,8945.67
2023-01-21,9567.89
2023-01-22,8345.23
2023-01-23,8123.45
2023-01-24,8234.78
2023-01-25,8456.90
2023-01-26,8612.34
2023-01-27,8745.67
2023-01-28,9023.45
2023-01-29,8534.56
2023-01-30,8234.89
```

## How to Create Your Own CSV

### Step 1: Format Your Data

Create a text file with `.csv` extension containing:
- Header row: `date,value`
- Daily rows in YYYY-MM-DD format
- Sales values as numbers

### Step 2: Excel Example

In Excel:
1. Column A: Date (2023-01-01 format)
2. Column B: Sales Value (5000.00)
3. Save as → CSV UTF-8

### Step 3: Upload to Application

1. Open Sales Forecast Pro
2. Click "Upload Data" section
3. Drag & drop your CSV file
4. Click "Generate Forecast"

## Data Validation Rules

### ✓ Valid

```csv
date,value
2023-01-01,5000
2023-01-02,5100.50
2023-01-03,4950.75
```

### ✗ Invalid

```csv
date,value
01/01/2023,5000          ← Wrong date format
1-2-2023,five thousand   ← Non-numeric value
2023-01-01               ← Missing value
```

## Real-World Examples

### Weekly Pattern (Restaurant Sales)

```csv
date,value
2024-01-01,3000
2024-01-02,3200
2024-01-03,3400
2024-01-04,3500
2024-01-05,4000
2024-01-06,5000
2024-01-07,6000
2024-01-08,3100
2024-01-09,3300
```

Notice: Weekdays ~3500, Weekends ~5500+

### Seasonal Pattern (Holiday)

```csv
date,value
2023-10-01,5000
2023-11-01,6000
2023-11-15,8000
2023-11-20,12000
2023-11-23,15000
2023-11-24,18000
2023-11-27,12000
2023-12-01,14000
2023-12-25,16000
2024-01-01,6000
```

Notice: Sales spike in November-December

### Growth Trend (Startup)

```csv
date,value
2023-01-01,1000
2023-02-01,1150
2023-03-01,1320
2023-04-01,1520
2023-05-01,1750
2023-06-01,2010
2023-07-01,2310
2023-08-01,2660
2023-09-01,3060
```

Notice: ~15% month-over-month growth

## Tips for Realistic Data

1. **Minimum Data**: 30 days for short-term forecasting
2. **Optimal Data**: 730+ days (2 years) for seasonal patterns
3. **Date Consistency**: No gaps, continuous daily data
4. **Realistic Values**: Sales should be in same order of magnitude
5. **Add Patterns**: Include weekly/seasonal/trend patterns for better forecasts

## Troubleshooting CSV Issues

### Problem: "Invalid date format"
**Solution**: Use YYYY-MM-DD (e.g., 2023-12-25, not 12/25/2023)

### Problem: "No numeric value"
**Solution**: Ensure all sales values are numbers (5000, not "Five Thousand")

### Problem: "File too large"
**Solution**: Maximum 10MB. Split into 2-3 files if needed

### Problem: "Gaps in data detected"
**Solution**: Ensure every day has a value, no missing dates

## Sample Data Download Links

Click on any company in the "Select Company" panel to download:

- TechStore E-commerce → `techstore_2023_2024.csv`
- Fashion Brand Co → `fashionbrand_2023_2024.csv`
- Fresh Grocery Chain → `grocerychain_2023_2024.csv`
- Manufacturing Co → `manufacturing_2023_2024.csv`
- SaaS Company → `saascompany_2023_2024.csv`

---

**All sample data is realistic and designed for learning. Use your actual business data for real forecasting.**
