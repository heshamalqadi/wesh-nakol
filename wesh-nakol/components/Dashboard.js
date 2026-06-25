'use client';
import { useState, useEffect } from 'react';

const C = {
  bg: '#FFFBF5',
  ink: '#1C1235',
  sub: '#6B6480',
  accent: '#FF6B35',
  accentLight: '#FFF0EB',
  border: 'rgba(28,18,53,0.08)',
  card: '#FFFFFF',
  purple: '#6C63FF',
  green: '#10B981',
};

const LABELS = {
  frequency: { daily: 'يومياً', often: '٣-٤ مرات', sometimes: 'مرة أو مرتين', never: 'ما عندهم مشكلة' },
  behavior:  { delivery: 'ديليفري', friends: 'أصحابهم', same: 'نفس المكان', google: 'قوقل/تيك توك' },
  willPay:   { free: 'مجاني', low: '٥-١٠ ريال', mid: '١٥-٢٥ ريال', high: 'أكثر' },
  feature:   { prices: 'مقارنة أسعار', social: 'رأي الأصحاب', cashback: 'كاشباك', weekly: 'قائمة أسبوعية' },
};

function Bar({ label, count, total, color = C.accent }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontFamily: 'Cairo, sans-serif', direction: 'rtl',
      }}>
        <span style={{ fontSize: 14, color: C.ink, fontWeight: 600 }}>{label}</span>
        <span style={{ fontSize: 14, color: C.sub }}>{count} ({pct}٪)</span>
      </div>
      <div style={{ height: 10, background: C.border, borderRadius: 99, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`,
          background: color, borderRadius: 99,
          transition: 'width 0.8s cubic-bezier(.4,0,.2,1)',
        }} />
      </div>
    </div>
  );
}

function Card({ title, emoji, children }) {
  return (
    <div style={{
      background: C.card, borderRadius: 20,
      border: `1px solid ${C.border}`,
      padding: '20px 20px 24px',
      boxShadow: '0 4px 20px rgba(28,18,53,0.06)',
      marginBottom: 16,
    }}>
      <h3 style={{
        fontFamily: 'Cairo, sans-serif', fontWeight: 800,
        fontSize: 17, color: C.ink, direction: 'rtl',
        marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8,
      }}>
        <span>{emoji}</span> {title}
      </h3>
      {children}
    </div>
  );
}

export default function Dashboard() {
  const [key, setKey]       = useState('');
  const [authed, setAuthed] = useState(false);
  const [data, setData]     = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]   = useState('');

  const fetch_ = async (k) => {
    setLoading(true);
    setError('');
    try {
      const res  = await fetch(`/api/results?key=${k}`);
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setData(json);
      setAuthed(true);
    } catch (e) {
      setError(e.message === 'غير مصرح' ? 'كلمة المرور غير صحيحة' : 'خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  if (!authed) return (
    <div style={{
      minHeight: '100vh', background: C.bg,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }}>
      <div style={{ width: '100%', maxWidth: 360, textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔐</div>
        <h1 style={{
          fontFamily: 'Cairo, sans-serif', fontSize: 22,
          fontWeight: 900, color: C.ink, marginBottom: 8,
        }}>
          لوحة النتائج
        </h1>
        <p style={{
          fontFamily: 'Cairo, sans-serif', fontSize: 14,
          color: C.sub, marginBottom: 24,
        }}>
          أدخل كلمة مرور اللوحة
        </p>
        <input
          type="password"
          value={key}
          onChange={e => setKey(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && fetch_(key)}
          placeholder="كلمة المرور"
          style={{
            width: '100%', padding: '14px 16px', borderRadius: 12, marginBottom: 12,
            border: `2px solid ${C.border}`, background: C.card,
            fontFamily: 'Cairo, sans-serif', fontSize: 16, color: C.ink,
            direction: 'rtl', outline: 'none',
          }}
        />
        <button
          onClick={() => fetch_(key)}
          disabled={loading || !key}
          style={{
            width: '100%', padding: '14px', borderRadius: 12, border: 'none',
            background: key ? 'linear-gradient(135deg, #FF6B35, #FF3D00)' : C.border,
            color: key ? '#fff' : C.sub,
            fontFamily: 'Cairo, sans-serif', fontWeight: 800, fontSize: 16,
            cursor: key ? 'pointer' : 'not-allowed',
          }}
        >
          {loading ? 'جاري التحميل...' : 'دخول →'}
        </button>
        {error && (
          <p style={{ marginTop: 12, fontFamily: 'Cairo, sans-serif', fontSize: 14, color: '#EF4444' }}>
            ⚠️ {error}
          </p>
        )}
      </div>
    </div>
  );

  if (!data) return null;

  const excItems = Object.entries(data.excitement || {})
    .sort(([a], [b]) => parseInt(a) - parseInt(b));

  return (
    <div style={{ minHeight: '100vh', background: C.bg, padding: '28px 16px' }}>
      <div style={{ maxWidth: 520, margin: '0 auto' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: C.accentLight, borderRadius: 99,
            padding: '6px 16px', marginBottom: 14,
          }}>
            <span style={{ color: C.accent, fontFamily: 'Cairo, sans-serif', fontWeight: 900, fontSize: 15 }}>
              🍽️ وش ناكل؟ — نتائج الاستبانة
            </span>
          </div>

          {/* KPIs */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            {[
              { label: 'مشارك', value: data.total, color: C.accent },
              { label: 'متوسط الحماس', value: `${data.avgExcitement}/5`, color: C.purple },
              {
                label: 'يدفعون',
                value: `${Math.round(((data.willPay?.low || 0) + (data.willPay?.mid || 0) + (data.willPay?.high || 0)) / Math.max(data.total, 1) * 100)}٪`,
                color: C.green,
              },
            ].map(k => (
              <div key={k.label} style={{
                flex: 1, background: C.card, borderRadius: 16,
                border: `1px solid ${C.border}`,
                padding: '16px 8px', textAlign: 'center',
              }}>
                <div style={{
                  fontFamily: 'Cairo, sans-serif', fontSize: 26,
                  fontWeight: 900, color: k.color,
                }}>
                  {k.value}
                </div>
                <div style={{ fontFamily: 'Cairo, sans-serif', fontSize: 12, color: C.sub }}>
                  {k.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Frequency */}
        <Card title="تكرار المشكلة" emoji="😩">
          {Object.entries(data.frequency || {}).map(([k, v]) => (
            <Bar key={k} label={LABELS.frequency[k] || k} count={v} total={data.total} color={C.accent} />
          ))}
        </Card>

        {/* Current behavior */}
        <Card title="ماذا يفعلون الآن؟" emoji="📱">
          {Object.entries(data.behavior || {}).map(([k, v]) => (
            <Bar key={k} label={LABELS.behavior[k] || k} count={v} total={data.total} color={C.purple} />
          ))}
        </Card>

        {/* Excitement scale */}
        <Card title="مستوى الحماس للفكرة" emoji="✨">
          {excItems.map(([score, count]) => (
            <Bar
              key={score}
              label={`${score} نجوم — ${['', 'ما أحتاجه', 'أقل اهتمام', 'محايد', 'مهتم', 'فكرة ممتازة'][parseInt(score)]}`}
              count={count}
              total={data.total}
              color={parseInt(score) >= 4 ? C.green : parseInt(score) >= 3 ? C.accent : C.sub}
            />
          ))}
          <div style={{
            marginTop: 16, padding: '12px 16px', borderRadius: 12,
            background: C.accentLight, direction: 'rtl',
            fontFamily: 'Cairo, sans-serif', fontSize: 14,
            color: C.accent, fontWeight: 700, textAlign: 'center',
          }}>
            ⭐ متوسط التقييم: {data.avgExcitement} / 5
          </div>
        </Card>

        {/* Willingness to pay */}
        <Card title="الاستعداد للدفع" emoji="💸">
          {Object.entries(data.willPay || {}).map(([k, v]) => (
            <Bar key={k} label={LABELS.willPay[k] || k} count={v} total={data.total} color={C.green} />
          ))}
        </Card>

        {/* Feature priority */}
        <Card title="الميزة الأهم" emoji="🚀">
          {Object.entries(data.feature || {})
            .sort(([, a], [, b]) => b - a)
            .map(([k, v]) => (
              <Bar key={k} label={LABELS.feature[k] || k} count={v} total={data.total} color={C.purple} />
            ))}
        </Card>

        <button
          onClick={() => fetch_(key)}
          style={{
            width: '100%', padding: '14px', borderRadius: 14,
            border: `2px solid ${C.border}`, background: 'transparent',
            fontFamily: 'Cairo, sans-serif', fontWeight: 700,
            fontSize: 15, color: C.sub, cursor: 'pointer', marginBottom: 32,
          }}
        >
          🔄 تحديث النتائج
        </button>
      </div>
    </div>
  );
}
