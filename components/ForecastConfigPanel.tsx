'use client'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Spinner } from '@/components/ui/spinner'

interface ForecastConfigPanelProps {
  config: {
    model: string
    horizon: number
    confidence: number
    seasonality: boolean
  }
  onConfigChange: (config: any) => void
  onGenerateForecast: () => void
  isLoading: boolean
}

export default function ForecastConfigPanel({
  config,
  onConfigChange,
  onGenerateForecast,
  isLoading,
}: ForecastConfigPanelProps) {
  return (
    <div className="space-y-6">
      {/* Model Selection */}
      <div className="space-y-2">
        <Label htmlFor="model" className="text-sm font-medium">
          Forecasting Model
        </Label>
        <Select value={config.model} onValueChange={(model) => onConfigChange({ ...config, model })}>
          <SelectTrigger id="model">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="arima">ARIMA</SelectItem>
            <SelectItem value="prophet">Prophet (Recommended)</SelectItem>
            <SelectItem value="ensemble">Ensemble</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Prophet handles seasonality well; ARIMA for stationary data; Ensemble combines both
        </p>
      </div>

      {/* Forecast Horizon */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label htmlFor="horizon" className="text-sm font-medium">
            Forecast Horizon
          </Label>
          <span className="text-sm font-semibold text-accent">{config.horizon} days</span>
        </div>
        <Slider
          id="horizon"
          min={7}
          max={180}
          step={1}
          value={[config.horizon]}
          onValueChange={(value) => onConfigChange({ ...config, horizon: value[0] })}
          className="w-full"
        />
        <div className="flex gap-2 text-xs text-muted-foreground">
          <span>7</span>
          <span className="flex-1 text-center">30</span>
          <span>180</span>
        </div>
      </div>

      {/* Confidence Interval */}
      <div className="space-y-2">
        <Label htmlFor="confidence" className="text-sm font-medium">
          Confidence Level
        </Label>
        <Select 
          value={config.confidence.toString()} 
          onValueChange={(value) => onConfigChange({ ...config, confidence: parseInt(value) })}
        >
          <SelectTrigger id="confidence">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="80">80% Confidence</SelectItem>
            <SelectItem value="90">90% Confidence</SelectItem>
            <SelectItem value="95">95% Confidence</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">
          Higher confidence = wider prediction bands
        </p>
      </div>

      {/* Seasonality Toggle */}
      <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg border border-border">
        <Label htmlFor="seasonality" className="text-sm font-medium cursor-pointer">
          Include Seasonality
        </Label>
        <Switch
          id="seasonality"
          checked={config.seasonality}
          onCheckedChange={(checked) =>
            onConfigChange({ ...config, seasonality: checked })
          }
        />
      </div>

      {/* Generate Button */}
      <Button
        onClick={onGenerateForecast}
        disabled={isLoading}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
      >
        {isLoading ? (
          <>
            <Spinner className="h-4 w-4 mr-2" />
            Generating Forecast...
          </>
        ) : (
          'Generate Forecast'
        )}
      </Button>
    </div>
  )
}
