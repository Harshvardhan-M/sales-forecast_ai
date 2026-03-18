'use client'

import { useState } from 'react'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { DollarSign, Package, AlertCircle } from 'lucide-react'

interface BusinessImpactCalculatorProps {
  csvData: any[]
  forecastData: any
}

export default function BusinessImpactCalculator({
  csvData,
  forecastData,
}: BusinessImpactCalculatorProps) {
  const [industry, setIndustry] = useState('retail')
  const [inventoryCost, setInventoryCost] = useState(0.25)
  const [stockoutCost, setStockoutCost] = useState(50)
  const [promotionLift, setPromotionLift] = useState(0)

  // Calculate metrics
  const avgSales = csvData.reduce((sum, d) => sum + (d.value || 0), 0) / csvData.length
  const monthlyRevenue = avgSales * 30

  // Inventory optimization savings
  const inventorySavings = monthlyRevenue * 0.15 * inventoryCost
  
  // Stockout prevention value
  const stockoutPrevention = (forecastData?.metrics?.mape || 5) < 10 ? monthlyRevenue * 0.08 : 0
  
  // Promotion impact
  const promotionImpact = monthlyRevenue * (promotionLift / 100)
  
  const totalMonthlyImpact = inventorySavings + stockoutPrevention + promotionImpact
  const annualImpact = totalMonthlyImpact * 12

  const impacts = [
    {
      title: 'Inventory Optimization',
      value: inventorySavings,
      description: 'Better planning reduces carrying costs',
      icon: Package,
    },
    {
      title: 'Stockout Prevention',
      value: stockoutPrevention,
      description: 'Avoid lost sales from understocking',
      icon: AlertCircle,
    },
    {
      title: 'Promotion Impact',
      value: promotionImpact,
      description: 'Revenue lift from strategic promotions',
      icon: DollarSign,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Configuration Section */}
      <div className="space-y-4 pb-4 border-b border-border">
        {/* Industry Selector */}
        <div className="space-y-2">
          <Label htmlFor="industry" className="text-sm font-medium">
            Industry
          </Label>
          <Select value={industry} onValueChange={setIndustry}>
            <SelectTrigger id="industry">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="retail">Retail</SelectItem>
              <SelectItem value="ecommerce">E-commerce</SelectItem>
              <SelectItem value="manufacturing">Manufacturing</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Inventory Cost */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="inventory" className="text-sm font-medium">
              Inventory Cost Factor
            </Label>
            <span className="text-sm font-semibold text-accent">
              {(inventoryCost * 100).toFixed(0)}%
            </span>
          </div>
          <Slider
            id="inventory"
            min={0}
            max={1}
            step={0.05}
            value={[inventoryCost]}
            onValueChange={(value) => setInventoryCost(value[0])}
          />
          <p className="text-xs text-muted-foreground">
            Annual cost to hold inventory as % of value
          </p>
        </div>

        {/* Promotion Lift */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="promotion" className="text-sm font-medium">
              Promotion Lift
            </Label>
            <span className="text-sm font-semibold text-accent">
              +{promotionLift.toFixed(0)}%
            </span>
          </div>
          <Slider
            id="promotion"
            min={0}
            max={50}
            step={1}
            value={[promotionLift]}
            onValueChange={(value) => setPromotionLift(value[0])}
          />
          <p className="text-xs text-muted-foreground">
            Expected demand increase from promotions
          </p>
        </div>
      </div>

      {/* Impact Cards */}
      <div className="space-y-3">
        {impacts.map((impact) => {
          const Icon = impact.icon
          return (
            <div key={impact.title} className="bg-secondary/30 rounded-lg p-3 border border-border">
              <div className="flex items-start gap-3">
                <Icon className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{impact.title}</p>
                  <p className="text-xs text-muted-foreground">{impact.description}</p>
                  <p className="text-sm font-semibold text-accent mt-1">
                    ${impact.value.toFixed(0)}/month
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Total Impact */}
      <div className="bg-primary/10 rounded-lg p-4 border border-primary/20 space-y-2">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">Monthly Impact</p>
          <p className="text-xl font-bold text-primary">
            ${totalMonthlyImpact.toFixed(0)}
          </p>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">Annual Impact</p>
          <p className="text-2xl font-bold text-accent">
            ${annualImpact.toFixed(0)}
          </p>
        </div>
      </div>

      {/* Insight */}
      <div className="bg-accent/10 rounded-lg p-3 border border-accent/20">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Key Insight:</span> Using accurate forecasts could save your {industry} business approximately{' '}
          <span className="font-bold text-accent">${(annualImpact / 1000).toFixed(0)}K</span> annually through better inventory
          management and demand planning.
        </p>
      </div>
    </div>
  )
}
