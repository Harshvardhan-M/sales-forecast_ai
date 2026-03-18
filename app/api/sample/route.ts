import { NextResponse } from 'next/server'

export async function GET() {
  // Generate 3 years of daily retail sales data
  const data = []
  const startDate = new Date(2022, 0, 1)
  let baseValue = 1000

  for (let i = 0; i < 1095; i++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)

    // Add trend
    const trend = baseValue * (1 + i / 5000)

    // Add seasonality (weekly pattern)
    const dayOfWeek = date.getDay()
    const weeklyPattern = 1 + (Math.sin((dayOfWeek - 3) * Math.PI / 3.5) * 0.15)

    // Add seasonality (yearly pattern - higher in Q4)
    const dayOfYear = Math.floor(
      (date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) /
        (24 * 60 * 60 * 1000)
    )
    const yearlyPattern = 1 + Math.sin((dayOfYear / 365) * Math.PI * 2) * 0.2

    // Add random noise
    const noise = 1 + (Math.random() - 0.5) * 0.1

    const value = Math.round(trend * weeklyPattern * yearlyPattern * noise)

    data.push({
      date: date.toISOString().split('T')[0],
      value: Math.max(value, 100), // Ensure positive values
    })
  }

  return NextResponse.json({ data })
}
