'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area,
  AreaChart,
} from 'recharts'

interface ForecastChartProps {
  data: {
    forecast: number[]
    upper: number[]
    lower: number[]
  }
}

export default function ForecastChart({ data }: ForecastChartProps) {
  // Prepare chart data
  const chartData = data.forecast.map((value, index) => ({
    day: index + 1,
    forecast: Math.round(value * 100) / 100,
    upper: Math.round(data.upper[index] * 100) / 100,
    lower: Math.round(data.lower[index] * 100) / 100,
  }))

  return (
    <div className="w-full space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Sales Forecast with Confidence Bands
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.2} />
                <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="hsl(var(--border))" 
              vertical={false}
            />
            <XAxis 
              dataKey="day" 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                color: 'hsl(var(--foreground))',
              }}
              formatter={(value: number) => value.toFixed(2)}
            />
            <Legend 
              wrapperStyle={{ color: 'hsl(var(--foreground))' }}
              itemStyle={{ color: 'hsl(var(--foreground))' }}
            />
            
            {/* Confidence band */}
            <Area
              type="monotone"
              dataKey="upper"
              stroke="none"
              fill="url(#colorConfidence)"
              name="Upper Bound"
            />
            <Area
              type="monotone"
              dataKey="lower"
              stroke="none"
              fill="url(#colorConfidence)"
              name="Lower Bound"
              stackId="1"
            />
            
            {/* Forecast line */}
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="hsl(var(--accent))"
              strokeWidth={3}
              dot={false}
              name="Forecast"
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-secondary/30 rounded-lg p-3 border border-border">
          <p className="text-xs text-muted-foreground">Min Forecast</p>
          <p className="text-lg font-semibold text-foreground">
            ${Math.min(...data.forecast).toFixed(0)}
          </p>
        </div>
        <div className="bg-secondary/30 rounded-lg p-3 border border-border">
          <p className="text-xs text-muted-foreground">Avg Forecast</p>
          <p className="text-lg font-semibold text-foreground">
            ${(data.forecast.reduce((a, b) => a + b, 0) / data.forecast.length).toFixed(0)}
          </p>
        </div>
        <div className="bg-secondary/30 rounded-lg p-3 border border-border">
          <p className="text-xs text-muted-foreground">Max Forecast</p>
          <p className="text-lg font-semibold text-foreground">
            ${Math.max(...data.forecast).toFixed(0)}
          </p>
        </div>
      </div>
    </div>
  )
}
