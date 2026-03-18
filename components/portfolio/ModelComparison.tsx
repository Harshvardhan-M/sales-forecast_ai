'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const data = [
  { metric: 'MAE', ARIMA: 342.5, Prophet: 298.75 },
  { metric: 'RMSE', ARIMA: 487.32, Prophet: 421.18 },
  { metric: 'MAPE (%)', ARIMA: 4.15, Prophet: 3.62 },
]

export default function ModelComparison() {
  return (
    <div className="space-y-6">
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="metric" stroke="hsl(var(--muted-foreground))" />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '4px',
            }}
          />
          <Legend />
          <Bar dataKey="ARIMA" fill="hsl(var(--primary))" />
          <Bar dataKey="Prophet" fill="hsl(var(--secondary))" />
        </BarChart>
      </ResponsiveContainer>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-primary/5 rounded border border-primary/20">
          <p className="text-sm text-muted-foreground mb-1">Mean Absolute Error (MAE)</p>
          <p className="text-sm"><span className="text-foreground font-semibold">Prophet:</span> $298.75</p>
          <p className="text-xs text-muted-foreground mt-1">13% better than ARIMA</p>
        </div>
        <div className="p-4 bg-secondary/5 rounded border border-secondary/20">
          <p className="text-sm text-muted-foreground mb-1">Root Mean Squared Error (RMSE)</p>
          <p className="text-sm"><span className="text-foreground font-semibold">Prophet:</span> $421.18</p>
          <p className="text-xs text-muted-foreground mt-1">13.6% better than ARIMA</p>
        </div>
        <div className="p-4 bg-accent/5 rounded border border-accent/20">
          <p className="text-sm text-muted-foreground mb-1">Mean Absolute Percentage Error (MAPE)</p>
          <p className="text-sm"><span className="text-foreground font-semibold">Prophet:</span> 3.62%</p>
          <p className="text-xs text-muted-foreground mt-1">12.8% better than ARIMA</p>
        </div>
      </div>

      <div className="bg-primary/5 p-6 rounded border border-primary/20">
        <h4 className="font-semibold text-foreground mb-3">Recommendation: Prophet Model</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>✓ Superior accuracy across all metrics</li>
          <li>✓ Better handling of multiple seasonality patterns</li>
          <li>✓ More robust to outliers and anomalies</li>
          <li>✓ Easier to tune and interpret for stakeholders</li>
          <li>✓ Recommended for production deployment</li>
        </ul>
      </div>
    </div>
  )
}
