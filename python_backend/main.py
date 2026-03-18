"""
Sales Forecast Pro - FastAPI Backend
Provides ML-powered forecasting using ARIMA, Prophet, and Ensemble methods
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np
import logging
from typing import List, Optional
import json

# Initialize logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="Sales Forecast API",
    description="AI-powered demand forecasting service",
    version="1.0.0"
)

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request/Response models
class ForecastRequest(BaseModel):
    timeseries: List[float]
    model: str = "prophet"
    horizon: int = 30
    confidence_level: int = 95
    seasonality: bool = True

class ForecastResponse(BaseModel):
    forecast: List[float]
    upper: List[float]
    lower: List[float]
    metrics: dict
    anomalies: Optional[List[dict]] = None
    model_used: str

# Forecasting implementations
class ForecastingEngine:
    @staticmethod
    def detect_anomalies(data: List[float], threshold: float = 2.5) -> List[dict]:
        """Detect anomalies using statistical methods"""
        mean = np.mean(data)
        std = np.std(data)
        
        anomalies = []
        for i, value in enumerate(data):
            z_score = abs((value - mean) / std) if std > 0 else 0
            anomalies.append({
                "index": i,
                "value": value,
                "is_anomaly": z_score > threshold
            })
        return anomalies

    @staticmethod
    def calculate_metrics(actual: List[float], predicted: List[float]) -> dict:
        """Calculate forecast error metrics"""
        actual = np.array(actual)
        predicted = np.array(predicted[:len(actual)])
        
        # Mean Absolute Error
        mae = np.mean(np.abs(actual - predicted))
        
        # Root Mean Squared Error
        rmse = np.sqrt(np.mean((actual - predicted) ** 2))
        
        # Mean Absolute Percentage Error
        mape = np.mean(np.abs((actual - predicted) / (actual + 1e-10))) * 100
        
        return {
            "mae": round(float(mae), 2),
            "rmse": round(float(rmse), 2),
            "mape": round(float(mape), 2)
        }

    @staticmethod
    def forecast_arima(data: List[float], horizon: int, confidence_level: int) -> tuple:
        """ARIMA forecasting"""
        try:
            from statsmodels.tsa.arima.model import ARIMA
            
            data = np.array(data)
            model = ARIMA(data, order=(1, 1, 1))
            fitted_model = model.fit()
            
            forecast_result = fitted_model.get_forecast(steps=horizon)
            forecast = forecast_result.predicted_mean.values
            
            # Calculate confidence interval
            conf_int = forecast_result.conf_int(alpha=(100-confidence_level)/100)
            lower = conf_int.iloc[:, 0].values
            upper = conf_int.iloc[:, 1].values
            
            return forecast.tolist(), upper.tolist(), lower.tolist()
        except Exception as e:
            logger.error(f"ARIMA forecast failed: {e}")
            raise

    @staticmethod
    def forecast_prophet(data: List[float], horizon: int, confidence_level: int, seasonality: bool) -> tuple:
        """Prophet forecasting"""
        try:
            from prophet import Prophet
            import pandas as pd
            
            # Prepare data for Prophet
            df = pd.DataFrame({
                'ds': pd.date_range(start='2020-01-01', periods=len(data), freq='D'),
                'y': data
            })
            
            # Create and fit model
            model = Prophet(
                yearly_seasonality=seasonality,
                weekly_seasonality=seasonality,
                daily_seasonality=False,
                interval_width=(confidence_level / 100)
            )
            model.fit(df)
            
            # Generate forecast
            future = model.make_future_dataframe(periods=horizon)
            forecast_df = model.predict(future)
            
            forecast = forecast_df['yhat'].tail(horizon).values
            upper = forecast_df['yhat_upper'].tail(horizon).values
            lower = forecast_df['yhat_lower'].tail(horizon).values
            
            return forecast.tolist(), upper.tolist(), lower.tolist()
        except Exception as e:
            logger.error(f"Prophet forecast failed: {e}")
            raise

    @staticmethod
    def forecast_ensemble(data: List[float], horizon: int, confidence_level: int, seasonality: bool) -> tuple:
        """Ensemble forecasting - combines ARIMA and Prophet"""
        try:
            # Get both forecasts
            arima_forecast, arima_upper, arima_lower = ForecastingEngine.forecast_arima(
                data, horizon, confidence_level
            )
            prophet_forecast, prophet_upper, prophet_lower = ForecastingEngine.forecast_prophet(
                data, horizon, confidence_level, seasonality
            )
            
            # Simple average ensemble
            forecast = (np.array(arima_forecast) + np.array(prophet_forecast)) / 2
            upper = (np.array(arima_upper) + np.array(prophet_upper)) / 2
            lower = (np.array(arima_lower) + np.array(prophet_lower)) / 2
            
            return forecast.tolist(), upper.tolist(), lower.tolist()
        except Exception as e:
            logger.error(f"Ensemble forecast failed: {e}")
            raise

# API Routes
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "version": "1.0.0"}

@app.post("/forecast", response_model=ForecastResponse)
async def generate_forecast(request: ForecastRequest):
    """Generate sales forecast"""
    try:
        # Validate input
        if len(request.timeseries) < 7:
            raise HTTPException(
                status_code=400,
                detail="Minimum 7 data points required"
            )
        
        data = np.array(request.timeseries)
        
        # Validate data
        if np.any(~np.isfinite(data)):
            raise HTTPException(
                status_code=400,
                detail="Data contains invalid values (NaN or Inf)"
            )
        
        logger.info(f"Generating {request.model} forecast for {len(data)} data points")
        
        # Generate forecast based on selected model
        if request.model == "arima":
            forecast, upper, lower = ForecastingEngine.forecast_arima(
                request.timeseries, request.horizon, request.confidence_level
            )
            model_used = "ARIMA"
        elif request.model == "prophet":
            forecast, upper, lower = ForecastingEngine.forecast_prophet(
                request.timeseries, request.horizon, request.confidence_level, request.seasonality
            )
            model_used = "Prophet"
        elif request.model == "ensemble":
            forecast, upper, lower = ForecastingEngine.forecast_ensemble(
                request.timeseries, request.horizon, request.confidence_level, request.seasonality
            )
            model_used = "Ensemble"
        else:
            raise HTTPException(
                status_code=400,
                detail="Invalid model. Choose from: arima, prophet, ensemble"
            )
        
        # Calculate metrics using last 30 points as validation set
        validation_size = min(30, len(request.timeseries))
        metrics = ForecastingEngine.calculate_metrics(
            request.timeseries[-validation_size:],
            forecast[:validation_size]
        )
        
        # Detect anomalies
        anomalies = ForecastingEngine.detect_anomalies(request.timeseries)
        
        logger.info(f"Forecast generated successfully (MAPE: {metrics['mape']}%)")
        
        return ForecastResponse(
            forecast=forecast,
            upper=upper,
            lower=lower,
            metrics=metrics,
            anomalies=anomalies,
            model_used=model_used
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Forecast generation failed: {e}")
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )

@app.post("/batch-forecast")
async def batch_forecast(requests: List[ForecastRequest]):
    """Process multiple forecast requests"""
    results = []
    for req in requests:
        try:
            result = await generate_forecast(req)
            results.append({"success": True, "data": result})
        except HTTPException as e:
            results.append({"success": False, "error": e.detail})
    return results

@app.get("/")
async def root():
    """API documentation"""
    return {
        "name": "Sales Forecast Pro API",
        "version": "1.0.0",
        "endpoints": {
            "health": "GET /health",
            "forecast": "POST /forecast",
            "batch": "POST /batch-forecast"
        },
        "models": ["arima", "prophet", "ensemble"]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
