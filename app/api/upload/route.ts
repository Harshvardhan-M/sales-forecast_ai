import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    if (!file.type.includes('csv') && !file.name.endsWith('.csv')) {
      return NextResponse.json(
        { error: 'File must be CSV format' },
        { status: 400 }
      )
    }

    const text = await file.text()
    const lines = text.trim().split('\n')
    
    if (lines.length < 2) {
      return NextResponse.json(
        { error: 'CSV must have at least 2 rows (header + data)' },
        { status: 400 }
      )
    }

    const headers = lines[0].split(',').map((h: string) => h.trim().toLowerCase())

    // Validate required columns
    const hasDate = headers.includes('date')
    const hasValue = headers.includes('value')

    if (!hasValue) {
      return NextResponse.json(
        { error: 'CSV must have a "value" column' },
        { status: 400 }
      )
    }

    // Parse data
    const data = lines.slice(1)
      .filter((line: string) => line.trim())
      .map((line: string) => {
        const values = line.split(',').map((v: string) => v.trim())
        const obj: any = {}

        headers.forEach((header: string, i: number) => {
          const value = values[i]
          if (header === 'value') {
            obj.value = parseFloat(value) || 0
          } else {
            obj[header] = isNaN(Number(value)) ? value : Number(value)
          }
        })

        return obj
      })
      .filter((d: any) => d.value > 0) // Filter out invalid values

    if (data.length < 7) {
      return NextResponse.json(
        { error: 'Minimum 7 valid data points required' },
        { status: 400 }
      )
    }

    return NextResponse.json({
      success: true,
      rowsProcessed: data.length,
      data,
    })
  } catch (error) {
    console.error('[v0] Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to process file' },
      { status: 500 }
    )
  }
}
