export interface CompanyConfig {
  id: string
  name: string
  industry: string
  baseSales: number
  volatility: number // 0-1, how much variance
  trend: number // annual growth rate (-0.1 to 0.3)
  weeklyPattern: number[] // multipliers for each day (Mon-Sun)
  seasonalPattern: number[] // multipliers for each month
  description: string
}

export const COMPANIES: Record<string, CompanyConfig> = {
  techstore: {
    id: 'techstore',
    name: 'TechStore E-commerce',
    industry: 'E-commerce',
    baseSales: 5000,
    volatility: 0.15,
    trend: 0.15, // 15% annual growth
    weeklyPattern: [0.9, 0.85, 0.88, 0.92, 0.95, 1.15, 1.35], // weekends spike
    seasonalPattern: [0.8, 0.85, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.1, 0.95, 1.5, 1.8], // Q4 surge
    description: 'Online technology and electronics retailer with strong Q4 performance',
  },
  fashionbrand: {
    id: 'fashionbrand',
    name: 'Fashion Brand Co',
    industry: 'Fashion Retail',
    baseSales: 3500,
    volatility: 0.18,
    trend: 0.08, // 8% annual growth
    weeklyPattern: [0.95, 0.92, 0.9, 0.93, 0.98, 1.12, 1.2], // weekend shoppers
    seasonalPattern: [0.7, 0.75, 1.1, 1.15, 1.0, 0.95, 1.2, 1.15, 0.9, 0.85, 1.3, 1.4], // Spring, fall, Q4
    description: 'Fashion retailer with seasonal collections and weekend peaks',
  },
  grocerychain: {
    id: 'grocerychain',
    name: 'Fresh Grocery Chain',
    industry: 'Grocery Retail',
    baseSales: 8000,
    volatility: 0.08, // Low volatility for essentials
    trend: 0.03, // 3% annual growth
    weeklyPattern: [0.85, 0.88, 0.9, 0.92, 0.95, 1.15, 1.35], // Sunday shopping peak
    seasonalPattern: [1.05, 1.0, 0.98, 0.95, 0.98, 1.02, 1.0, 0.98, 1.02, 1.05, 1.15, 1.25], // Slight Q4 peak
    description: 'Essential grocery retailer with consistent weekly and holiday patterns',
  },
  manufacturing: {
    id: 'manufacturing',
    name: 'Manufacturing Co',
    industry: 'B2B Manufacturing',
    baseSales: 15000,
    volatility: 0.12,
    trend: 0.05, // 5% annual growth
    weeklyPattern: [1.0, 1.02, 1.05, 1.08, 1.05, 0.85, 0.7], // Weekday focused
    seasonalPattern: [0.9, 0.95, 1.05, 1.1, 1.05, 1.0, 0.95, 0.9, 0.95, 1.1, 1.15, 1.0], // Summer dip
    description: 'B2B industrial manufacturing with strong weekday patterns and Q3 peak',
  },
  saascompany: {
    id: 'saascompany',
    name: 'SaaS Company',
    industry: 'Software/SaaS',
    baseSales: 12000,
    volatility: 0.1,
    trend: 0.25, // 25% annual growth (typical SaaS)
    weeklyPattern: [1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0], // Consistent daily
    seasonalPattern: [0.85, 0.9, 0.95, 1.0, 1.05, 1.0, 0.95, 0.9, 1.05, 1.1, 1.2, 1.3], // Q4 contracts
    description: 'SaaS platform with strong recurring revenue and year-end spike',
  },
  healthcarepharma: {
    id: 'healthcarepharma',
    name: 'Healthcare Pharma Ltd',
    industry: 'Pharmaceuticals',
    baseSales: 22000,
    volatility: 0.06,
    trend: 0.12,
    weeklyPattern: [1.0, 1.0, 1.0, 1.0, 1.0, 0.8, 0.7], // Business focused
    seasonalPattern: [1.1, 1.05, 1.0, 0.95, 0.9, 0.88, 0.9, 0.92, 0.95, 1.05, 1.15, 1.3], // Winter flu season
    description: 'Pharmaceutical distributor with winter seasonality and stable weekday patterns',
  },
  restaurants: {
    id: 'restaurants',
    name: 'Restaurant Group',
    industry: 'Food & Beverage',
    baseSales: 6500,
    volatility: 0.2,
    trend: 0.04,
    weeklyPattern: [0.9, 0.88, 0.85, 0.92, 0.98, 1.2, 1.27], // Weekend driven
    seasonalPattern: [0.95, 0.92, 1.0, 1.08, 1.15, 1.2, 1.25, 1.2, 0.95, 0.9, 1.1, 1.3], // Summer and Q4 peaks
    description: 'Restaurant chain with strong weekend and seasonal tourism patterns',
  },
  automotiveparts: {
    id: 'automotiveparts',
    name: 'Automotive Parts Dist',
    industry: 'Automotive',
    baseSales: 18000,
    volatility: 0.13,
    trend: 0.02,
    weeklyPattern: [1.08, 1.12, 1.1, 1.08, 1.05, 0.85, 0.72], // Weekday B2B
    seasonalPattern: [0.8, 0.85, 1.05, 1.15, 1.2, 1.1, 1.05, 1.0, 0.95, 1.0, 1.1, 0.95], // Spring maintenance peak
    description: 'Automotive parts distributor with spring maintenance and weekday sales focus',
  },
  beautycosmetics: {
    id: 'beautycosmetics',
    name: 'Beauty Cosmetics Co',
    industry: 'Beauty & Cosmetics',
    baseSales: 4800,
    volatility: 0.17,
    trend: 0.18,
    weeklyPattern: [0.92, 0.89, 0.88, 0.91, 0.96, 1.15, 1.31], // Weekend shoppers
    seasonalPattern: [0.75, 0.8, 1.05, 1.2, 1.15, 1.1, 1.05, 1.0, 0.95, 1.05, 1.35, 1.5], // Spring summer peak
    description: 'Beauty and cosmetics retailer with strong seasonal trends and weekend peaks',
  },
  bookstore: {
    id: 'bookstore',
    name: 'Books & Coffee Cafe',
    industry: 'Retail / Cafes',
    baseSales: 2500,
    volatility: 0.14,
    trend: -0.02,
    weeklyPattern: [0.85, 0.82, 0.8, 0.83, 0.88, 1.1, 1.2], // Weekend leisure shopping
    seasonalPattern: [1.15, 1.1, 0.95, 0.85, 0.8, 0.82, 0.85, 0.88, 1.05, 1.2, 1.35, 1.5], // Back to school, holiday reads
    description: 'Independent bookstore with seasonal back-to-school and holiday peaks',
  },
  fitnessgyms: {
    id: 'fitnessgyms',
    name: 'Fitness Gym Chain',
    industry: 'Health & Fitness',
    baseSales: 7200,
    volatility: 0.11,
    trend: 0.08,
    weeklyPattern: [1.05, 1.08, 1.1, 1.08, 1.05, 0.95, 0.85], // Weekday gym focus
    seasonalPattern: [1.35, 1.25, 1.1, 0.95, 0.9, 0.88, 0.85, 0.88, 0.95, 1.05, 1.15, 1.3], // New Year resolution spike
    description: 'Gym membership revenue with January surge and stable weekday patterns',
  },
  petstore: {
    id: 'petstore',
    name: 'Pet Store Plus',
    industry: 'Pet Supplies',
    baseSales: 3200,
    volatility: 0.15,
    trend: 0.11,
    weeklyPattern: [0.93, 0.91, 0.89, 0.92, 0.97, 1.12, 1.25], // Weekend pet shopping
    seasonalPattern: [1.05, 1.0, 0.95, 0.95, 0.98, 1.0, 1.05, 1.1, 1.05, 1.0, 1.15, 1.25], // Holiday pet gifts
    description: 'Pet supplies and grooming with seasonal holiday pet gift buying',
  },
  hotels: {
    id: 'hotels',
    name: 'Hotel Chain Group',
    industry: 'Hospitality',
    baseSales: 28000,
    volatility: 0.19,
    trend: 0.06,
    weeklyPattern: [0.8, 0.85, 0.88, 0.92, 0.95, 1.3, 1.35], // Weekend travelers
    seasonalPattern: [1.25, 1.2, 1.05, 0.9, 0.85, 0.95, 1.2, 1.15, 0.95, 1.05, 1.2, 1.35], // Holiday and summer travel
    description: 'Hotel chain with strong weekend and seasonal travel patterns',
  },
  flowersflorist: {
    id: 'flowersflorist',
    name: 'Flowers & Florist Shop',
    industry: 'Specialty Retail',
    baseSales: 1800,
    volatility: 0.22,
    trend: 0.03,
    weeklyPattern: [0.8, 0.75, 0.85, 0.9, 1.1, 1.4, 1.25], // Weekend and weekday special days
    seasonalPattern: [1.8, 1.6, 1.2, 1.05, 1.2, 1.35, 0.9, 0.85, 1.1, 1.05, 1.15, 1.35], // Valentine's, Mother's Day, Holidays
    description: 'Florist shop with extreme seasonality around holidays and special occasions',
  },
  homeimprovementstore: {
    id: 'homeimprovementstore',
    name: 'Home Improvement Depot',
    industry: 'Home & Garden',
    baseSales: 9500,
    volatility: 0.16,
    trend: 0.07,
    weeklyPattern: [0.9, 0.88, 0.86, 0.9, 0.95, 1.25, 1.3], // Weekend DIY projects
    seasonalPattern: [0.85, 0.9, 1.15, 1.25, 1.3, 1.2, 0.95, 0.9, 1.0, 1.05, 1.1, 0.95], // Spring summer renovation
    description: 'Home improvement retailer with spring/summer renovation season peaks',
  },
  electronics: {
    id: 'electronics',
    name: 'Electronics Megastore',
    industry: 'Electronics Retail',
    baseSales: 11000,
    volatility: 0.14,
    trend: 0.09,
    weeklyPattern: [0.92, 0.9, 0.88, 0.91, 0.95, 1.18, 1.26], // Weekend shoppers
    seasonalPattern: [0.75, 0.8, 0.9, 0.95, 1.0, 1.05, 1.1, 1.15, 1.1, 1.05, 1.55, 1.8], // Black Friday, Holiday season
    description: 'Electronics retailer with major peaks during back-to-school and holiday shopping',
  },
  apparel: {
    id: 'apparel',
    name: 'Premium Apparel Store',
    industry: 'Fashion',
    baseSales: 5300,
    volatility: 0.16,
    trend: 0.1,
    weeklyPattern: [0.93, 0.91, 0.89, 0.92, 0.98, 1.16, 1.23], // Weekend shopping
    seasonalPattern: [0.8, 0.85, 1.1, 1.15, 1.0, 0.95, 1.15, 1.1, 0.95, 0.9, 1.25, 1.4], // Fashion season transitions
    description: 'Premium apparel with seasonal fashion collections and weekend peaks',
  },
  vineyardwinery: {
    id: 'vineyardwinery',
    name: 'Vineyard & Winery Co',
    industry: 'Beverages/Wine',
    baseSales: 8500,
    volatility: 0.12,
    trend: 0.14,
    weeklyPattern: [0.85, 0.82, 0.88, 0.92, 1.0, 1.25, 1.28], // Weekend wine tastings
    seasonalPattern: [1.3, 1.25, 0.95, 0.85, 0.9, 1.05, 1.2, 1.15, 0.95, 1.1, 1.35, 1.4], // Holiday gift buying
    description: 'Winery with strong weekend tasting room traffic and holiday gift season',
  },
}

/**
 * Generate realistic sales data for a company
 * Uses time-series patterns, trends, and noise appropriate to the industry
 */
export function generateRealisticData(
  companyConfig: CompanyConfig,
  daysBack: number = 730
): Array<{ date: string; value: number }> {
  const data: Array<{ date: string; value: number }> = []
  const today = new Date()

  for (let i = daysBack; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Calculate day of week (0 = Monday, 6 = Sunday)
    const dayOfWeek = (date.getDay() + 6) % 7
    const weeklyMultiplier = companyConfig.weeklyPattern[dayOfWeek]

    // Calculate month (0-11)
    const month = date.getMonth()
    const seasonalMultiplier = companyConfig.seasonalPattern[month]

    // Calculate trend based on days passed
    const daysFromStart = daysBack - i
    const yearProgress = daysFromStart / 365.25
    const trendMultiplier = Math.pow(1 + companyConfig.trend, yearProgress)

    // Add realistic noise (autocorrelated for smoothness)
    const noise = (Math.random() - 0.5) * 2 * companyConfig.volatility
    const lastValue = data.length > 0 ? data[data.length - 1].value : companyConfig.baseSales
    const autoCorrelation = 0.7 // Prices tend to be correlated day-to-day
    const smoothNoise = noise * 0.3 + (data.length > 0 ? (noise - (Math.random() - 0.5) * 2) * 0.7 : 0)

    // Combine all factors
    const baseValue = companyConfig.baseSales * trendMultiplier
    const seasonalValue = baseValue * seasonalMultiplier
    const weeklyValue = seasonalValue * weeklyMultiplier
    const finalValue = Math.max(weeklyValue * (1 + smoothNoise), companyConfig.baseSales * 0.3) // Prevent negative

    // Format date as YYYY-MM-DD
    const formattedDate = date.toISOString().split('T')[0]

    data.push({
      date: formattedDate,
      value: Math.round(finalValue * 100) / 100, // Round to 2 decimals
    })
  }

  return data
}

/**
 * Generate CSV content from data
 */
export function generateCSVContent(data: Array<{ date: string; value: number }>): string {
  const header = 'date,value\n'
  const rows = data.map((d) => `${d.date},${d.value}`).join('\n')
  return header + rows
}

/**
 * Parse CSV content to data array
 */
export function parseCSVContent(content: string): Array<{ date: string; value: number }> {
  const lines = content.trim().split('\n')
  const data: Array<{ date: string; value: number }> = []

  // Skip header if present
  const startIndex = lines[0].toLowerCase().includes('date') ? 1 : 0

  for (let i = startIndex; i < lines.length; i++) {
    const [date, value] = lines[i].split(',').map((s) => s.trim())
    const numValue = parseFloat(value)

    if (date && !isNaN(numValue)) {
      data.push({ date, value: numValue })
    }
  }

  return data
}
