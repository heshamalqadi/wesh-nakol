import { google } from 'googleapis'

export async function appendToSheet(answers) {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })

  const sheets = google.sheets({ version: 'v4', auth })

  const row = [
    new Date().toLocaleString('ar-SA', { timeZone: 'Asia/Riyadh' }),
    answers.frequency   || '',
    Array.isArray(answers.currentBehavior)
      ? answers.currentBehavior.join(', ')
      : (answers.currentBehavior || ''),
    answers.excitement  || '',
    answers.willingness || '',
    answers.feature     || '',
  ]

  await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: 'Sheet1!A:F',
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [row] },
  })
}

export async function getSheetData() {
  const auth = new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
  })

  const sheets = google.sheets({ version: 'v4', auth })

  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEET_ID,
    range: 'Sheet1!A:F',
  })

  const rows = res.data.values || []
  if (rows.length <= 1) return []

  return rows.slice(1).map(r => ({
    timestamp:       r[0] || '',
    frequency:       r[1] || '',
    currentBehavior: r[2] || '',
    excitement:      r[3] || '',
    willingness:     r[4] || '',
    feature:         r[5] || '',
  }))
}
