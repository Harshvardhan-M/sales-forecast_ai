'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Download, Loader2 } from 'lucide-react'

const COMPANIES = [
  { id: 'techstore', name: 'TechStore E-commerce', description: 'Electronics retailer with seasonal peaks', industry: 'Retail', avgSales: '$5,000/day' },
  { id: 'fashionbrand', name: 'Fashion Brand Co', description: 'Seasonal fashion retail with trends', industry: 'Fashion', avgSales: '$3,500/day' },
  { id: 'grocerychain', name: 'Fresh Grocery Chain', description: 'Consistent grocery sales with weekly patterns', industry: 'Grocery', avgSales: '$8,000/day' },
  { id: 'manufacturing', name: 'Manufacturing Co', description: 'B2B manufacturing with business cycles', industry: 'Manufacturing', avgSales: '$15,000/day' },
  { id: 'saascompany', name: 'SaaS Company', description: 'Subscription revenue with growth trend', industry: 'SaaS', avgSales: '$12,000/day' },
  { id: 'healthcarepharma', name: 'Healthcare Pharma Ltd', description: 'Pharmaceutical distributor with winter seasonality', industry: 'Healthcare', avgSales: '$22,000/day' },
  { id: 'restaurants', name: 'Restaurant Group', description: 'Restaurant chain with weekend peaks', industry: 'Food & Beverage', avgSales: '$6,500/day' },
  { id: 'automotiveparts', name: 'Automotive Parts Dist', description: 'Auto parts with spring maintenance season', industry: 'Automotive', avgSales: '$18,000/day' },
  { id: 'beautycosmetics', name: 'Beauty Cosmetics Co', description: 'Beauty products with seasonal trends', industry: 'Beauty', avgSales: '$4,800/day' },
  { id: 'bookstore', name: 'Books & Coffee Cafe', description: 'Independent bookstore with holiday peaks', industry: 'Retail', avgSales: '$2,500/day' },
  { id: 'fitnessgyms', name: 'Fitness Gym Chain', description: 'Gym membership with New Year spike', industry: 'Health', avgSales: '$7,200/day' },
  { id: 'petstore', name: 'Pet Store Plus', description: 'Pet supplies with seasonal gift buying', industry: 'Retail', avgSales: '$3,200/day' },
  { id: 'hotels', name: 'Hotel Chain Group', description: 'Hotel chain with seasonal travel patterns', industry: 'Hospitality', avgSales: '$28,000/day' },
  { id: 'flowersflorist', name: 'Flowers & Florist Shop', description: 'Florist with extreme holiday seasonality', industry: 'Specialty', avgSales: '$1,800/day' },
  { id: 'homeimprovementstore', name: 'Home Improvement Depot', description: 'Home improvement with spring/summer peaks', industry: 'Retail', avgSales: '$9,500/day' },
  { id: 'electronics', name: 'Electronics Megastore', description: 'Electronics with Black Friday and holiday peaks', industry: 'Retail', avgSales: '$11,000/day' },
  { id: 'apparel', name: 'Premium Apparel Store', description: 'Premium fashion with seasonal collections', industry: 'Fashion', avgSales: '$5,300/day' },
  { id: 'vineyardwinery', name: 'Vineyard & Winery Co', description: 'Winery with holiday gift season peaks', industry: 'Beverages', avgSales: '$8,500/day' },
]

interface CompanySelectorProps {
  onDataLoad: (data: any[], companyName: string, companyId: string) => void
  isLoading?: boolean
}

export default function CompanySelector({ onDataLoad, isLoading = false }: CompanySelectorProps) {
  const [selectedCompany, setSelectedCompany] = useState<string>('')
  const [loadingCompany, setLoadingCompany] = useState<string>('')

  const handleLoadCompanyData = async (companyId: string) => {
    setLoadingCompany(companyId)

    try {
      const response = await fetch(`/api/download-sample?company=${companyId}`)
      if (!response.ok) throw new Error('Failed to load data')

      const csv = await response.text()
      const lines = csv.trim().split('\n')
      const headers = lines[0].split(',')

      const data = lines.slice(1).map((line) => {
        const values = line.split(',')
        return {
          date: values[0],
          value: parseFloat(values[1]),
        }
      })

      const company = COMPANIES.find((c) => c.id === companyId)
      onDataLoad(data, company?.name || 'Unknown', companyId)
      setSelectedCompany('')
    } catch (error) {
      console.error('Error loading company data:', error)
    } finally {
      setLoadingCompany('')
    }
  }

  const handleDownloadCSV = async (companyId: string) => {
    window.location.href = `/api/download-sample?company=${companyId}`
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {COMPANIES.map((company) => (
          <Card
            key={company.id}
            className="p-4 cursor-pointer hover:border-primary transition-colors"
            onClick={() => setSelectedCompany(company.id)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{company.name}</h3>
                <p className="text-xs text-muted-foreground mt-1">{company.description}</p>
                <div className="flex gap-2 mt-2 text-xs">
                  <span className="px-2 py-1 bg-secondary text-secondary-foreground rounded">
                    {company.industry}
                  </span>
                  <span className="px-2 py-1 bg-muted text-muted-foreground rounded">
                    {company.avgSales}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-3">
              <Button
                size="sm"
                variant="default"
                className="flex-1"
                onClick={(e) => {
                  e.stopPropagation()
                  handleLoadCompanyData(company.id)
                }}
                disabled={loadingCompany === company.id || isLoading}
              >
                {loadingCompany === company.id ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    Loading...
                  </>
                ) : (
                  'Load Data'
                )}
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation()
                  handleDownloadCSV(company.id)
                }}
              >
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {selectedCompany && (
        <Card className="p-4 bg-primary/5 border-primary/20">
          <p className="text-sm text-foreground">
            Selected: <span className="font-semibold">
              {COMPANIES.find((c) => c.id === selectedCompany)?.name}
            </span>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            2 years of daily historical sales data ready for forecasting
          </p>
        </Card>
      )}
    </div>
  )
}
