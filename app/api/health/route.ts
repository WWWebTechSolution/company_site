import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const healthcheck = {
      uptime: process.uptime(),
      message: 'OK',
      timestamp: Date.now(),
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0'
    }
    
    return NextResponse.json(healthcheck, { status: 200 })
  } catch (error) {
    return NextResponse.json(
      { message: 'Error', error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
