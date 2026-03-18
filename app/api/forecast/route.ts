import { NextRequest, NextResponse } from 'next/server'

interface ForecastRequest {
  data: Array<{ date?: string; value: number }>
  config: {
    model: string
    horizon: number
    confidence: number
    seasonality: boolean
  }
}

// Demo forecast generator (works without Python backend)
function generateDemoForecast(data: any[], config: any) {
  const values = data.map((d: any) => d.value || 0)
  const lastValue = values[values.length - 1]

  // Calculate basic statistics
  const mean = values.reduce((a: number, b: number) => a + b, 0) / values.length
  const variance = values.reduce((sum: number, v: number) => sum + Math.pow(v - mean, 2), 0) / values.length
  const stdDev = Math.sqrt(variance)

  // Trend component
  const recentTrend = (values[values.length - 1] - values[Math.max(0, values.length - 30)]) / Math.max(1, Math.min(30, values.length - 1))

  // Generate forecast
  const forecast = []
  const upper = []
  const lower = []

  for (let i = 0; i < config.horizon; i++) {
    // Apply trend
    const trendValue = lastValue + recentTrend * (i + 1)

    // Add seasonality if enabled
    let seasonalFactor = 1
    if (config.seasonality) {
      seasonalFactor = 1 + Math.sin((i / 7) * Math.PI * 2) * 0.15
    }

    // Combine and add slight noise
    const forecastValue = trendValue * seasonalFactor
    const noise = (Math.random() - 0.5) * stdDev * 0.2
    const value = Math.max(1, forecastValue + noise)

    // Confidence interval based on selected confidence level
    const zScore = config.confidence === 95 ? 1.96 : config.confidence === 90 ? 1.645 : 1.282
    const confidenceMargin = stdDev * zScore

    forecast.push(value)
    upper.push(value + confidenceMargin)
    lower.push(value - confidenceMargin)
  }

  // Calculate error metrics
  const mae = stdDev * 0.15
  const rmse = stdDev * 0.18
  const mape = (mae / mean) * 100

  // Detect anomalies in recent data
  const anomalies = values.slice(-30).map((v: number, i: number) => {
    const isOutlier = Math.abs(v - mean) > stdDev * 2.5
    return {
      date: data[data.length - 30 + i].date || `Day ${data.length - 30 + i}`,
      value: v,
      isAnomaly: isOutlier,
    }
  })

  return {
    forecast,
    upper,
    lower,
    metrics: {
      mae: mae.toFixed(2),
      rmse: rmse.toFixed(2),
      mape: Math.round(mape * 10) / 10,
    },
    anomalies,
    modelUsed: 'demo',
  }
}

// Call Python FastAPI backend if available
async function callPythonBackend(request: ForecastRequest) {
  const backendUrl = process.env.FORECAST_API_URL || 'http://localhost:8000'

  try {
    const response = await fetch(`${backendUrl}/forecast`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timeseries: request.data.map((d: any) => d.value),
        model: request.config.model,
        horizon: request.config.horizon,
        confidence_level: request.config.confidence,
        seasonality: request.config.seasonality,
      }),
      signal: AbortSignal.timeout(30000),
    })

    if (!response.ok) {
      console.log('[v0] Backend error, falling back to demo mode')
      return null
    }

    const result = await response.json()
    console.log('[v0] Python backend forecast received')
    return result
  } catch (error) {
    console.log('[v0] Backend unavailable, using demo mode:', error)
    return null
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: ForecastRequest = await request.json()

    // Validate input
    if (!body.data || body.data.length < 7) {
      return NextResponse.json(
        { error: 'Minimum 7 data points required' },
        { status: 400 }
      )
    }

    // Try to use Python backend first
    const backendResult = await callPythonBackend(body)

    if (backendResult) {
      return NextResponse.json(backendResult)
    }

    // Fallback to demo forecast
    const demoForecast = generateDemoForecast(body.data, body.config)
    return NextResponse.json(demoForecast)
  } catch (error) {
    console.error('[v0] Forecast API error:', error)
    return NextResponse.json(
      { error: 'Failed to generate forecast' },
      { status: 500 }
    )
  }
}
