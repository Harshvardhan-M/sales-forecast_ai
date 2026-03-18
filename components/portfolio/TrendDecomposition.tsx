'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface TrendDecompositionProps {
  component: 'trend' | 'seasonal'
}

export default function TrendDecomposition({ component }: TrendDecompositionProps) {
  const generateData = () => {
    const data = []
    if (component === 'trend') {
      for (let i = 0; i < 24; i++) {
        data.push({
          month: i + 1,
          value: 8000 + i * 60 + Math.random() * 200,
        })
      }
    } else {
      for (let i = 0; i < 52; i++) {
        data.push({
          week: i + 1,
          value: 1000 + Math.sin(i / 8) * 300,
        })
      }
    }
    return data
  }

  const data = generateData()

  return (
    <div className="space-y-4">
      <h4 className="font-semibold text-foreground text-sm">
        {component === 'trend' ? 'Trend Component' : 'Seasonal Component'}
      </h4>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey={component === 'trend' ? 'month' : 'week'} 
            stroke="hsl(var(--muted-foreground))" 
          />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '4px',
            }}
            formatter={(value: number) => value.toFixed(0)}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={component === 'trend' ? 'hsl(var(--primary))' : 'hsl(var(--secondary))'} 
            dot={false}
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
      <p className="text-xs text-muted-foreground">
        {component === 'trend' 
          ? 'Long-term growth pattern showing consistent upward trend' 
          : 'Repeating seasonal pattern with peaks and troughs'}
      </p>
    </div>
  )
}
