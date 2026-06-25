'use client';
import { useState } from 'react';

const C = {
  bg: '#FFFBF5',
  ink: '#1C1235',
  sub: '#6B6480',
  accent: '#FF6B35',
  accentLight: '#FFF0EB',
  border: 'rgba(28,18,53,0.08)',
  card: '#FFFFFF',
};

const QUESTIONS = [
  {
    id: 'frequency',
    emoji: '😩',
    q: 'كم مرة في الأسبوع تفكر «وش ناكل اليوم؟» وتضيع وقت؟',
    sub: 'كن صريحاً، ما راح نحكم عليك 😄',
    type: 'single',
    opts: [
      { v: 'daily',     l: 'يومياً تقريباً',        e: '💀' },
      { v: 'often',     l: '٣-٤ مرات بالأسبوع',    e: '😅' },
      { v: 'sometimes', l: 'مرة أو مرتين',          e: '🤷' },
      { v: 'never',     l: 'ما عندي هالمشكلة',      e: '🦸' },
    ],
  },
  {
    id: 'currentBehavior',
    emoji: '📱',
    q: 'وش تسوي عادةً لما ما تعرف وين تاكل؟',
    sub: 'اختر كل اللي ينطبق عليك',
    type: 'multi',
    opts: [
      { v: 'delivery', l: 'أفتح ديليفري وأتصفح لين أتعب', e: '📦' },
      { v: 'friends',  l: 'أسأل أصحابي في الواتساب',      e: '💬' },
      { v: 'same',     l: 'أروح لنفس المكان دايماً',       e: '🔁' },
      { v: 'google',   l: 'أسأل قوقل أو TikTok',          e: '🔍' },
    ],
  },
  {
    id: 'excitement',
    emoji: '✨',
    q: 'تطبيق يسألك ٥ أسئلة بالعامية ويرشح لك مطاعم تناسب مودك؟',
    sub: 'قيّم الفكرة من ١ إلى ٥',
    type: 'scale',
  },
  {
    id: 'willPay',
    emoji: '💸',
    q: 'كم تدفع شهرياً لو التطبيق وفّر عليك هالقرار يومياً؟',
    sub: 'صراحة تامة، وعدنا 🤝',
    type: 'single',
    opts: [
      { v: 'free', l: 'ما أدفع، لازم مجاني',         e: '🆓' },
      { v: 'low',  l: '٥-١٠ ريال',                  e: '💰' },
      { v: 'mid',  l: '١٥-٢٥ ريال',                 e: '💳' },
      { v: 'high', l: 'أكثر لو التجربة ممتازة',      e: '👑' },
    ],
  },
  {
    id: 'feature',
    emoji: '🚀',
    q: 'أي ميزة تخلي التطبيق لا يُقاوَم؟',
    sub: 'اختر أهم شيء بالنسبة لك',
    type: 'single',
    opts: [
      { v: 'prices',   l: 'مقارنة أسعار المطاعم',        e: '📊' },
      { v: 'social',   l: 'رأي الأصحاب داخل التطبيق',   e: '👥' },
      { v: 'cashback', l: 'كاشباك أو نقاط على كل طلب',  e: '🎁' },
      { v: 'weekly',   l: 'قائمة أكل أسبوعية جاهزة',    e: '📅' },
    ],
  },
];

function Pill({ active, emoji, label, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '13px 16px', borderRadius: 14, width: '100%',
        border: `2px solid ${active ? C.accent : C.border}`,
        background: active ? C.accentLight : C.card,
        color: active ? C.accent : C.ink,
        fontFamily: 'Cairo, sans-serif', fontSize: 15,
        fontWeight: active ? 700 : 400,
        cursor: 'pointer', transition: 'all 0.15s', textAlign: 'right',
        direction: 'rtl',
      }}
    >
      <span style={{ fontSize: 22 }}>{emoji}</span>
      <span style={{ flex: 1 }}>{label}</span>
      {active && <span style={{ fontSize: 16, marginLeft: 4 }}>✓</span>}
    </button>
  );
}

function ScaleInput({ value, onChange }) {
  return (
    <div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 12 }}>
        {[1, 2, 3, 4, 5].map(n => (
          <button
            key={n}
            onClick={() => onChange(n)}
            style={{
              width: 56, height: 56, borderRadius: '50%',
              border: `2px solid ${value === n ? C.accent : C.border}`,
              background: value === n ? C.accentLight : C.card,
              color: value === n ? C.accent : C.sub,
              fontFamily: 'Cairo, sans-serif',
              fontSize: value === n ? 22 : 18, fontWeight: 700,
              cursor: 'pointer', transition: 'all 0.18s',
              transform: value === n ? 'scale(1.15)' : 'scale(1)',
            }}
          >
            {n}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 4px' }}>
        <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: C.sub }}>ما أحتاجه</span>
        <span style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: C.accent }}>فكرة ممتازة ⭐</span>
      </div>
    </div>
  );
}

export default function Survey() {
  const [phase, setPhase]     = useState('intro');  // intro | quiz | done
  const [qIdx, setQIdx]       = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]     = useState('');

  const q = QUESTIONS[qIdx];

  const setAnswer = (val) => {
    if (q.type === 'multi') {
      const prev = answers[q.id] || [];
      const next = prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val];
      setAnswers(a => ({ ...a, [q.id]: next }));
    } else {
      setAnswers(a => ({ ...a, [q.id]: val }));
    }
  };

  const canProceed = q?.type === 'multi'
    ? (answers[q?.id] || []).length > 0
    : !!answers[q?.id];

  const handleNext = async () => {
    if (qIdx < QUESTIONS.length - 1) {
      setQIdx(i => i + 1);
    } else {
      // Submit
      setSubmitting(true);
      setError('');
      try {
        const res = await fetch('/api/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ answers }),
        });
        const data = await res.json();
        if (!data.success) throw new Error(data.error || 'خطأ في الإرسال');
        setPhase('done');
      } catch (e) {
        setError('حدث خطأ، حاول مرة ثانية');
      } finally {
        setSubmitting(false);
      }
    }
  };

  // Auto-advance single-select (except last question)
  const handleSingleSelect = (val) => {
    const newAnswers = { ...answers, [q.id]: val };
    setAnswers(newAnswers);
    if (q.type === 'single' && qIdx < QUESTIONS.length - 1) {
      setTimeout(() => setQIdx(i => i + 1), 250);
    }
  };

  const shareText = encodeURIComponent('شاركنا رأيك في تطبيق وش ناكل؟ 🍔\nما يأخذ أكثر من دقيقتين 👇\n');

  /* ── INTRO ── */
  if (phase === 'intro') return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '32px 20px', background: C.bg,
    }}>
      <div style={{ width: '100%', maxWidth: 420, animation: 'fadeSlideUp 0.5s ease' }}
           className="animate-in">

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: C.accentLight, borderRadius: 99,
            padding: '7px 18px', marginBottom: 20,
          }}>
            <span style={{ fontSize: 20 }}>🍽️</span>
            <span style={{ color: C.accent, fontWeight: 900, fontSize: 16, fontFamily: 'Cairo, sans-serif' }}>
              وش ناكل؟
            </span>
          </div>

          <h1 style={{
            fontFamily: 'Cairo, sans-serif',
            fontSize: 'clamp(26px, 6vw, 34px)', fontWeight: 900,
            color: C.ink, lineHeight: 1.3, marginBottom: 14,
          }}>
            ساعدنا نبني التطبيق
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #FF6B35, #FF3D00)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>
              اللي تحتاجه فعلاً
            </span>
          </h1>
          <p style={{
            fontFamily: 'Cairo, sans-serif', fontSize: 15,
            color: C.sub, lineHeight: 1.8,
          }}>
            ٥ أسئلة بس، ما تأخذ أكثر من دقيقتين.
            <br />رأيك يشكّل التطبيق اللي يحل أزمة الأكل يومياً 🙌
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginBottom: 32 }}>
          {[
            { icon: '⚡', label: 'دقيقتين' },
            { icon: '🔒', label: 'مجهول' },
            { icon: '🎯', label: '٥ أسئلة' },
          ].map(b => (
            <div key={b.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 26, marginBottom: 4 }}>{b.icon}</div>
              <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: C.sub }}>{b.label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={() => setPhase('quiz')}
          style={{
            width: '100%', padding: '17px', borderRadius: 16, border: 'none',
            background: 'linear-gradient(135deg, #FF6B35, #FF3D00)',
            color: '#fff', fontFamily: 'Cairo, sans-serif',
            fontWeight: 800, fontSize: 18, cursor: 'pointer',
            boxShadow: '0 12px 32px rgba(255,107,53,0.35)',
          }}
        >
          يالله نبدأ 🚀
        </button>
      </div>
    </div>
  );

  /* ── DONE ── */
  if (phase === 'done') return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '32px 20px', background: C.bg,
    }}>
      <div style={{ width: '100%', maxWidth: 420, textAlign: 'center' }} className="animate-in">
        <div style={{ fontSize: 64, marginBottom: 16 }}>🎉</div>
        <h1 style={{
          fontFamily: 'Cairo, sans-serif', fontSize: 28,
          fontWeight: 900, color: C.ink, marginBottom: 10,
        }}>
          شكراً لك!
        </h1>
        <p style={{
          fontFamily: 'Cairo, sans-serif', fontSize: 15,
          color: C.sub, lineHeight: 1.8, marginBottom: 32,
        }}>
          إجاباتك وصلت وصارت جزء من القرار.
          <br />شارك الاستبانة مع أصحابك وكبّر العيّنة 💪
        </p>

        <a
          href={`https://wa.me/?text=${shareText}${typeof window !== 'undefined' ? window.location.origin : ''}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            padding: '16px', borderRadius: 14, marginBottom: 12,
            background: '#25D366', color: '#fff',
            fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 16,
            textDecoration: 'none',
          }}
        >
          <span style={{ fontSize: 22 }}>📲</span>
          شارك على واتساب
        </a>

        <button
          onClick={() => { setPhase('intro'); setQIdx(0); setAnswers({}); }}
          style={{
            width: '100%', padding: '14px', borderRadius: 14,
            border: `2px solid ${C.border}`, background: 'transparent',
            color: C.sub, fontFamily: 'Cairo, sans-serif',
            fontWeight: 600, fontSize: 14, cursor: 'pointer',
          }}
        >
          ← ابدأ من جديد
        </button>
      </div>
    </div>
  );

  /* ── QUIZ ── */
  return (
    <div style={{
      minHeight: '100vh', background: C.bg,
      display: 'flex', flexDirection: 'column',
      padding: '28px 20px 32px',
    }}>
      <div style={{ width: '100%', maxWidth: 420, margin: '0 auto', flex: 1, display: 'flex', flexDirection: 'column' }}>

        {/* Top bar */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', marginBottom: 24,
        }}>
          <button
            onClick={() => qIdx === 0 ? setPhase('intro') : setQIdx(i => i - 1)}
            style={{
              background: 'none', border: `1.5px solid ${C.border}`,
              borderRadius: 10, padding: '7px 14px',
              fontFamily: 'Cairo, sans-serif', fontSize: 13,
              color: C.sub, cursor: 'pointer',
            }}
          >
            ← رجوع
          </button>
          <span style={{
            fontFamily: 'Cairo, sans-serif', fontSize: 13,
            color: C.sub, fontWeight: 600,
          }}>
            {qIdx + 1} / {QUESTIONS.length}
          </span>
        </div>

        {/* Progress */}
        <div style={{
          height: 6, background: C.border, borderRadius: 99,
          marginBottom: 32, overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${((qIdx + 1) / QUESTIONS.length) * 100}%`,
            background: 'linear-gradient(90deg, #FF6B35, #FF3D00)',
            borderRadius: 99, transition: 'width 0.4s ease',
          }} />
        </div>

        {/* Question */}
        <div key={q.id} className="animate-in" style={{ flex: 1 }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ fontSize: 48, marginBottom: 12, animation: 'bob 3s ease infinite' }}>
              {q.emoji}
            </div>
            <h2 style={{
              fontFamily: 'Cairo, sans-serif',
              fontSize: 'clamp(18px, 4.5vw, 22px)',
              fontWeight: 800, color: C.ink, lineHeight: 1.5, marginBottom: 6,
            }}>
              {q.q}
            </h2>
            <p style={{ fontFamily: 'Cairo, sans-serif', fontSize: 14, color: C.sub }}>
              {q.sub}
            </p>
          </div>

          {q.type === 'scale' ? (
            <ScaleInput
              value={answers[q.id]}
              onChange={val => setAnswers(a => ({ ...a, [q.id]: val }))}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {q.opts.map(opt => (
                <Pill
                  key={opt.v}
                  emoji={opt.e}
                  label={opt.l}
                  active={
                    q.type === 'multi'
                      ? (answers[q.id] || []).includes(opt.v)
                      : answers[q.id] === opt.v
                  }
                  onClick={() =>
                    q.type === 'multi' ? setAnswer(opt.v) : handleSingleSelect(opt.v)
                  }
                />
              ))}
            </div>
          )}

          {/* Next/Submit button — shown for multi and scale */}
          {(q.type === 'multi' || q.type === 'scale') && (
            <button
              onClick={handleNext}
              disabled={!canProceed || submitting}
              style={{
                marginTop: 24, width: '100%', padding: '16px',
                borderRadius: 14, border: 'none',
                background: canProceed && !submitting
                  ? 'linear-gradient(135deg, #FF6B35, #FF3D00)'
                  : C.border,
                color: canProceed && !submitting ? '#fff' : C.sub,
                fontFamily: 'Cairo, sans-serif', fontWeight: 800,
                fontSize: 16, cursor: canProceed ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              {submitting ? (
                <>
                  <span style={{
                    width: 18, height: 18, border: '2.5px solid rgba(255,255,255,0.3)',
                    borderTopColor: '#fff', borderRadius: '50%',
                    animation: 'spin 0.7s linear infinite', display: 'inline-block',
                  }} />
                  جاري الإرسال...
                </>
              ) : qIdx === QUESTIONS.length - 1 ? '🚀 أرسل إجابتي' : 'التالي ←'}
            </button>
          )}

          {error && (
            <p style={{
              marginTop: 12, textAlign: 'center',
              fontFamily: 'Cairo, sans-serif', fontSize: 14, color: '#EF4444',
            }}>
              ⚠️ {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
