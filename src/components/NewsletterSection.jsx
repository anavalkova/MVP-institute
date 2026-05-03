import React, { useState } from 'react';
import { Mail, Check, Zap, ArrowRight } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail]   = useState('');
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [msg, setMsg]       = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const res  = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), branch: 'general' }),
      });
      const data = await res.json();
      setMsg(data.message ?? data.error ?? '');
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setMsg('Network error — please try again.');
      setStatus('error');
    }
  };

  return (
    <section
      id="newsletter"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(160deg, #0d0020 0%, #130030 45%, #0a001e 100%)',
        borderTop: '1px solid rgba(138,43,226,0.22)',
        borderBottom: '1px solid rgba(138,43,226,0.22)',
        padding: '100px 28px',
      }}
    >
      {/* Central purple glow */}
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(138,43,226,0.28) 0%, transparent 65%)',
        pointerEvents: 'none', zIndex: 0,
      }} />
      {/* Subtle corner accents */}
      <div style={{
        position: 'absolute', top: '-80px', right: '-80px',
        width: '320px', height: '320px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(192,132,252,0.1) 0%, transparent 65%)',
        pointerEvents: 'none', zIndex: 0,
      }} />
      <div style={{
        position: 'absolute', bottom: '-60px', left: '-60px',
        width: '260px', height: '260px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(138,43,226,0.1) 0%, transparent 65%)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{
        position: 'relative', zIndex: 1,
        maxWidth: '640px', margin: '0 auto',
        textAlign: 'center',
      }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '7px',
          background: 'rgba(138,43,226,0.18)',
          border: '1px solid rgba(138,43,226,0.38)',
          borderRadius: '100px', padding: '6px 16px',
          fontSize: '11.5px', fontWeight: 700,
          color: '#C084FC', letterSpacing: '1px',
          textTransform: 'uppercase', marginBottom: '28px',
        }}>
          <Mail size={12} strokeWidth={2.5} />
          Weekly Newsletter · Free Forever
        </div>

        {/* Headline */}
        <h2 style={{
          fontSize: 'clamp(36px, 5vw, 60px)',
          fontWeight: 900, lineHeight: 1.08,
          letterSpacing: '-2px', marginBottom: '20px',
          color: 'rgba(255,255,255,0.97)',
        }}>
          Stay Ahead of{' '}
          <span style={{
            background: 'linear-gradient(135deg, #A855F7 0%, #DA70D6 50%, #F472B6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            the Curve.
          </span>
        </h2>

        {/* Subheadline */}
        <p style={{
          fontSize: '17px', color: 'rgba(255,255,255,0.6)',
          lineHeight: 1.75, marginBottom: '44px',
          maxWidth: '500px', margin: '0 auto 44px',
        }}>
          Weekly insights on AI-powered products, career evolution, and mindful parenting — plus first access to new content as it drops.
        </p>

        {/* Form */}
        {status === 'success' ? (
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            background: 'rgba(34,197,94,0.1)',
            border: '1px solid rgba(34,197,94,0.3)',
            borderRadius: '14px', padding: '18px 28px',
            color: 'rgba(134,239,172,0.95)',
            fontSize: '16px', fontWeight: 600,
          }}>
            <div style={{
              width: '28px', height: '28px', borderRadius: '50%',
              background: 'rgba(34,197,94,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              <Check size={15} color="#4ade80" strokeWidth={2.5} />
            </div>
            {msg || "You're in! Welcome to the movement."}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex', gap: '10px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              borderRadius: '14px',
              padding: '7px 7px 7px 20px',
              maxWidth: '520px',
              margin: '0 auto',
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              style={{
                flex: 1, minWidth: 0,
                background: 'transparent', border: 'none', outline: 'none',
                color: 'rgba(255,255,255,0.9)',
                fontSize: '15.5px', fontFamily: 'inherit',
                padding: '10px 0',
              }}
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              style={{
                flexShrink: 0,
                display: 'flex', alignItems: 'center', gap: '7px',
                background: status === 'loading'
                  ? 'rgba(138,43,226,0.5)'
                  : 'linear-gradient(135deg, #8A2BE2, #6A1CC7)',
                border: 'none', color: 'white',
                padding: '13px 26px',
                borderRadius: '10px',
                fontSize: '14.5px', fontWeight: 700,
                cursor: status === 'loading' ? 'wait' : 'pointer',
                letterSpacing: '0.2px',
                transition: 'all 0.25s',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => { if (status !== 'loading') e.currentTarget.style.boxShadow = '0 0 28px rgba(138,43,226,0.55)'; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
            >
              {status === 'loading' ? 'Joining…' : <><Zap size={14} strokeWidth={2.5} /> Join Free <ArrowRight size={14} strokeWidth={2.5} /></>}
            </button>
          </form>
        )}

        {status === 'error' && (
          <p style={{ marginTop: '12px', fontSize: '13px', color: '#F87171' }}>{msg}</p>
        )}

        {/* Trust signals */}
        {status !== 'success' && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '24px', marginTop: '20px', flexWrap: 'wrap',
          }}>
            {['Free, always', 'Weekly digest', 'No spam, ever'].map(label => (
              <div key={label} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                fontSize: '12.5px', color: 'rgba(255,255,255,0.42)', fontWeight: 500,
              }}>
                <div style={{
                  width: '14px', height: '14px', borderRadius: '50%',
                  background: 'rgba(138,43,226,0.25)',
                  border: '1px solid rgba(138,43,226,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Check size={8} color="#A855F7" strokeWidth={3} />
                </div>
                {label}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
