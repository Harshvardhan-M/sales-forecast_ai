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
  ReferenceLine,
  Scatter,
  ScatterChart,
} from 'recharts'
import { AlertTriangle } from 'lucide-react'

interface AnomalyDetectionProps {
  historical: any[]
  anomalies: any[]
}

export default function AnomalyDetection({
  historical,
  anomalies,
}: AnomalyDetectionProps) {
  // Prepare chart data
  const chartData = anomalies.map((item: any, index: number) => ({
    day: index,
    value: item.value,
    isAnomaly: item.isAnomaly ? 1 : 0,
    isAnomalyBoolean: item.isAnomaly || false,
  }))

  // Calculate mean and std for reference line
  const values = historical.map((d: any) => d.value || 0)
  const mean = values.reduce((a: number, b: number) => a + b, 0) / values.length
  const variance =
    values.reduce((sum: number, v: number) => sum + Math.pow(v - mean, 2), 0) / values.length
  const stdDev = Math.sqrt(variance)

  const anomalyCount = chartData.filter((d: any) => d.isAnomalyBoolean).length
  const anomalyRate = ((anomalyCount / chartData.length) * 100).toFixed(1)

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Anomaly Detection</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Unusual patterns detected in your historical data
        </p>

        <ResponsiveContainer width="100%" height={350}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
            />
            <XAxis
              type="number"
              dataKey="day"
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              type="number"
              dataKey="value"
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              cursor={{ strokeDasharray: '3 3' }}
            />

            {/* Normal data points */}
            <Scatter
              name="Normal"
              data={chartData.filter((d: any) => !d.isAnomalyBoolean)}
              fill="hsl(var(--accent))"
              fillOpacity={0.6}
            />

            {/* Anomalies */}
            <Scatter
              name="Anomaly"
              data={chartData.filter((d: any) => d.isAnomalyBoolean)}
              fill="hsl(var(--destructive))"
              shape="diamond"
              fillOpacity={1}
            />

            {/* Mean reference line */}
            <ReferenceLine
              y={mean}
              stroke="hsl(var(--muted-foreground))"
              strokeDasharray="5 5"
              label={{ value: 'Mean', position: 'insideTopRight', offset: -10 }}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-secondary/30 rounded-lg p-4 border border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase">Total Anomalies</p>
          <p className="text-2xl font-bold text-destructive mt-2">{anomalyCount}</p>
          <p className="text-xs text-muted-foreground mt-1">
            {anomalyRate}% of data points
          </p>
        </div>

        <div className="bg-secondary/30 rounded-lg p-4 border border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase">Std Deviation</p>
          <p className="text-2xl font-bold text-foreground mt-2">
            {stdDev.toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Data variability
          </p>
        </div>
      </div>

      {/* Insights */}
      {anomalyCount > 0 && (
        <div className="bg-amber-500/10 rounded-lg p-4 border border-amber-500/20 flex gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-900">Anomalies Detected</p>
            <p className="text-sm text-amber-800 mt-1">
              {anomalyCount} unusual values found. These may indicate special events, promotions,
              or data quality issues. Consider adjusting your forecast parameters or investigating
              the cause of these spikes.
            </p>
          </div>
        </div>
      )}

      {anomalyCount === 0 && (
        <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
          <p className="text-sm text-green-900">
            <span className="font-semibold">Clean Data:</span> No anomalies detected. Your data appears to follow normal patterns.
          </p>
        </div>
      )}
    </div>
  )
}
