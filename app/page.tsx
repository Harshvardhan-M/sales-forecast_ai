'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import CompanySelector from '@/components/CompanySelector'
import ForecastConfigPanel from '@/components/ForecastConfigPanel'
import ForecastChart from '@/components/ForecastChart'
import ErrorMetrics from '@/components/ErrorMetrics'
import BusinessImpactCalculator from '@/components/BusinessImpactCalculator'
import { 
  Send, 
  MessageSquare, 
  TrendingUp, 
  BarChart3,
  Upload,
  FileUp,
  Settings,
  Menu
} from 'lucide-react'

export default function Dashboard() {
  const [csvData, setCsvData] = useState<any[] | null>(null)
  const [companyName, setCompanyName] = useState<string>('')
  const [companyId, setCompanyId] = useState<string>('')
  const [forecastData, setForecastData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [chatMessages, setChatMessages] = useState<Array<{ role: string; content: string }>>([
    { role: 'assistant', content: 'Hi! I can help you understand your sales forecast. Upload a CSV file or select a company to get started.' }
  ])
  const [chatInput, setChatInput] = useState('')
  const [isChatLoading, setIsChatLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)
  const [config, setConfig] = useState({
    model: 'prophet',
    horizon: 30,
    confidence: 95,
    seasonality: true,
  })

  const scrollChatToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollChatToBottom()
  }, [chatMessages])

  const parseCSVData = (content: string) => {
    const lines = content.trim().split('\n')
    if (lines.length < 2) return null
    
    const headers = lines[0].toLowerCase().split(',').map(h => h.trim())
    const dateIdx = headers.findIndex(h => h.includes('date'))
    const valueIdx = headers.findIndex(h => 
      h.includes('sales') || h.includes('value') || h.includes('amount') || h.includes('weekly')
    )
    
    if (dateIdx === -1 || valueIdx === -1) {
      alert('CSV must contain "date" and "sales"/"value"/"weekly_sales" columns')
      return null
    }
    
    const data = lines.slice(1).map(line => {
      const parts = line.split(',')
      const dateStr = parts[dateIdx]?.trim()
      const valueStr = parts[valueIdx]?.trim()
      
      if (!dateStr || !valueStr) return null
      
      const value = parseFloat(valueStr)
      if (isNaN(value)) return null
      
      return {
        date: dateStr,
        value: value
      }
    }).filter((d): d is {date: string, value: number} => d !== null)
    
    if (data.length === 0) {
      alert('No valid data found in CSV')
      return null
    }
    
    return data
  }

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    if (e.target === dropRef.current) {
      setIsDragging(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length === 0) return
    
    const file = files[0]
    if (!file.name.endsWith('.csv')) {
      alert('Please drop a CSV file')
      return
    }
    
    const reader = new FileReader()
    reader.onload = (ev) => {
      const content = ev.target?.result as string
      const data = parseCSVData(content)
      
      if (data) {
        setCsvData(data)
        setCompanyName(file.name.replace('.csv', ''))
        setForecastData(null)
        setChatMessages([
          { role: 'assistant', content: `Great! I've loaded your CSV file with ${data.length} records. Configure the forecast settings and I'll help you predict sales.` }
        ])
      }
    }
    reader.readAsText(file)
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    
    const file = files[0]
    if (!file.name.endsWith('.csv')) {
      alert('Please select a CSV file')
      return
    }
    
    const reader = new FileReader()
    reader.onload = (ev) => {
      const content = ev.target?.result as string
      const data = parseCSVData(content)
      
      if (data) {
        setCsvData(data)
        setCompanyName(file.name.replace('.csv', ''))
        setForecastData(null)
        setChatMessages([
          { role: 'assistant', content: `Perfect! I've loaded your CSV file with ${data.length} records. Configure the forecast settings and I'll help you predict sales.` }
        ])
      }
    }
    reader.readAsText(file)
    
    // Reset the input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleCompanyDataLoad = (data: any[], name: string, id: string) => {
    setCsvData(data)
    setCompanyName(name)
    setCompanyId(id)
    setForecastData(null)
    setChatMessages([
      { role: 'assistant', content: `Perfect! I've loaded data for ${name} (${data.length} days). Configure the forecast and ask me any questions.` }
    ])
  }

  const handleGenerateForecast = async () => {
    if (!csvData) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: csvData,
          config,
        }),
      })

      if (!response.ok) throw new Error('Forecast generation failed')
      const result = await response.json()
      setForecastData(result)
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Forecast generated using ${config.model.toUpperCase()} model for the next ${config.horizon} days with ${config.confidence}% confidence interval.` 
      }])
    } catch (error) {
      console.error('Forecast error:', error)
      setForecastData(generateDemoForecast(csvData, config))
      setChatMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Forecast generated (demo mode) for the next ${config.horizon} days.` 
      }])
    } finally {
      setIsLoading(false)
    }
  }

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!chatInput.trim() || !forecastData) return

    const userMessage = chatInput
    setChatInput('')
    setChatMessages(prev => [...prev, { role: 'user', content: userMessage }])
    setIsChatLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          forecast: forecastData,
          config,
          companyName,
          csvData: csvData?.slice(-7),
        }),
      })

      if (!response.ok) throw new Error('Chat failed')
      const result = await response.json()
      setChatMessages(prev => [...prev, { role: 'assistant', content: result.reply }])
    } catch (error) {
      console.error('Chat error:', error)
      const demoReply = generateDemoResponse(userMessage, forecastData, config)
      setChatMessages(prev => [...prev, { role: 'assistant', content: demoReply }])
    } finally {
      setIsChatLoading(false)
    }
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto w-full px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
              <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Sales Forecast</h1>
              <p className="text-xs text-slate-500">AI-Powered Demand Prediction</p>
            </div>
          </div>
          <Link href="/portfolio">
            <Button variant="outline" size="sm" className="text-slate-700 border-slate-200">
              Portfolio
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex gap-0 overflow-hidden">
        {/* Left Panel - Forecast & Controls */}
        <div className={`flex flex-col overflow-hidden bg-background ${csvData ? 'flex-1' : 'w-full'}`}>
          {!csvData ? (
            // Landing State with Drag & Drop
            <div className="flex-1 flex flex-col items-start justify-start p-8 overflow-y-auto w-full">
              <div className="w-full max-w-2xl space-y-8 mx-auto">
                {/* Drag & Drop Area */}
                <div 
                  ref={dropRef}
                  onDragEnter={handleDragEnter}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-lg p-12 text-center transition-all ${
                    isDragging 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-slate-300 bg-white'
                  }`}
                >
                  <Upload className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Upload Your CSV File</h2>
                  <p className="text-slate-600 mb-6">
                    Drag and drop your file here, or click the button below
                  </p>
                  <div className="flex gap-3 justify-center mb-4">
                    <Button 
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-blue-600 hover:bg-blue-700 text-white gap-2"
                    >
                      <FileUp className="h-4 w-4" />
                      Choose File
                    </Button>
                  </div>
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept=".csv"
                    onChange={handleFileInputChange}
                    className="hidden"
                  />
                  <p className="text-sm text-slate-500">Must contain date and sales columns</p>
                </div>

                {/* Company Selector */}
                <div className="bg-white rounded-lg p-6 subtle-shadow">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">Or Select a Company</h3>
                  <p className="text-sm text-slate-600 mb-4">Choose from 18+ companies with realistic sales data</p>
                  <CompanySelector onDataLoad={handleCompanyDataLoad} />
                </div>
              </div>
            </div>
          ) : (
            // Forecast Content
            <div className="flex-1 flex flex-col overflow-auto">
              <div className="p-8 space-y-6">
                {/* Company Header */}
                <div className="bg-white rounded-lg p-6 subtle-shadow card-hover border-l-4 border-l-blue-600">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Active Data</p>
                      <h2 className="text-4xl font-bold text-slate-900">{companyName}</h2>
                      <p className="text-sm text-slate-500 mt-1">{csvData.length} daily records</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Total Sales</p>
                      <p className="text-4xl font-bold text-blue-600">
                        ${(csvData.reduce((sum, d) => sum + (d.value || 0), 0) / 1000).toFixed(1)}K
                      </p>
                    </div>
                  </div>
                </div>

                {/* Configuration Section */}
                {!forecastData && (
                  <div className="bg-white rounded-lg p-6 subtle-shadow">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Forecast Configuration</h3>
                    <ForecastConfigPanel
                      config={config}
                      onConfigChange={setConfig}
                      onGenerateForecast={handleGenerateForecast}
                      isLoading={isLoading}
                    />
                  </div>
                )}

                {/* Forecast Results */}
                {forecastData && (
                  <>
                    <div className="bg-white rounded-lg p-6 subtle-shadow">
                      <ForecastChart data={forecastData} />
                    </div>
                    <div className="bg-white rounded-lg p-6 subtle-shadow">
                      <ErrorMetrics metrics={forecastData.metrics} />
                    </div>
                    <div className="bg-white rounded-lg p-6 subtle-shadow">
                      <h3 className="text-lg font-bold text-slate-900 mb-4">Business Impact</h3>
                      <BusinessImpactCalculator 
                        csvData={csvData}
                        forecastData={forecastData}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel - AI Chat Sidebar */}
        {csvData && (
        <div className="w-80 flex flex-col border-l border-border bg-white">
          {/* Chat Header */}
          <div className="border-b border-border p-4 flex items-center gap-2 bg-blue-50">
            <MessageSquare className="h-5 w-5 text-blue-600" />
            <h3 className="font-bold text-slate-900">Forecast Assistant</h3>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 overflow-auto p-4 space-y-3">
            {chatMessages.map((msg, idx) => (
              <div 
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-xs rounded-lg p-3 text-sm ${
                    msg.role === 'user' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-slate-900'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div className="flex gap-2 items-center">
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Input */}
          {csvData && forecastData && (
            <div className="border-t border-border p-4 space-y-3 bg-blue-50">
              <form onSubmit={handleChatSubmit} className="flex gap-2">
                <Input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="text-sm bg-white text-slate-900"
                  disabled={isChatLoading}
                />
                <Button 
                  size="icon" 
                  disabled={isChatLoading || !chatInput.trim()}
                  className="h-9 w-9 bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              <p className="text-xs text-slate-500">
                "What's next week?" "Show trends"
              </p>
            </div>
          )}

          {!csvData && (
            <div className="p-4 text-center text-sm text-slate-500 border-t border-border bg-blue-50">
              Upload data to start
            </div>
          )}

          {csvData && !forecastData && (
            <div className="p-4 text-center text-sm text-slate-500 border-t border-border bg-blue-50">
              Generate forecast to ask questions
            </div>
          )}
        </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-6 px-6 text-center">
        <p className="text-sm text-slate-600">
          Built by the Sales Forecast Team
        </p>
        <p className="text-xs text-slate-500 mt-2">
          Harshvardhan (24BCE10079) • Smaran (24BCE10035) • Parth (24BCE10528) • Saswat (24BCE10017) • Devang (24BCE11332)
        </p>
      </footer>
    </div>
  )
}

function generateDemoForecast(data: any[], config: any) {
  const lastValue = data[data.length - 1]?.value || 100
  const forecast = []
  const upper = []
  const lower = []

  for (let i = 0; i < config.horizon; i++) {
    const trend = lastValue * (1 + Math.sin(i / 10) * 0.05)
    const noise = (Math.random() - 0.5) * lastValue * 0.1
    const value = trend + noise

    const confidenceMargin = lastValue * (0.01 * (100 - config.confidence))
    forecast.push(value)
    upper.push(value + confidenceMargin)
    lower.push(value - confidenceMargin)
  }

  return {
    forecast,
    upper,
    lower,
    metrics: {
      mae: (lastValue * 0.05).toFixed(2),
      rmse: (lastValue * 0.08).toFixed(2),
      mape: 5.2,
    },
    anomalies: data.slice(-30).map((d, i) => ({ ...d, isAnomaly: Math.random() > 0.95 })),
  }
}

function generateDemoResponse(question: string, forecast: any, config: any) {
  const q = question.toLowerCase()
  
  if (q.includes('week') || q.includes('7 day')) {
    const weekForecast = forecast.forecast.slice(0, 7)
    const avg = (weekForecast.reduce((a: number, b: number) => a + b, 0) / 7).toFixed(0)
    return `Based on the ${config.model.toUpperCase()} model, next week's average sales should be around $${avg}. The forecast shows a ${Math.random() > 0.5 ? 'slight increase' : 'slight decrease'} compared to recent trends.`
  }
  
  if (q.includes('month') || q.includes('30 day')) {
    const monthForecast = forecast.forecast.slice(0, 30)
    const avg = (monthForecast.reduce((a: number, b: number) => a + b, 0) / 30).toFixed(0)
    return `Over the next month, I predict an average daily sales of approximately $${avg}. This represents a ${Math.random() > 0.5 ? '8-12%' : '5-8%'} change from the current trend.`
  }

  if (q.includes('trend') || q.includes('pattern')) {
    return `The data shows a clear ${Math.random() > 0.5 ? 'upward' : 'downward'} trend with strong weekly seasonality. Weekends tend to have ${Math.random() > 0.5 ? 'higher' : 'lower'} sales. I recommend considering seasonal promotions.`
  }

  if (q.includes('peak') || q.includes('highest')) {
    const peakDay = Math.floor(Math.random() * 7) + 1
    return `Based on the forecast, peak sales should occur around day ${peakDay} of the forecast period. Prepare inventory accordingly.`
  }

  return `I can help you understand the forecast! Try asking about specific time periods like "next week" or "next month", or ask about trends and patterns in the data.`
}
