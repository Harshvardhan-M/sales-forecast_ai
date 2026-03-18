# CSV Format Reference - Complete Guide

## The Simplest Format

```csv
date,value
2023-01-01,5000
2023-01-02,5100
2023-01-03,4950
```

That's it. Two columns, two headers, daily data.

---

## Detailed Specification

### Column 1: Date
- **Format**: YYYY-MM-DD (ISO 8601)
- **Example**: 2023-01-15, 2024-12-31
- **NOT valid**: 01/15/2023, 1-15-2023, 15/01/2023
- **Required**: Yes, one per day
- **Order**: Ascending (oldest to newest)

### Column 2: Value
- **Type**: Numeric (decimal)
- **Examples**: 5000, 5000.50, 1234.99
- **Decimals**: 0-2 recommended
- **NOT valid**: $5,000, "Five Thousand", 5,000 (comma)
- **Range**: Typically 0 - 999,999,999
- **Required**: Yes, one per day

### File Requirements
- **Format**: Plain text CSV
- **Extension**: .csv
- **Encoding**: UTF-8
- **Max Size**: 10 MB
- **Min Data**: 30 days
- **Max Data**: No limit (tested with 10 years)
- **Line Breaks**: Unix (LF) or Windows (CRLF) both OK

---

## Valid Examples

### Example 1: Basic Format
```csv
date,value
2023-01-01,5000
2023-01-02,5100
2023-01-03,4950
2023-01-04,5200
2023-01-05,5300
```

### Example 2: Two Decimals
```csv
date,value
2023-01-01,5000.00
2023-01-02,5100.50
2023-01-03,4950.75
```

### Example 3: Variable Decimals
```csv
date,value
2023-01-01,5000
2023-01-02,5100.5
2023-01-03,4950.75
```

### Example 4: Larger Values
```csv
date,value
2023-01-01,50000
2023-01-02,51000.50
2023-01-03,49500.75
```

### Example 5: 30 Days of Data
```csv
date,value
2024-01-01,5234.50
2024-01-02,4892.75
2024-01-03,5145.20
2024-01-04,5567.88
2024-01-05,5678.34
2024-01-06,6234.56
2024-01-07,7123.45
2024-01-08,5456.78
2024-01-09,5089.12
2024-01-10,5234.56
2024-01-11,5567.89
2024-01-12,5890.12
2024-01-13,6234.45
2024-01-14,7012.78
2024-01-15,5234.23
2024-01-16,4956.78
2024-01-17,5345.56
2024-01-18,5678.89
2024-01-19,5945.12
2024-01-20,6234.34
2024-01-21,7089.45
2024-01-22,5523.67
2024-01-23,4998.34
2024-01-24,5345.78
2024-01-25,5678.90
2024-01-26,5912.34
2024-01-27,6234.56
2024-01-28,7045.67
2024-01-29,5456.34
2024-01-30,5123.89
```

---

## Invalid Examples (Don't Do These)

### ❌ Wrong Date Format
```csv
date,value
01/01/2023,5000          ← MM/DD/YYYY not valid
January 1,5000            ← Text date not valid
2023-1-1,5000             ← Missing leading zeros not valid
1/1/23,5000               ← Short year not valid
```

### ❌ Missing Header
```csv
2023-01-01,5000
2023-01-02,5100
2023-01-03,4950
```
**Error**: No header row!

### ❌ Wrong Column Order
```csv
value,date
5000,2023-01-01
5100,2023-01-02
```
**Error**: Columns reversed!

### ❌ Non-Numeric Values
```csv
date,value
2023-01-01,Five Thousand
2023-01-02,5100
2023-01-03,Four Thousand Nine Hundred Fifty
```
**Error**: Use numbers only!

### ❌ Formatted Numbers
```csv
date,value
2023-01-01,$5,000.00
2023-01-02,5,100.00
2023-01-03,4950
```
**Error**: Remove $ and commas!

### ❌ Missing Values
```csv
date,value
2023-01-01,5000
2023-01-02,
2023-01-03,4950
```
**Error**: Missing value on Jan 2!

### ❌ Missing Dates (Gaps)
```csv
date,value
2023-01-01,5000
2023-01-05,5100
2023-01-10,4950
```
**Error**: Gaps from Jan 2-4, Jan 6-9!

### ❌ Duplicate Dates
```csv
date,value
2023-01-01,5000
2023-01-01,5100
2023-01-02,4950
```
**Error**: Two entries for same date!

### ❌ Extra Columns
```csv
date,value,category,region
2023-01-01,5000,Sales,North
2023-01-02,5100,Sales,South
```
**Error**: Extra columns not needed!

---

## Creating Your CSV

### Option 1: Excel
1. Open Excel
2. Column A: Dates (2023-01-01, etc.)
3. Column B: Sales values
4. Save As → CSV (Comma delimited)
5. Click "Don't show again" on format warnings
6. Done!

### Option 2: Google Sheets
1. Open Google Sheets
2. Column A: Dates
3. Column B: Values
4. File → Download → CSV
5. Done!

### Option 3: Text Editor
1. Open Notepad or VS Code
2. Type:
   ```
   date,value
   2023-01-01,5000
   2023-01-02,5100
   ```
3. Save as `sales.csv`
4. Done!

### Option 4: Command Line
```bash
# Create with echo
echo "date,value" > sales.csv
echo "2023-01-01,5000" >> sales.csv
echo "2023-01-02,5100" >> sales.csv
```

### Option 5: Python
```python
import csv
from datetime import datetime, timedelta

data = [['date', 'value']]
date = datetime(2023, 1, 1)

for i in range(730):
    sales = 5000 + (i * 2)
    data.append([date.strftime('%Y-%m-%d'), sales])
    date += timedelta(days=1)

with open('sales.csv', 'w', newline='') as f:
    writer = csv.writer(f)
    writer.writerows(data)
```

---

## Uploading to App

### Step 1: Prepare File
- ✓ Ensure CSV format
- ✓ Test opening in text editor
- ✓ Verify dates are YYYY-MM-DD
- ✓ Verify values are numeric

### Step 2: Open App
- Go to http://localhost:3000
- Scroll to "Upload Data" section

### Step 3: Upload
- Option A: Drag & drop CSV onto upload area
- Option B: Click upload area and browse
- Wait for validation

### Step 4: Confirm
- See data loaded message
- Check "Loaded Data" info card
- Ready to forecast!

---

## Troubleshooting

### "Invalid date format"
**Problem**: Date not in YYYY-MM-DD
**Solution**: 
- Use date picker in Excel
- Format as YYYY-MM-DD
- Example: 2023-12-25, not 12/25/2023

### "No numeric value"
**Problem**: Value column contains text
**Solution**:
- Remove $ signs
- Remove commas
- Use numbers only
- Example: 5000 not $5,000

### "File too large"
**Problem**: CSV exceeds 10 MB
**Solution**:
- Reduce date range (use 2 years instead of 10)
- Aggregate data (use weekly instead of daily)
- Remove extra columns

### "Gaps detected"
**Problem**: Missing dates in sequence
**Solution**:
- Ensure one row per day
- No skipped dates
- Fill in missing dates with estimated values

### "Date out of order"
**Problem**: Dates not sorted ascending
**Solution**:
- Sort oldest date first
- Sort newest date last
- Excel: Data → Sort

---

## Common Patterns

### Daily Retail Sales
```csv
date,value
2024-01-01,2000
2024-01-02,2100
2024-01-03,2050
2024-01-04,2200
2024-01-05,2300
2024-01-06,3000
2024-01-07,3500
```
*Note: Weekend higher*

### E-commerce with Growth
```csv
date,value
2024-01-01,5000
2024-02-01,5300
2024-03-01,5620
2024-04-01,5950
```
*Note: ~6% monthly growth*

### Seasonal Business
```csv
date,value
2024-01-01,3000
2024-06-01,5000
2024-11-01,10000
2024-12-01,15000
```
*Note: Holiday spike*

### Manufacturing B2B
```csv
date,value
2024-01-01,15000
2024-01-02,15500
2024-01-03,14800
2024-01-04,16000
2024-01-05,16200
```
*Note: Business day variation*

---

## Data Quality Checklist

Before uploading, verify:

- [ ] File is .csv format
- [ ] File is UTF-8 encoded
- [ ] First row is: date,value
- [ ] Dates are YYYY-MM-DD
- [ ] Dates in ascending order
- [ ] No gaps in dates
- [ ] No duplicate dates
- [ ] All values are numeric
- [ ] Values are reasonable
- [ ] At least 30 days data

---

## Excel Tips

### Creating in Excel
1. Column A: Insert → Date (Jan 1, 2023)
2. Drag down to fill dates
3. Column B: Enter sales values
4. Select all data
5. File → Save As → CSV

### Converting to Correct Format
```
Wrong: 01/01/2023
Right: 2023-01-01

Wrong: "5,000"
Right: 5000

Wrong: $5000
Right: 5000
```

### Formatting Dates
1. Select column A
2. Right-click → Format Cells
3. Choose Date
4. Format as YYYY-MM-DD
5. Click OK

---

## Command Line Examples

### Check Format
```bash
head -5 sales.csv
# Should show:
# date,value
# 2023-01-01,5000
# etc.
```

### Count Rows
```bash
wc -l sales.csv
# Should be 731 (header + 730 days)
```

### Validate Dates
```bash
cut -d',' -f1 sales.csv | grep -v 'date' | sort
# Check all dates are valid
```

---

## Summary

**The Perfect CSV**:
```csv
date,value
2023-01-01,5000.00
2023-01-02,5100.50
...continue daily...
2024-12-31,6200.75
```

**Three Rules**:
1. Date format: YYYY-MM-DD ✓
2. Numeric values only ✓
3. One row per day ✓

**You're ready!**

---

## Still Need Help?

1. Download a sample CSV from the app
2. Open it to see exact format
3. Copy the format for your data
4. Upload to app

---

**Questions? Check CSV_GUIDE.md for complete documentation.**
