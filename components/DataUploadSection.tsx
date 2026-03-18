'use client'

import React from "react"

import { useState, useRef } from 'react'
import { Upload, FileUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface DataUploadSectionProps {
  onDataUpload: (data: any[]) => void
}

export default function DataUploadSection({ onDataUpload }: DataUploadSectionProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const parseCSV = (text: string) => {
    const lines = text.trim().split('\n')
    const headers = lines[0].split(',').map(h => h.trim())
    
    return lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim())
      const obj: any = {}
      headers.forEach((header, i) => {
        const value = values[i]
        obj[header.toLowerCase()] = isNaN(Number(value)) ? value : Number(value)
      })
      return obj
    })
  }

  const handleFileSelect = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const data = parseCSV(text)
      onDataUpload(data)
    }
    reader.readAsText(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file?.type === 'text/csv') {
      handleFileSelect(file)
    }
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          isDragging
            ? 'border-accent bg-accent/10'
            : 'border-border hover:border-accent/50'
        }`}
      >
        <FileUp className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
        <p className="text-sm font-medium text-foreground">Drag & drop CSV file here</p>
        <p className="text-xs text-muted-foreground mt-1">or click to browse</p>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) handleFileSelect(file)
          }}
          className="hidden"
          onClick={(e) => {
            e.currentTarget.value = ''
          }}
        />
        
        <Button
          onClick={() => fileInputRef.current?.click()}
          variant="outline"
          size="sm"
          className="mt-4"
        >
          <Upload className="h-4 w-4 mr-2" />
          Select File
        </Button>
      </div>

      <div className="bg-secondary/30 rounded-lg p-3 border border-border">
        <p className="text-xs font-medium text-foreground mb-2">CSV Format:</p>
        <code className="text-xs text-muted-foreground block">
          date,value<br />
          2024-01-01,1000<br />
          2024-01-02,1050
        </code>
      </div>
    </div>
  )
}
