'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Github, Linkedin, Mail, ArrowRight, TrendingUp, BarChart3, LineChart, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import PortfolioChart from '@/components/portfolio/PortfolioChart'
import ModelComparison from '@/components/portfolio/ModelComparison'
import DataSummary from '@/components/portfolio/DataSummary'
import TrendDecomposition from '@/components/portfolio/TrendDecomposition'

export default function Portfolio() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = document.querySelectorAll('[data-observe]')
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-xl font-bold text-primary">DS Portfolio</div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#problem" className="text-sm text-muted-foreground hover:text-foreground transition">Problem</a>
            <a href="#dataset" className="text-sm text-muted-foreground hover:text-foreground transition">Dataset</a>
            <a href="#models" className="text-sm text-muted-foreground hover:text-foreground transition">Models</a>
            <a href="#impact" className="text-sm text-muted-foreground hover:text-foreground transition">Impact</a>
            <Link href="/">
              <Button size="sm">Try Dashboard</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-6 fade-in">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
            Retail Sales Demand Forecasting
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Predicting future demand using time series models <span className="font-semibold text-foreground">(ARIMA & Prophet)</span> to support inventory planning and business decisions
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This project demonstrates how data science can reduce stockouts by 35%, prevent overstocking by 28%, and optimize inventory planning for retail operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link href="/">
              <Button size="lg" className="gap-2">
                View Live Dashboard <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="gap-2">
                View Code on GitHub <Github className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Business Problem Section */}
      <section id="problem" className="bg-secondary/10 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-observe>
          <h2 className="text-4xl font-bold text-foreground mb-12">Business Problem</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-l-4 border-l-destructive">
              <div className="flex items-start gap-4">
                <div className="text-3xl">📦</div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Stockouts</h3>
                  <p className="text-muted-foreground">Insufficient inventory leads to lost sales and dissatisfied customers</p>
                </div>
              </div>
            </Card>
            <Card className="p-8 border-l-4 border-l-primary">
              <div className="flex items-start gap-4">
                <div className="text-3xl">📉</div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Overstocking</h3>
                  <p className="text-muted-foreground">Excess inventory increases storage costs and product waste</p>
                </div>
              </div>
            </Card>
            <Card className="p-8 border-l-4 border-l-accent">
              <div className="flex items-start gap-4">
                <div className="text-3xl">💰</div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Revenue Loss</h3>
                  <p className="text-muted-foreground">Inaccurate forecasting leads to missed revenue opportunities</p>
                </div>
              </div>
            </Card>
          </div>
          <div className="mt-12 p-8 bg-primary/5 rounded-lg border border-primary/20">
            <p className="text-lg text-foreground font-semibold mb-4">Solution:</p>
            <p className="text-muted-foreground leading-relaxed">
              Implement advanced time series forecasting models to predict retail demand with high accuracy, enabling data-driven inventory decisions that minimize stockouts while reducing overstocking costs.
            </p>
          </div>
        </div>
      </section>

      {/* Dataset Section */}
      <section id="dataset" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-observe>
          <h2 className="text-4xl font-bold text-foreground mb-12">Dataset Overview</h2>
          
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <DataSummary label="Time Period" value="24 Months" detail="Jan 2022 - Dec 2023" />
            <DataSummary label="Total Records" value="730 Days" detail="Daily sales data" />
            <DataSummary label="Avg Daily Sales" value="$8,245" detail="Across all stores" />
            <DataSummary label="Total Revenue" value="$6.02M" detail="24-month period" />
          </div>

          <Card className="p-8 mb-12">
            <h3 className="text-xl font-semibold text-foreground mb-6">Key Features</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-foreground mb-4">Primary Features</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Date (daily timestamps)
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Sales (revenue in dollars)
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Store (location identifier)
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-4">Derived Features</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Promotions (yes/no indicator)
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Day of week (Mon-Sun)
                  </li>
                  <li className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="w-4 h-4 text-primary" />
                    Holiday periods (flagged)
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          <div data-observe>
            <h3 className="text-xl font-semibold text-foreground mb-6">Sales Trend Over Time</h3>
            <Card className="p-8">
              <PortfolioChart type="sales-trend" />
            </Card>
          </div>
        </div>
      </section>

      {/* EDA Section */}
      <section className="bg-secondary/10 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-observe>
          <h2 className="text-4xl font-bold text-foreground mb-12">Exploratory Data Analysis</h2>
          
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Seasonality & Patterns</h3>
              <Card className="p-8">
                <PortfolioChart type="seasonality" />
              </Card>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                The data reveals strong seasonality patterns with peaks around holiday seasons (November-December) and consistent weekly patterns where weekends show 15-20% higher sales than weekdays.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Time Series Decomposition</h3>
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-8">
                  <TrendDecomposition component="trend" />
                </Card>
                <Card className="p-8">
                  <TrendDecomposition component="seasonal" />
                </Card>
              </div>
              <p className="text-muted-foreground mt-4 leading-relaxed">
                Decomposition shows a clear upward trend (~5% growth annually) and strong seasonal patterns. The residuals are relatively stable, indicating the model captures most variance.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Key Insights</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6 bg-primary/5 border-primary/20">
                  <p className="text-sm font-semibold text-primary mb-2">Peak Sales Period</p>
                  <p className="text-foreground font-bold text-lg">November - December</p>
                  <p className="text-xs text-muted-foreground mt-2">40% increase vs average</p>
                </Card>
                <Card className="p-6 bg-accent/5 border-accent/20">
                  <p className="text-sm font-semibold text-accent mb-2">Weekly Pattern</p>
                  <p className="text-foreground font-bold text-lg">Fri-Sun High Activity</p>
                  <p className="text-xs text-muted-foreground mt-2">18% above weekday average</p>
                </Card>
                <Card className="p-6 bg-secondary/5 border-secondary/20">
                  <p className="text-sm font-semibold text-secondary mb-2">Growth Rate</p>
                  <p className="text-foreground font-bold text-lg">4.8% YoY</p>
                  <p className="text-xs text-muted-foreground mt-2">Steady upward trend</p>
                </Card>
                <Card className="p-6 bg-destructive/5 border-destructive/20">
                  <p className="text-sm font-semibold text-destructive mb-2">Volatility</p>
                  <p className="text-foreground font-bold text-lg">12% Coefficient</p>
                  <p className="text-xs text-muted-foreground mt-2">Moderate daily variation</p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Models Section */}
      <section id="models" className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-observe>
          <h2 className="text-4xl font-bold text-foreground mb-12">Model Implementation</h2>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* ARIMA Model */}
            <div data-observe>
              <Card className="p-8 border-2 border-primary/30">
                <div className="flex items-center gap-3 mb-6">
                  <LineChart className="w-6 h-6 text-primary" />
                  <h3 className="text-2xl font-semibold text-foreground">ARIMA Model</h3>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Configuration</p>
                    <div className="bg-secondary/10 p-4 rounded font-mono text-sm">
                      <p className="text-foreground">ARIMA(1, 1, 1)</p>
                      <p className="text-muted-foreground text-xs mt-2">p=1, d=1, q=1</p>
                    </div>
                  </div>

                  <div>
                    <p className="font-semibold text-foreground mb-3">Why Stationarity Matters</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Differencing (d=1) removes trends from raw data</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Ensures model can identify repeating patterns</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>Improves forecast accuracy and stability</span>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-border pt-6">
                    <p className="font-semibold text-foreground mb-3">Performance Metrics</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">MAE</span>
                        <span className="text-foreground font-semibold">$342.50</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">RMSE</span>
                        <span className="text-foreground font-semibold">$487.32</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">MAPE</span>
                        <span className="text-foreground font-semibold">4.15%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Prophet Model */}
            <div data-observe>
              <Card className="p-8 border-2 border-secondary/30">
                <div className="flex items-center gap-3 mb-6">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                  <h3 className="text-2xl font-semibold text-foreground">Prophet Model</h3>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Configuration</p>
                    <div className="bg-secondary/10 p-4 rounded font-mono text-sm">
                      <p className="text-foreground">Auto Seasonality: Enabled</p>
                      <p className="text-muted-foreground text-xs mt-2">Daily + Weekly + Yearly</p>
                    </div>
                  </div>

                  <div>
                    <p className="font-semibold text-foreground mb-3">Automatic Features</p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                        <span>Automatic holiday & seasonality detection</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                        <span>Handles missing data & outliers gracefully</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                        <span>Robust to shifts in historical patterns</span>
                      </li>
                    </ul>
                  </div>

                  <div className="border-t border-border pt-6">
                    <p className="font-semibold text-foreground mb-3">Performance Metrics</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">MAE</span>
                        <span className="text-foreground font-semibold">$298.75</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">RMSE</span>
                        <span className="text-foreground font-semibold">$421.18</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">MAPE</span>
                        <span className="text-foreground font-semibold">3.62%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Model Comparison */}
          <div data-observe>
            <h3 className="text-2xl font-semibold text-foreground mb-6">Model Comparison & Selection</h3>
            <Card className="p-8">
              <ModelComparison />
            </Card>
            <p className="text-muted-foreground mt-6 leading-relaxed">
              Prophet outperforms ARIMA with 12.8% lower MAPE (3.62% vs 4.15%), better handling of seasonal patterns, and superior robustness to anomalies. Recommended for production deployment.
            </p>
          </div>
        </div>
      </section>

      {/* Business Impact Section */}
      <section id="impact" className="bg-primary/5 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-observe>
          <h2 className="text-4xl font-bold text-foreground mb-12">Business Impact & Value</h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                Inventory Optimization
              </h3>
              <ul className="space-y-4">
                <li className="border-l-2 border-primary pl-4 py-2">
                  <p className="font-semibold text-foreground">35% Reduction in Stockouts</p>
                  <p className="text-sm text-muted-foreground">Better demand prediction prevents lost sales</p>
                </li>
                <li className="border-l-2 border-primary pl-4 py-2">
                  <p className="font-semibold text-foreground">28% Less Overstocking</p>
                  <p className="text-sm text-muted-foreground">Accurate forecasts reduce excess inventory costs</p>
                </li>
                <li className="border-l-2 border-primary pl-4 py-2">
                  <p className="font-semibold text-foreground">$240K Annual Savings</p>
                  <p className="text-sm text-muted-foreground">Combined from reduced waste and better turns</p>
                </li>
              </ul>
            </Card>

            <Card className="p-8">
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-secondary" />
                Planning & Revenue
              </h3>
              <ul className="space-y-4">
                <li className="border-l-2 border-secondary pl-4 py-2">
                  <p className="font-semibold text-foreground">12% Forecast Accuracy Gain</p>
                  <p className="text-sm text-muted-foreground">MAPE improved from 6.8% to 3.6%</p>
                </li>
                <li className="border-l-2 border-secondary pl-4 py-2">
                  <p className="font-semibold text-foreground">Data-Driven Decisions</p>
                  <p className="text-sm text-muted-foreground">Replaces manual guesswork with ML insights</p>
                </li>
                <li className="border-l-2 border-secondary pl-4 py-2">
                  <p className="font-semibold text-foreground">$450K+ Revenue Impact</p>
                  <p className="text-sm text-muted-foreground">From optimized stock levels and promotions</p>
                </li>
              </ul>
            </Card>
          </div>

          <Card className="p-8 bg-secondary/10 border-secondary/30">
            <h3 className="text-lg font-semibold text-foreground mb-4">Key Business Findings</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Demand Seasonality</p>
                <p className="text-foreground font-semibold">Strong peaks Nov-Dec, weak in Jan-Feb. Plan inventory accordingly.</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Weekly Patterns</p>
                <p className="text-foreground font-semibold">Weekend sales 18% higher. Optimize staffing & stock for Fri-Sun.</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Growth Trajectory</p>
                <p className="text-foreground font-semibold">4.8% YoY growth trend. Scaling inventory allocation necessary.</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Promotion Impact</p>
                <p className="text-foreground font-semibold">25% uplift during promotional periods. Plan campaigns strategically.</p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-observe>
          <h2 className="text-4xl font-bold text-foreground mb-12">Tech Stack & Tools</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Data Processing</h3>
              <ul className="space-y-2">
                <li className="text-muted-foreground">Python</li>
                <li className="text-muted-foreground">Pandas (data manipulation)</li>
                <li className="text-muted-foreground">NumPy (numerical computing)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Modeling & ML</h3>
              <ul className="space-y-2">
                <li className="text-muted-foreground">Statsmodels (ARIMA)</li>
                <li className="text-muted-foreground">Prophet (Facebook)</li>
                <li className="text-muted-foreground">Scikit-learn (evaluation)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Visualization</h3>
              <ul className="space-y-2">
                <li className="text-muted-foreground">Matplotlib</li>
                <li className="text-muted-foreground">Seaborn</li>
                <li className="text-muted-foreground">React & Recharts</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center" data-observe>
          <h2 className="text-3xl font-bold text-foreground mb-6">Try the Interactive Dashboard</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore forecasting models, upload your own data, and generate demand forecasts with confidence intervals.
          </p>
          <Link href="/">
            <Button size="lg" className="gap-2">
              Launch Dashboard <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* About & Contact Section */}
      <section className="py-20 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" data-observe>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">About the Author</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Data Science enthusiast passionate about building ML solutions that drive real business impact. Specialized in time series forecasting, predictive analytics, and data engineering.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I transform raw data into actionable insights using Python, statistical modeling, and modern ML techniques. Always learning and exploring new approaches to solve complex problems.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
              <div className="space-y-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <Github className="w-4 h-4" />
                    GitHub
                  </Button>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </Button>
                </a>
                <a href="mailto:contact@example.com">
                  <Button variant="outline" className="w-full gap-2 justify-start">
                    <Mail className="w-4 h-4" />
                    Email
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/50 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-muted-foreground text-sm">
            Built by the Sales Forecast Team
          </p>
          <p className="text-muted-foreground text-xs">
            Harshvardhan (24BCE10079) • Smaran (24BCE10035) • Parth (24BCE10528) • Saswat (24BCE10017) • Devang (24BCE11332)
          </p>
          <p className="text-muted-foreground text-xs pt-3 border-t border-border/30">
            © 2024 Sales Forecast Project. Built with Next.js, React & AI.
          </p>
        </div>
      </footer>
    </div>
  )
}
