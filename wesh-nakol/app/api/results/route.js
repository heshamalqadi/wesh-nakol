import { NextResponse } from 'next/server'
import { getSheetData } from '@/lib/sheets'

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const pwd = searchParams.get('pwd')

  if (pwd !== process.env.DASHBOARD_PASSWORD) {
    return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
  }

  try {
    const data = await getSheetData()
    return NextResponse.json({ data })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
