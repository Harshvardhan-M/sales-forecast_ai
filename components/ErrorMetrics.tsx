'use client'

import { TrendingUp, TrendingDown } from 'lucide-react'

interface ErrorMetricsProps {
  metrics: {
    mae: string | number
    rmse: string | number
    mape: number
  }
}

export default function ErrorMetrics({ metrics }: ErrorMetricsProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground">Model Performance</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* MAE */}
        <div className="bg-secondary/30 rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">
                Mean Absolute Error
              </p>
              <p className="text-2xl font-bold text-foreground mt-2">
                {typeof metrics.mae === 'number' ? metrics.mae.toFixed(2) : metrics.mae}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Average forecast deviation
              </p>
            </div>
            <TrendingDown className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>

        {/* RMSE */}
        <div className="bg-secondary/30 rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">
                Root Mean Squared Error
              </p>
              <p className="text-2xl font-bold text-foreground mt-2">
                {typeof metrics.rmse === 'number' ? metrics.rmse.toFixed(2) : metrics.rmse}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Penalizes large errors
              </p>
            </div>
            <TrendingDown className="h-5 w-5 text-muted-foreground" />
          </div>
        </div>

        {/* MAPE */}
        <div className="bg-secondary/30 rounded-lg p-4 border border-border">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase">
                Mean Absolute % Error
              </p>
              <p className="text-2xl font-bold text-accent">
                {metrics.mape.toFixed(2)}%
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Percentage accuracy
              </p>
            </div>
            {metrics.mape < 10 ? (
              <TrendingUp className="h-5 w-5 text-accent" />
            ) : (
              <TrendingDown className="h-5 w-5 text-orange-500" />
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
        <p className="text-sm text-foreground">
          <span className="font-semibold">Model Performance:</span> {metrics.mape < 10 ? 'Excellent' : metrics.mape < 20 ? 'Good' : 'Fair'} accuracy with {metrics.mape.toFixed(2)}% mean error on average.
        </p>
      </div>
    </div>
  )
}
