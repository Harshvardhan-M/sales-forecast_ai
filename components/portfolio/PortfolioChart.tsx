'use client'

import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface PortfolioChartProps {
  type: 'sales-trend' | 'seasonality'
}

export default function PortfolioChart({ type }: PortfolioChartProps) {
  const generateData = () => {
    if (type === 'sales-trend') {
      const data = []
      for (let i = 0; i < 24; i++) {
        const month = new Date(2022, i % 12, 1).toLocaleString('default', { month: 'short' })
        const year = 2022 + Math.floor(i / 12)
        data.push({
          name: `${month} '${year % 100}`,
          sales: 8000 + Math.sin(i / 3) * 2000 + Math.random() * 1000 + i * 50,
        })
      }
      return data
    } else {
      const data = []
      for (let i = 0; i < 7; i++) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
        data.push({
          name: days[i],
          sales: 7500 + (i > 4 ? 1200 : 0) + Math.random() * 500,
        })
      }
      return data
    }
  }

  const data = generateData()

  if (type === 'sales-trend') {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
          <YAxis stroke="hsl(var(--muted-foreground))" />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '4px',
            }}
            formatter={(value: number) => `$${value.toFixed(0)}`}
          />
          <Area 
            type="monotone" 
            dataKey="sales" 
            stroke="hsl(var(--primary))" 
            fillOpacity={1} 
            fill="url(#colorSales)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
        <YAxis stroke="hsl(var(--muted-foreground))" />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '4px',
          }}
          formatter={(value: number) => `$${value.toFixed(0)}`}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="sales" 
          stroke="hsl(var(--secondary))" 
          strokeWidth={2}
          dot={{ fill: 'hsl(var(--secondary))' }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
