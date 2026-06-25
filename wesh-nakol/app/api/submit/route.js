import { NextResponse } from 'next/server'
import { appendToSheet } from '@/lib/sheets'

export async function POST(request) {
  try {
    const answers = await request.json()
    await appendToSheet(answers)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
