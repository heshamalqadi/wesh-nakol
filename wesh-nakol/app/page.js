'use client'
import { useState } from 'react'

const C = {
  bg: '#1A1A2E', card: 'rgba(255,255,255,0.05)',
  border: 'rgba(255,255,255,0.08)', ink: '#FFF8F0',
  sub: '#C4A882', accent: '#F5A623', red: '#E84040',
}
const font = "'Cairo', sans-serif"

const QUESTIONS = [
  {
    id: 'frequency',
    emoji: '😩',
    q: 'كم مرة في الأسبوع تفكر «وش ناكل اليوم؟» وتضيع وقت؟',
    sub: 'كن صريحاً، ما راح نحكم عليك 😄',
    type: 'single',
    opts: [
      { v: 'daily',     l: 'يومياً تقريباً',        e: '💀' },
      { v: 'often',     l: '٣-٤ مرات بالأسبوع',     e: '😅' },
      { v: 'sometimes', l: 'مرة أو مرتين',           e: '🤷' },
      { v: 'never',     l: 'ما يصير عندي هالمشكلة', e: '🦸' },
    ],
  },
  {
    id: 'currentBehavior',
    emoji: '📱',
    q: 'وش تسوي عادةً لما ما تعرف وين تاكل؟',
    sub: 'اختر كل اللي ينطبق عليك، ثم اضغط التالي',
    type: 'multi',
    opts: [
      { v: 'delivery', l: 'أفتح تطبيق ديليفري وأتصفح لين أتعب', e: '📦' },
      { v: 'friends',  l: 'أسأل أصحابي في الواتساب',             e: '💬' },
      { v: 'same',     l: 'أروح لنفس المكان المضمون',            e: '🔁' },
      { v: 'google',   l: 'أسأل قوقل أو TikTok',                 e: '🔍' },
    ],
  },
  {
    id: 'excitement',
    emoji: '✨',
    q: 'تطبيق يسألك ٥ أسئلة بالعامية ويرشح لك مطاعم تناسب مودك الحين؟',
    sub: 'وش رأيك بهالفكرة؟',
    type: 'scale',
  },
  {
    id: 'willingness',
    emoji: '💸',
    q: 'كم تدفع شهرياً باشتراك لو التطبيق وفّر عليك قرار الأكل يومياً؟',
    sub: 'صراحة تامة، وعدنا 🤝',
    type: 'single',
    opts: [
      { v: 'free', l: 'ما أدفع، لازم مجاني',       e: '🆓' },
      { v: 'low',  l: '٥-١٠ ريال',                  e: '💰' },
      { v: 'mid',  l: '١٥-٢٥ ريال',                 e: '💳' },
      { v: 'high', l: 'أكثر لو التجربة ممتازة',     e: '👑' },
    ],
  },
  {
    id: 'feature',
    emoji: '🚀',
    q: 'أي ميزة إضافية تخلي التطبيق لا يُقاوَم؟',
    sub: 'اختر أهم شيء بالنسبة لك',
    type: 'single',
    opts: [
      { v: 'prices',   l: 'مقارنة أسعار المطاعم مباشرة',   e: '📊' },
      { v: 'social',   l: 'رأي الأصحاب داخل التطبيق',      e: '👥' },
      { v: 'cashback', l: 'كاشباك أو نقاط على كل طلب',     e: '🎁' },
      { v: 'weekly',   l: 'قائمة «ماذا آكل هذا الأسبوع»',  e: '📅' },
    ],
  },
]

function ProgressBar({ current, total }) {
  const pct = (current / total) * 100
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6, direction:'rtl' }}>
        <span style={{ color:C.sub, fontSize:13, fontFamily:font }}>سؤال {current} من {total}</span>
        <span style={{ color:C.accent, fontSize:13, fontFamily:font, fontWeight:700 }}>{Math.round(pct)}٪</span>
      </div>
      <div style={{ height:6, background:'rgba(255,255,255,0.08)', borderRadius:99, overflow:'hidden' }}>
        <div style={{
          height:'100%', width:`${pct}%`,
          background:`linear-gradient(90deg, ${C.accent}, ${C.red})`,
          borderRadius:99, transition:'width 0.5s cubic-bezier(.4,0,.2,1)',
        }}/>
      </div>
    </div>
  )
}

function Pill({ active, emoji, children, onClick }) {
  return (
    <button onClick={onClick} style={{
      display:'flex', alignItems:'center', gap:12,
      padding:'13px 16px', borderRadius:14, width:'100%',
      border:`2px solid ${active ? C.accent : C.border}`,
      background: active ? 'rgba(245,166,35,0.12)' : 'rgba(255,255,255,0.04)',
      color: active ? C.accent : C.ink,
      fontFamily:font, fontSize:15, fontWeight: active ? 700 : 400,
      cursor:'pointer', transition:'all 0.15s', direction:'rtl', textAlign:'right',
    }}>
      <span style={{ fontSize:22 }}>{emoji}</span>
      <span style={{ flex:1 }}>{children}</span>
      {active && <span style={{ color:C.accent }}>✓</span>}
    </button>
  )
}

function ScaleInput({ value, onChange }) {
  return (
    <div style={{ direction:'rtl', marginTop:8 }}>
      <div style={{ display:'flex', gap:10, justifyContent:'center', marginBottom:12 }}>
        {[1,2,3,4,5].map(n => (
          <button key={n} onClick={() => onChange(n)} style={{
            width:54, height:54, borderRadius:'50%',
            border:`2.5px solid ${value===n ? C.accent : C.border}`,
            background: value===n ? 'rgba(245,166,35,0.18)' : 'rgba(255,255,255,0.04)',
            color: value===n ? C.accent : C.sub,
            fontSize: value===n ? 22 : 18, fontWeight:700,
            cursor:'pointer', transition:'all 0.2s',
            transform: value===n ? 'scale(1.15)' : 'scale(1)',
            fontFamily:font,
          }}>{n}</button>
        ))}
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', paddingInline:4 }}>
        <span style={{ color:C.sub, fontSize:12, fontFamily:font }}>ما أحتاجه</span>
        <span style={{ color:C.accent, fontSize:12, fontFamily:font }}>فكرة ممتازة! ⭐</span>
      </div>
    </div>
  )
}

export default function SurveyPage() {
  const [phase, setPhase]     = useState('intro')
  const [qIndex, setQIndex]   = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [copied, setCopied]   = useState(false)

  const q = QUESTIONS[qIndex]
  const isLast = qIndex === QUESTIONS.length - 1

  // Submit answers to API
  const submit = async (ans) => {
    setSubmitting(true)
    try {
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ans),
      })
    } catch (e) { console.error(e) }
    setSubmitting(false)
    setPhase('done')
  }

  // Move to next question or submit if last
  const goNext = (ans) => {
    if (isLast) {
      submit(ans)
    } else {
      setQIndex(i => i + 1)
    }
  }

  // Handle single choice — auto-advance after 300ms
  const handleSingle = (val) => {
    const next = { ...answers, [q.id]: val }
    setAnswers(next)
    setTimeout(() => goNext(next), 300)
  }

  // Handle scale — auto-advance after 400ms
  const handleScale = (val) => {
    const next = { ...answers, [q.id]: val }
    setAnswers(next)
    setTimeout(() => goNext(next), 400)
  }

  // Handle multi — toggle selection, button advances manually
  const handleMulti = (val) => {
    const prev = answers[q.id] || []
    const next = prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]
    setAnswers(a => ({ ...a, [q.id]: next }))
  }

  const multiSelected = Array.isArray(answers[q?.id]) && answers[q?.id].length > 0

  const excitement = answers.excitement >= 4 ? '🔥 أنت من أكثر الناس حماساً!'
    : answers.excitement >= 3 ? '👍 شايف فيها فرصة!'
    : answers.excitement ? '🤔 خلنا نقنعك أكثر 😄'
    : '🙌 شكراً على وقتك!'

  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true); setTimeout(() => setCopied(false), 2500)
    })
  }

  const styles = {
    wrap: {
      minHeight:'100vh',
      background:'linear-gradient(160deg, #1A1A2E 0%, #16213E 50%, #0F3460 100%)',
      display:'flex', alignItems:'center', justifyContent:'center',
      padding:'24px 16px', fontFamily:font,
    },
    card: {
      width:'100%', maxWidth:440,
      background:'rgba(255,255,255,0.04)',
      backdropFilter:'blur(20px)',
      borderRadius:24, border:`1px solid ${C.border}`,
      padding:'32px 28px',
      boxShadow:'0 24px 64px rgba(0,0,0,0.5)',
    },
    brandBadge: {
      display:'inline-flex', alignItems:'center', gap:8,
      background:'rgba(245,166,35,0.12)',
      border:'1px solid rgba(245,166,35,0.25)',
      borderRadius:99, padding:'6px 16px',
    },
    h1: {
      color:C.ink, fontFamily:font, fontSize:28, fontWeight:900,
      marginBottom:12, direction:'rtl', lineHeight:1.3, textAlign:'center',
    },
    p: { color:C.sub, fontFamily:font, fontSize:15, textAlign:'center', direction:'rtl', lineHeight:1.8 },
    btn: {
      width:'100%', padding:'16px 0', borderRadius:14, border:'none',
      background:`linear-gradient(135deg, ${C.accent}, ${C.red})`,
      color:'#fff', fontFamily:font, fontSize:17, fontWeight:800,
      cursor:'pointer', letterSpacing:0.3,
    },
    h2: {
      color:C.ink, fontFamily:font,
      fontSize:'clamp(17px,4.5vw,21px)', fontWeight:800,
      textAlign:'center', direction:'rtl', lineHeight:1.5, marginBottom:6,
    },
  }

  return (
    <div style={styles.wrap}>
      <div style={styles.card}>

        {/* Brand */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', marginBottom:28 }}>
          <div style={styles.brandBadge}>
            <span style={{ fontSize:16 }}>🍔</span>
            <span style={{ color:C.accent, fontFamily:font, fontWeight:800, fontSize:15 }}>وش ناكل؟</span>
          </div>
        </div>

        {/* ── INTRO ── */}
        {phase === 'intro' && (
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:56, marginBottom:16 }}>🤔</div>
            <h1 style={styles.h1}>
              ساعدنا نبني{' '}
              <span style={{
                background:`linear-gradient(135deg, ${C.accent}, ${C.red})`,
                WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
              }}>وش ناكل؟</span>
            </h1>
            <p style={{ ...styles.p, marginBottom:28 }}>
              ٥ أسئلة بس، ما تاخذ أكثر من دقيقتين.<br/>
              رأيك يشكّل التطبيق اللي يحل هالمشكلة لنا كلنا يومياً 🙌
            </p>
            <div style={{ display:'flex', justifyContent:'center', gap:24, marginBottom:28 }}>
              {[['⚡','دقيقتين'],['🔒','مجهول'],['🎯','٥ أسئلة']].map(([icon,label]) => (
                <div key={label} style={{ textAlign:'center' }}>
                  <div style={{ fontSize:22 }}>{icon}</div>
                  <div style={{ color:C.sub, fontFamily:font, fontSize:12, marginTop:4 }}>{label}</div>
                </div>
              ))}
            </div>
            <button style={styles.btn} onClick={() => setPhase('quiz')}>يالله نبدأ 🚀</button>
          </div>
        )}

        {/* ── QUIZ ── */}
        {phase === 'quiz' && (
          <div>
            <ProgressBar current={qIndex + 1} total={QUESTIONS.length} />

            <div style={{ textAlign:'center', marginBottom:20 }}>
              <div style={{ fontSize:48, marginBottom:10 }}>{q.emoji}</div>
              <h2 style={styles.h2}>{q.q}</h2>
              {q.sub && (
                <p style={{ color:C.sub, fontFamily:font, fontSize:14, textAlign:'center', direction:'rtl', marginBottom:24 }}>
                  {q.sub}
                </p>
              )}
            </div>

            {/* SCALE */}
            {q.type === 'scale' && (
              <ScaleInput
                value={answers[q.id]}
                onChange={handleScale}
              />
            )}

            {/* SINGLE or MULTI */}
            {(q.type === 'single' || q.type === 'multi') && (
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {q.opts.map(opt => {
                  const ansVal = answers[q.id]
                  const active = q.type === 'multi'
                    ? Array.isArray(ansVal) && ansVal.includes(opt.v)
                    : ansVal === opt.v
                  return (
                    <Pill
                      key={opt.v}
                      active={active}
                      emoji={opt.e}
                      onClick={() => q.type === 'multi' ? handleMulti(opt.v) : handleSingle(opt.v)}
                    >
                      {opt.l}
                    </Pill>
                  )
                })}
              </div>
            )}

            {/* Next button — ONLY for multi */}
            {q.type === 'multi' && (
              <button
                onClick={() => goNext({ ...answers })}
                disabled={!multiSelected || submitting}
                style={{
                  ...styles.btn, marginTop:24,
                  background: multiSelected
                    ? `linear-gradient(135deg, ${C.accent}, ${C.red})`
                    : 'rgba(255,255,255,0.06)',
                  color: multiSelected ? '#fff' : 'rgba(255,255,255,0.25)',
                  cursor: multiSelected ? 'pointer' : 'not-allowed',
                }}
              >
                التالي ←
              </button>
            )}

            {submitting && (
              <div style={{ textAlign:'center', marginTop:20, color:C.sub, fontFamily:font, fontSize:14 }}>
                ⏳ يرسل إجاباتك...
              </div>
            )}
          </div>
        )}

        {/* ── DONE ── */}
        {phase === 'done' && (
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:64, marginBottom:12 }}>🎉</div>
            <h2 style={{ ...styles.h2, fontSize:26 }}>شكراً لك!</h2>
            <p style={{ color:C.accent, fontFamily:font, fontWeight:700, fontSize:16, marginBottom:6, direction:'rtl' }}>
              {excitement}
            </p>
            <p style={{ ...styles.p, marginBottom:32 }}>
              إجاباتك وصلت ورأيك مهم لنا.<br/>
              شارك الاستبانة مع أصحابك وساعدنا نبني المنتج الصح! 🙌
            </p>

            <div style={{
              background:'rgba(245,166,35,0.08)',
              border:`1.5px solid rgba(245,166,35,0.25)`,
              borderRadius:16, padding:'18px', marginBottom:12, direction:'rtl',
            }}>
              <p style={{ color:C.sub, fontFamily:font, fontSize:13, marginBottom:10 }}>
                شارك الرابط مع أصحابك
              </p>
              <div style={{
                display:'flex', alignItems:'center', gap:10,
                background:'rgba(0,0,0,0.3)', borderRadius:10, padding:'10px 14px',
              }}>
                <span style={{ color:C.accent, fontFamily:'monospace', fontSize:12, flex:1, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', textAlign:'left' }}>
                  {shareUrl}
                </span>
                <button onClick={handleCopy} style={{
                  background: copied ? '#22c55e' : C.accent,
                  border:'none', borderRadius:8,
                  color:'#1A1A2E', fontFamily:font, fontWeight:700, fontSize:13,
                  padding:'6px 12px', cursor:'pointer', flexShrink:0,
                }}>
                  {copied ? '✓ تم' : 'نسخ'}
                </button>
              </div>
            </div>

            <a
              href={`https://wa.me/?text=${encodeURIComponent('شاركنا رأيك في تطبيق وش ناكل؟ 🍔\n' + shareUrl)}`}
              target="_blank" rel="noopener noreferrer"
              style={{
                display:'flex', alignItems:'center', justifyContent:'center', gap:10,
                padding:'15px', borderRadius:14,
                background:'#25D366', color:'#fff',
                fontFamily:font, fontWeight:700, fontSize:16,
                textDecoration:'none',
              }}
            >
              <span style={{ fontSize:20 }}>📲</span>
              شارك على واتساب
            </a>
          </div>
        )}

      </div>
    </div>
  )
}
