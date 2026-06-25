'use client'
import { useState } from 'react'

const font = "'Cairo', sans-serif"
const C = { bg:'#0f172a', card:'#1e293b', ink:'#f1f5f9', sub:'#94a3b8', accent:'#F5A623', border:'#334155' }

const LABELS = {
  frequency:       { title:'تكرار المشكلة',    map:{ daily:'يومياً', often:'٣-٤ مرات', sometimes:'مرة أو مرتين', never:'ما أعاني' } },
  excitement:      { title:'مستوى الحماس',     map:{ '1':'١', '2':'٢', '3':'٣', '4':'٤', '5':'٥' } },
  willingness:     { title:'الاستعداد للدفع',  map:{ free:'مجاني', low:'٥-١٠ ر', mid:'١٥-٢٥ ر', high:'أكثر' } },
  feature:         { title:'الميزة المطلوبة',  map:{ prices:'أسعار', social:'أصحاب', cashback:'كاشباك', weekly:'أسبوعي' } },
}

function count(data, field) {
  const tally = {}
  data.forEach(r => {
    const v = r[field]?.trim()
    if (!v) return
    tally[v] = (tally[v] || 0) + 1
  })
  return tally
}

function BarChart({ tally, labelMap, total }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:10, direction:'rtl' }}>
      {Object.entries(tally).sort((a,b) => b[1]-a[1]).map(([k,v]) => (
        <div key={k}>
          <div style={{ display:'flex', justifyContent:'space-between', marginBottom:4 }}>
            <span style={{ fontFamily:font, fontSize:13, color:C.ink }}>{labelMap[k] || k}</span>
            <span style={{ fontFamily:font, fontSize:13, color:C.accent, fontWeight:700 }}>{v} ({Math.round(v/total*100)}٪)</span>
          </div>
          <div style={{ height:10, background:C.border, borderRadius:99, overflow:'hidden' }}>
            <div style={{
              height:'100%', width:`${(v/total)*100}%`,
              background:`linear-gradient(90deg, ${C.accent}, #E84040)`,
              borderRadius:99, transition:'width 0.6s ease',
            }}/>
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Dashboard() {
  const [pwd, setPwd]   = useState('')
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const load = async () => {
    setLoading(true); setError('')
    try {
      const res = await fetch(`/api/results?pwd=${encodeURIComponent(pwd)}`)
      const json = await res.json()
      if (!res.ok) { setError(json.error || 'خطأ'); setLoading(false); return }
      setData(json.data)
    } catch { setError('تعذّر الاتصال') }
    setLoading(false)
  }

  const avgExcitement = data?.length
    ? (data.reduce((s,r) => s + (parseFloat(r.excitement) || 0), 0) / data.length).toFixed(1)
    : null

  return (
    <div style={{ minHeight:'100vh', background:C.bg, fontFamily:font, padding:'32px 20px', direction:'rtl' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap');`}</style>

      <div style={{ maxWidth:640, margin:'0 auto' }}>
        <h1 style={{ color:C.ink, fontSize:26, fontWeight:900, marginBottom:6 }}>📊 لوحة النتائج</h1>
        <p style={{ color:C.sub, fontSize:14, marginBottom:32 }}>استبانة وش ناكل؟ — للمؤسس فقط</p>

        {!data && (
          <div style={{
            background:C.card, borderRadius:20, padding:'28px 24px',
            border:`1px solid ${C.border}`,
          }}>
            <p style={{ color:C.sub, fontSize:14, marginBottom:14 }}>أدخل كلمة المرور للوصول</p>
            <input
              type="password"
              value={pwd}
              onChange={e => setPwd(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && load()}
              placeholder="كلمة المرور"
              style={{
                width:'100%', padding:'13px 16px', borderRadius:12, marginBottom:12,
                border:`1.5px solid ${C.border}`, background:'rgba(255,255,255,0.05)',
                color:C.ink, fontFamily:font, fontSize:15,
              }}
            />
            {error && <p style={{ color:'#EF4444', fontSize:13, marginBottom:12 }}>{error}</p>}
            <button
              onClick={load}
              disabled={loading || !pwd}
              style={{
                width:'100%', padding:'13px', borderRadius:12, border:'none',
                background: pwd ? `linear-gradient(135deg, ${C.accent}, #E84040)` : C.border,
                color: pwd ? '#fff' : C.sub,
                fontFamily:font, fontWeight:800, fontSize:15, cursor: pwd ? 'pointer' : 'not-allowed',
              }}
            >
              {loading ? '⏳ جاري التحميل...' : 'دخول →'}
            </button>
          </div>
        )}

        {data && (
          <div>
            {/* Stats row */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, marginBottom:24 }}>
              {[
                { icon:'👥', val:data.length,          label:'إجمالي الإجابات' },
                { icon:'⭐', val:avgExcitement ?? '–',  label:'متوسط الحماس / ٥' },
                { icon:'💰', val: data.filter(r => r.willingness !== 'free').length,  label:'مستعدون للدفع' },
              ].map(s => (
                <div key={s.label} style={{
                  background:C.card, borderRadius:16, padding:'18px 14px',
                  border:`1px solid ${C.border}`, textAlign:'center',
                }}>
                  <div style={{ fontSize:28, marginBottom:6 }}>{s.icon}</div>
                  <div style={{ color:C.accent, fontWeight:900, fontSize:24, marginBottom:2 }}>{s.val}</div>
                  <div style={{ color:C.sub, fontSize:11, lineHeight:1.4 }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Charts */}
            {Object.entries(LABELS).map(([field, { title, map }]) => {
              const tally = count(data, field)
              if (!Object.keys(tally).length) return null
              return (
                <div key={field} style={{
                  background:C.card, borderRadius:16, padding:'20px',
                  border:`1px solid ${C.border}`, marginBottom:16,
                }}>
                  <h3 style={{ color:C.ink, fontWeight:700, fontSize:16, marginBottom:16 }}>{title}</h3>
                  <BarChart tally={tally} labelMap={map} total={data.length} />
                </div>
              )
            })}

            {/* Behavior (multi) */}
            <div style={{
              background:C.card, borderRadius:16, padding:'20px',
              border:`1px solid ${C.border}`, marginBottom:16,
            }}>
              <h3 style={{ color:C.ink, fontWeight:700, fontSize:16, marginBottom:16 }}>السلوك الحالي (متعدد)</h3>
              <BarChart
                tally={(() => {
                  const t = {}
                  data.forEach(r => {
                    r.currentBehavior.split(',').forEach(v => {
                      const key = v.trim()
                      if (key) t[key] = (t[key]||0)+1
                    })
                  })
                  return t
                })()}
                labelMap={{ delivery:'ديليفري', friends:'أصحاب', same:'نفس المكان', google:'قوقل/تيكتوك' }}
                total={data.length}
              />
            </div>

            {/* Raw table */}
            <div style={{ background:C.card, borderRadius:16, padding:'20px', border:`1px solid ${C.border}` }}>
              <h3 style={{ color:C.ink, fontWeight:700, fontSize:16, marginBottom:16 }}>جميع الإجابات ({data.length})</h3>
              <div style={{ overflowX:'auto' }}>
                <table style={{ width:'100%', borderCollapse:'collapse', fontFamily:font, fontSize:12, direction:'rtl' }}>
                  <thead>
                    <tr style={{ borderBottom:`1px solid ${C.border}` }}>
                      {['الوقت','التكرار','السلوك','الحماس','الدفع','الميزة'].map(h => (
                        <th key={h} style={{ padding:'8px 10px', color:C.sub, fontWeight:700, textAlign:'right', whiteSpace:'nowrap' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((r,i) => (
                      <tr key={i} style={{ borderBottom:`1px solid ${C.border}33` }}>
                        <td style={{ padding:'8px 10px', color:C.sub, whiteSpace:'nowrap' }}>{r.timestamp}</td>
                        <td style={{ padding:'8px 10px', color:C.ink }}>{LABELS.frequency.map[r.frequency]||r.frequency}</td>
                        <td style={{ padding:'8px 10px', color:C.ink, maxWidth:140 }}>{r.currentBehavior}</td>
                        <td style={{ padding:'8px 10px', color:C.accent, fontWeight:700, textAlign:'center' }}>{r.excitement}</td>
                        <td style={{ padding:'8px 10px', color:C.ink }}>{LABELS.willingness.map[r.willingness]||r.willingness}</td>
                        <td style={{ padding:'8px 10px', color:C.ink }}>{LABELS.feature.map[r.feature]||r.feature}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
