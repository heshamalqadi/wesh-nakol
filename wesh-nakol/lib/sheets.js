import { google } from 'googleapis'

function getAuth() {
  // Handle all possible formats of the private key from Vercel env vars
  let privateKey = process.env.GOOGLE_PRIVATE_KEY || ''
  
  // Remove surrounding quotes if present
  privateKey = privateKey.replace(/^["']|["']$/g, '')
  
  // Replace literal \n with actual newlines
  privateKey = privateKey.replace(/\\n/g, '\n')

  return new google.auth.GoogleAuth({
    credentials: {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: privateKey,
    },
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  })
}

export async function appendToSheet(answers) {
  const sheets = google.sheets({ version: 'v4', auth: getAuth() })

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
  const sheets = google.sheets({ version: 'v4', auth: getAuth() })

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
