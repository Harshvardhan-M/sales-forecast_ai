const fs = require('fs')
const path = require('path')

// Company configurations matching sampleData.ts
const COMPANIES = {
  techstore: {
    name: 'TechStore E-commerce',
    baseSales: 5000,
    volatility: 0.15,
    trend: 0.15,
    weeklyPattern: [0.9, 0.85, 0.88, 0.92, 0.95, 1.15, 1.35],
    seasonalPattern: [0.8, 0.85, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.1, 0.95, 1.5, 1.8],
  },
  fashionbrand: {
    name: 'Fashion Brand Co',
    baseSales: 3500,
    volatility: 0.18,
    trend: 0.08,
    weeklyPattern: [0.95, 0.92, 0.9, 0.93, 0.98, 1.12, 1.2],
    seasonalPattern: [0.7, 0.75, 1.1, 1.15, 1.0, 0.95, 1.2, 1.15, 0.9, 0.85, 1.3, 1.4],
  },
  grocerychain: {
    name: 'Fresh Grocery Chain',
    baseSales: 8000,
    volatility: 0.08,
    trend: 0.03,
    weeklyPattern: [0.85, 0.88, 0.9, 0.92, 0.95, 1.15, 1.35],
    seasonalPattern: [1.05, 1.0, 0.98, 0.95, 0.98, 1.02, 1.0, 0.98, 1.02, 1.05, 1.15, 1.25],
  },
  manufacturing: {
    name: 'Manufacturing Co',
    baseSales: 15000,
    volatility: 0.12,
    trend: 0.05,
    weeklyPattern: [1.0, 1.02, 1.05, 1.08, 1.05, 0.85, 0.7],
    seasonalPattern: [0.9, 0.95, 1.05, 1.1, 1.05, 1.0, 0.95, 0.9, 0.95, 1.1, 1.15, 1.0],
  },
  saascompany: {
    name: 'SaaS Company',
    baseSales: 12000,
    volatility: 0.1,
    trend: 0.25,
    weeklyPattern: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0],
    seasonalPattern: [0.85, 0.9, 0.95, 1.0, 1.05, 1.0, 0.95, 0.9, 1.05, 1.1, 1.2, 1.3],
  },
}

function generateRealisticData(config, daysBack = 730) {
  const data = []
  const today = new Date()

  for (let i = daysBack; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    const dayOfWeek = (date.getDay() + 6) % 7
    const weeklyMultiplier = config.weeklyPattern[dayOfWeek]

    const month = date.getMonth()
    const seasonalMultiplier = config.seasonalPattern[month]

    const daysFromStart = daysBack - i
    const yearProgress = daysFromStart / 365.25
    const trendMultiplier = Math.pow(1 + config.trend, yearProgress)

    const noise = (Math.random() - 0.5) * 2 * config.volatility
    const smoothNoise = noise * 0.3 + (data.length > 0 ? (noise - (Math.random() - 0.5) * 2) * 0.7 : 0)

    const baseValue = config.baseSales * trendMultiplier
    const seasonalValue = baseValue * seasonalMultiplier
    const weeklyValue = seasonalValue * weeklyMultiplier
    const finalValue = Math.max(weeklyValue * (1 + smoothNoise), config.baseSales * 0.3)

    const formattedDate = date.toISOString().split('T')[0]

    data.push({
      date: formattedDate,
      value: Math.round(finalValue * 100) / 100,
    })
  }

  return data
}

function generateCSV(data) {
  const header = 'date,value\n'
  const rows = data.map((d) => `${d.date},${d.value}`).join('\n')
  return header + rows
}

// Create public/samples directory if it doesn't exist
const samplesDir = path.join('/vercel/share/v0-project', 'public', 'samples')
console.log('Creating directory at:', samplesDir)
if (!fs.existsSync(samplesDir)) {
  fs.mkdirSync(samplesDir, { recursive: true })
}

// Generate CSV files for each company
Object.entries(COMPANIES).forEach(([key, config]) => {
  const data = generateRealisticData(config)
  const csv = generateCSV(data)
  const filename = `${key}_2023_2024.csv`
  const filepath = path.join(samplesDir, filename)

  try {
    fs.writeFileSync(filepath, csv)
    console.log(`✓ Generated ${filename} (${data.length} days)`)
  } catch (error) {
    console.error(`✗ Failed to write ${filename}:`, error.message)
  }
})

console.log('\nCSV generation complete!')
