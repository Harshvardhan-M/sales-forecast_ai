'use client'

import { Card } from '@/components/ui/card'

interface DataSummaryProps {
  label: string
  value: string
  detail: string
}

export default function DataSummary({ label, value, detail }: DataSummaryProps) {
  return (
    <Card className="p-6 text-center border-t-4 border-t-primary">
      <p className="text-sm text-muted-foreground mb-2">{label}</p>
      <p className="text-3xl font-bold text-foreground mb-2">{value}</p>
      <p className="text-xs text-muted-foreground">{detail}</p>
    </Card>
  )
}
