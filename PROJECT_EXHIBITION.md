# Sales Forecast AI - Project Exhibition Document

## Project Overview

**Sales Forecast AI** is an intelligent demand forecasting web application that helps businesses predict future sales trends using multiple machine learning models. The application provides real-time visualizations, business impact analysis, and AI-powered insights through an interactive chat assistant.

### Problem Statement

Businesses struggle with inventory management due to inaccurate sales predictions, leading to:
- **Stockouts**: Lost revenue from unavailable products
- **Overstock**: Wasted capital on excess inventory
- **Inefficient Planning**: Inability to optimize supply chain operations

Our solution leverages time-series forecasting to provide accurate sales predictions with quantifiable business impact.

---

## What the Website Does

### 1. Data Input & Management
- **Multiple Input Methods**:
  - Drag-and-drop CSV file upload
  - File explorer selection
  - Pre-loaded sample data from 18+ companies
- **Data Validation**: Automatic CSV parsing (recognizes date and sales columns)
- **Company Database**: 18 diverse companies (retail, SaaS, healthcare, hospitality, etc.) with 2+ years of realistic daily sales data

### 2. Forecast Generation
- **Three ML Models**:
  - **ARIMA**: Statistical time-series model for short-term forecasts
  - **Prophet**: Facebook's robust model for seasonal patterns
  - **Ensemble**: Combined model for improved accuracy
- **Configurable Parameters**:
  - Forecast horizon (7-180 days)
  - Confidence intervals (80%, 90%, 95%)
  - Seasonality detection (daily/weekly/yearly patterns)

### 3. Advanced Analytics
- **Real-time Visualizations**: Interactive charts with confidence bands
- **Error Metrics**: MAE, RMSE, MAPE for model accuracy assessment
- **Anomaly Detection**: Statistical identification of unusual sales patterns
- **Trend Decomposition**: Separation of trend, seasonality, and residuals

### 4. Business Intelligence
- **ROI Calculator**: Quantifies savings from improved forecasting
  - Inventory holding cost reduction
  - Stockout prevention value
  - Working capital optimization
- **Industry-Specific Insights**: Context-aware recommendations
- **Impact Dashboard**: Visual representation of business benefits

### 5. AI Chat Assistant
- **Natural Language Interface**: Ask questions about forecasts
  - "What's the prediction for next week?"
  - "Show me the trend"
  - "What's the peak sales day?"
- **Contextual Responses**: AI provides insights based on loaded data
- **Always-On Help**: Assistant available throughout the forecasting process

### 6. Export & Reporting
- **CSV Download**: Export forecast data for external analysis
- **PDF Reports**: Generate professional reports (future enhancement)
- **API Integration**: RESTful endpoints for programmatic access

---

## Technology Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.1.6 | Modern React framework with SSR, API routes, and Turbopack bundler |
| **React** | 19.2.3 | UI component library with hooks and latest features |
| **TypeScript** | 5.7.3 | Type-safe JavaScript for robust development |
| **Tailwind CSS** | 3.4.17 | Utility-first CSS framework for responsive design |
| **Recharts** | 2.15.0 | Interactive chart library for data visualizations |
| **Radix UI** | Latest | Unstyled, accessible UI component primitives |
| **Lucide React** | 0.544 | Professional icon library (24x24 SVG icons) |
| **React Hook Form** | 7.54.1 | Lightweight form validation and management |
| **Zod** | 3.24.1 | TypeScript-first schema validation |

### Backend
| Technology | Purpose |
|-----------|---------|
| **Next.js API Routes** | Serverless backend endpoints for data processing |
| **Node.js** | JavaScript runtime for backend logic |
| **File System API** | CSV parsing and data processing |

### Optional Python ML Backend
| Technology | Purpose |
|-----------|---------|
| **FastAPI** | Modern Python web framework for ML API |
| **Prophet** | Facebook's time-series forecasting library |
| **Statsmodels** | ARIMA and advanced statistical models |
| **Pandas** | Data manipulation and time-series analysis |
| **NumPy** | Numerical computations for forecasting |
| **Scikit-learn** | ML utilities and preprocessing |

### Deployment & DevOps
| Service | Purpose |
|---------|---------|
| **Vercel** | Frontend hosting with serverless functions |
| **Railway/Render** | Python backend deployment (optional) |
| **GitHub** | Version control and collaboration |
| **Environment Variables** | Secure configuration management |

### Development Tools
| Tool | Purpose |
|------|---------|
| **pnpm** | Fast, disk-efficient package manager |
| **Turbopack** | Next.js bundler for faster builds |
| **PostCSS** | CSS transformation and optimization |
| **ESLint** | Code quality and style checking |
| **Autoprefixer** | Automatic CSS vendor prefixing |

---

## Key Features & Highlights

### 1. Professional UI/UX
- Clean, Microsoft-inspired design with professional blues and whites
- Responsive layout (desktop, tablet, mobile)
- Smooth animations and transitions
- Intuitive navigation with clear visual hierarchy

### 2. Data-Driven Insights
- 18+ pre-loaded company datasets with realistic patterns
- Industry-specific seasonality (retail peaks, healthcare winter surge, etc.)
- Configurable forecast parameters for different use cases

### 3. Advanced ML Capabilities
- Multiple forecasting algorithms for comparison
- Confidence interval bands for uncertainty quantification
- Anomaly detection for data quality assessment
- Trend decomposition for pattern understanding

### 4. Business Impact Analysis
- Quantifiable ROI from improved forecasting
- Inventory optimization recommendations
- Stockout prevention valuation
- Decision support through AI chat

### 5. Production-Ready Architecture
- Demo mode (fully functional without backend)
- Scalable API design for enterprise integration
- Security best practices (input validation, error handling)
- Performance optimized (Turbopack, code splitting)

### 6. User-Friendly Data Upload
- Drag-and-drop CSV upload
- File explorer alternative
- Automatic CSV format validation
- Clear error messages for troubleshooting

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │          NEXT.JS FRONTEND (React 19)                     │   │
│  │                                                           │   │
│  │  ┌─────────────────┐  ┌──────────────────┐              │   │
│  │  │  Upload Panel   │  │  Chart Viewer    │              │   │
│  │  │ (Drag & Drop)   │  │ (Recharts)       │              │   │
│  │  └─────────────────┘  └──────────────────┘              │   │
│  │                                                           │   │
│  │  ┌─────────────────┐  ┌──────────────────┐              │   │
│  │  │ Config Panel    │  │ AI Chat Sidebar  │              │   │
│  │  │ (Model Select)  │  │ (Conversational) │              │   │
│  │  └─────────────────┘  └──────────────────┘              │   │
│  │                                                           │   │
│  │  ┌─────────────────┐  ┌──────────────────┐              │   │
│  │  │ Metrics Display │  │ Business Impact  │              │   │
│  │  │ (MAE,RMSE,MAPE)│  │ Calculator       │              │   │
│  │  └─────────────────┘  └──────────────────┘              │   │
│  └──────────────────────────────────────────────────────────┘   │
│                            ↕ (HTTP)                              │
├─────────────────────────────────────────────────────────────────┤
│                     NEXT.JS API ROUTES                           │
│                      (Serverless)                                │
│                                                                   │
│  POST /api/forecast    → CSV Processing + Demo Forecasting      │
│  POST /api/chat        → AI Response Generation                  │
│  GET  /api/sample      → Load Sample Data                        │
│  POST /api/upload      → CSV Validation & Parsing                │
├─────────────────────────────────────────────────────────────────┤
│         OPTIONAL PYTHON BACKEND (FastAPI)                        │
│         Deployed on Railway/Render                               │
│                                                                   │
│  ├─ Prophet Model      → Robust time-series forecasting         │
│  ├─ ARIMA Model        → Statistical forecasting                │
│  ├─ Ensemble           → Combined predictions                    │
│  └─ Anomaly Detection  → Statistical outlier identification      │
└─────────────────────────────────────────────────────────────────┘
```

---

## How It Works: Step-by-Step

### 1. User Uploads Data
```
User selects/drops CSV → Validation → Parsing → Display summary
```

### 2. Configures Forecast
```
Select Model → Set Horizon → Choose Confidence → Enable Seasonality
```

### 3. Generate Predictions
```
Backend processes → ML model runs → Results returned → Visualized
```

### 4. Analyze Results
```
View charts → Check metrics → Calculate ROI → Ask AI questions
```

### 5. Export/Share
```
Download CSV → Generate report → Share insights → Make decisions
```

---

## Data Flow

1. **CSV Upload** → Parsed into date/value arrays
2. **Preprocessing** → Handling missing values, outlier detection
3. **Model Selection** → ARIMA, Prophet, or Ensemble
4. **Forecasting** → Generate predictions with confidence intervals
5. **Validation** → Calculate error metrics (MAE, RMSE, MAPE)
6. **Visualization** → Interactive Recharts with trend lines
7. **Business Analysis** → ROI and impact calculations
8. **AI Insights** → Chat-based contextual recommendations

---

## Performance Characteristics

- **Frontend Load Time**: < 2 seconds (optimized with Turbopack)
- **CSV Processing**: < 1 second for typical datasets (< 10K rows)
- **Forecast Generation**: 
  - Demo Mode: < 500ms
  - Prophet Backend: 2-5 seconds
  - ARIMA Backend: 1-2 seconds
- **Visualization Rendering**: < 200ms
- **Responsive**: Works on all modern browsers (Chrome, Firefox, Safari, Edge)

---

## Use Cases

1. **Retail Companies** - Inventory optimization for seasonal products
2. **E-commerce** - Demand planning for flash sales and promotions
3. **Manufacturing** - Production scheduling based on demand forecast
4. **SaaS Companies** - Revenue forecasting for subscription services
5. **Healthcare** - Supply chain planning for medical products
6. **Hospitality** - Occupancy and staffing predictions
7. **Food & Beverage** - Inventory management for perishables

---

## Innovation & Unique Features

1. **AI Chat Interface** - Natural language interaction with forecasts
2. **Demo Mode** - Fully functional without backend dependency
3. **Business Impact Calculator** - Quantifies ROI from better forecasts
4. **18+ Pre-loaded Companies** - Realistic datasets across industries
5. **Multi-model Comparison** - ARIMA vs Prophet vs Ensemble
6. **Production-Ready** - Can be deployed immediately to production
7. **Responsive Design** - Works seamlessly on all devices

---

## Deployment Ready

The application is production-ready and can be deployed in minutes:

- **Frontend**: Deploy to Vercel with one click
- **Backend** (Optional): Deploy Python service to Railway or Render
- **Environment Variables**: Configured for easy customization
- **Scalability**: Serverless architecture scales automatically

---

## Team Credentials

- **Harshvardhan** (24BCE10079)
- **Smaran** (24BCE10035)
- **Parth** (24BCE10528)
- **Saswat** (24BCE10017)
- **Devang** (24BCE11332)

---

## Future Enhancements

- Real-time data integration from APIs
- PDF report generation
- Multi-currency support
- Advanced what-if scenarios
- Model performance benchmarking
- Integration with ERP systems
- Mobile app (React Native)
- Real-time collaboration features

---

## Conclusion

Sales Forecast AI is a comprehensive, production-ready solution for business demand forecasting. By combining multiple ML algorithms, intuitive UI, and actionable business insights, it empowers companies to make data-driven inventory and sales decisions.
