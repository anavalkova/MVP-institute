import React, { useState, useEffect, useCallback } from 'react';
import { ArrowLeft, Play, FileText, BookOpen, LayoutGrid, Map, Clock, Lock, Star, Check, ChevronRight, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { STATIC_MATERIALS } from '../data/materials.js';

// ── Shared constants ────────────────────────────────────────────────────────

export const TYPE_CONFIG = {
  video:    { icon: Play,       label: 'Video',    color: '#A855F7', bg: 'rgba(168,85,247,0.12)'  },
  pdf:      { icon: FileText,   label: 'PDF Guide', color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' },
  article:  { icon: BookOpen,   label: 'Article',  color: '#C084FC', bg: 'rgba(192,132,252,0.12)' },
  template: { icon: LayoutGrid, label: 'Template', color: '#A78BFA', bg: 'rgba(167,139,250,0.12)' },
  guide:    { icon: Map,        label: 'Guide',    color: '#D8B4FE', bg: 'rgba(216,180,254,0.12)' },
};

const CONTENT_TYPES = ['all', 'video', 'pdf', 'article', 'template', 'guide'];

// ── Content card ─────────────────────────────────────────────────────────────

function ContentCard({ item, accentColor }) {
  const [hovered, setHovered] = useState(false);
  const tc = TYPE_CONFIG[item.type] ?? TYPE_CONFIG.article;
  const TypeIcon = tc.icon;
  const isPremium = item.access === 'premium';

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderRadius: '16px',
        border: `1px solid ${hovered ? `${accentColor}44` : 'rgba(255,255,255,0.07)'}`,
        background: hovered ? 'rgba(255,255,255,0.055)' : 'rgba(255,255,255,0.03)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.28s ease',
        boxShadow: hovered ? `0 8px 40px rgba(138,43,226,0.14)` : '0 2px 16px rgba(0,0,0,0.25)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
      }}
    >
      {/* Thumbnail */}
      <div style={{ position: 'relative', height: '160px', background: item.thumbnail_gradient }}>
        {item.type === 'video' && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '50%',
              background: 'rgba(255,255,255,0.14)',
              backdropFilter: 'blur(8px)',
              border: '1.5px solid rgba(255,255,255,0.22)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
              transition: 'transform 0.25s',
            }}>
              <Play size={17} color="white" fill="white" />
            </div>
          </div>
        )}

        {/* Type badge */}
        <div style={{
          position: 'absolute', bottom: '12px', left: '12px',
          display: 'flex', alignItems: 'center', gap: '5px',
          background: tc.bg,
          backdropFilter: 'blur(8px)',
          border: `1px solid ${tc.color}44`,
          borderRadius: '100px',
          padding: '3px 10px',
          fontSize: '11px', fontWeight: 700, color: tc.color,
          letterSpacing: '0.4px',
        }}>
          <TypeIcon size={10} strokeWidth={2.5} />
          {tc.label}
        </div>

        {/* Access badge */}
        <div style={{
          position: 'absolute', top: '12px', right: '12px',
          display: 'flex', alignItems: 'center', gap: '4px',
          background: isPremium ? 'rgba(138,43,226,0.72)' : 'rgba(34,197,94,0.72)',
          backdropFilter: 'blur(8px)',
          borderRadius: '100px', padding: '3px 10px',
          fontSize: '10.5px', fontWeight: 700, color: 'white',
        }}>
          {isPremium ? <><Lock size={9} />Premium</> : <><Star size={9} fill="white" />Free</>}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '18px 20px 20px' }}>
        <h4 style={{
          fontSize: '14.5px', fontWeight: 700,
          lineHeight: 1.45, letterSpacing: '-0.2px',
          color: 'rgba(255,255,255,0.9)',
          marginBottom: '8px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {item.title}
        </h4>
        <p style={{
          fontSize: '12.5px', color: 'rgba(255,255,255,0.5)',
          lineHeight: 1.6, marginBottom: '14px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {item.description}
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', fontWeight: 500 }}>
            {item.author}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>
            <Clock size={11} />{item.duration}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Subscribe form ────────────────────────────────────────────────────────────

function SubscribeForm({ branchId, accentColor, gradientFrom, gradientTo }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // null | 'loading' | 'success' | 'error'
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, branch: branchId }),
      });
      const data = await res.json();
      setMsg(data.message ?? data.error ?? '');
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setMsg('Network error — please try again.');
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        background: 'rgba(34,197,94,0.1)',
        border: '1px solid rgba(34,197,94,0.25)',
        borderRadius: '12px', padding: '16px 24px',
        color: 'rgba(134,239,172,0.9)', fontSize: '14.5px', fontWeight: 600,
      }}>
        <Check size={18} /> {msg}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
      <input
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={e => setEmail(e.target.value)}
        style={{
          flex: '1 1 220px',
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.12)',
          outline: 'none',
          color: 'rgba(255,255,255,0.85)',
          fontSize: '14px', padding: '12px 16px',
          borderRadius: '10px', fontFamily: 'inherit',
          transition: 'border-color 0.2s',
        }}
        onFocus={e => (e.target.style.borderColor = `${accentColor}66`)}
        onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.12)')}
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        style={{
          display: 'flex', alignItems: 'center', gap: '7px',
          background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
          border: 'none', color: 'white',
          padding: '12px 24px', borderRadius: '10px',
          fontSize: '14px', fontWeight: 700, cursor: 'pointer',
          letterSpacing: '0.2px', transition: 'all 0.25s',
          opacity: status === 'loading' ? 0.7 : 1,
          whiteSpace: 'nowrap',
        }}
        onMouseEnter={e => (e.currentTarget.style.boxShadow = `0 0 24px ${accentColor}55`)}
        onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
      >
        {status === 'loading' ? 'Joining…' : <><Zap size={14} /> Stay in the loop</>}
      </button>
      {status === 'error' && (
        <p style={{ width: '100%', fontSize: '12.5px', color: '#F87171', marginTop: '4px' }}>{msg}</p>
      )}
    </form>
  );
}

// ── Main BranchPage component ─────────────────────────────────────────────────

export default function BranchPage({ config }) {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);
  const [activeType, setActiveType] = useState('all');

  useEffect(() => {
    window.scrollTo({ top: 0 });
    fetch(`/api/materials?branch=${config.id}`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setMaterials)
      .catch(() => setMaterials(STATIC_MATERIALS.filter(m => m.branch === config.id)));
  }, [config.id]);

  const filtered = activeType === 'all' ? materials : materials.filter(m => m.type === activeType);
  const { accentColor, gradientFrom, gradientTo, glowColor } = config;

  return (
    <div style={{ paddingTop: '64px' }}>

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '72px 28px 80px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        {/* Background grid */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `
            linear-gradient(${accentColor}0d 1px, transparent 1px),
            linear-gradient(90deg, ${accentColor}0d 1px, transparent 1px)
          `,
          backgroundSize: '52px 52px',
        }} />
        {/* Glow */}
        <div style={{
          position: 'absolute', top: '-20%', left: '50%',
          transform: 'translateX(-50%)',
          width: '700px', height: '500px', borderRadius: '50%',
          background: `radial-gradient(ellipse, ${glowColor} 0%, transparent 70%)`,
          zIndex: 0, pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
          {/* Back button */}
          <button
            onClick={() => navigate(-1)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.6)',
              padding: '7px 14px', borderRadius: '8px',
              fontSize: '13px', fontWeight: 500,
              cursor: 'pointer', marginBottom: '40px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
          >
            <ArrowLeft size={14} strokeWidth={2.5} /> Back
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '40px', alignItems: 'center' }}>
            <div>
              {/* Pill */}
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                background: `${accentColor}1a`,
                border: `1px solid ${accentColor}44`,
                borderRadius: '100px', padding: '5px 14px',
                fontSize: '11.5px', fontWeight: 700,
                color: accentColor,
                letterSpacing: '0.8px', textTransform: 'uppercase',
                marginBottom: '20px',
              }}>
                <config.icon size={12} strokeWidth={2.5} />
                MVP · {config.fullName}
              </div>

              <h1 style={{
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 900, letterSpacing: '-2px', lineHeight: 1.05,
                color: 'rgba(255,255,255,0.95)', marginBottom: '18px',
              }}>
                {config.headline}
              </h1>
              <p style={{
                fontSize: '17px', color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.75, maxWidth: '580px', marginBottom: '36px',
              }}>
                {config.description}
              </p>

              {/* CTA row */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href="#content"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
                    color: 'white', padding: '13px 28px',
                    borderRadius: '10px', fontSize: '14.5px', fontWeight: 700,
                    textDecoration: 'none', transition: 'all 0.25s',
                    boxShadow: `0 4px 28px ${glowColor}`,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 4px 40px ${accentColor}55`; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = `0 4px 28px ${glowColor}`; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  Start Learning <ChevronRight size={15} strokeWidth={2.5} />
                </a>
                <a
                  href="#subscribe"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'rgba(255,255,255,0.8)', padding: '13px 28px',
                    borderRadius: '10px', fontSize: '14.5px', fontWeight: 600,
                    textDecoration: 'none', transition: 'all 0.25s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  Get notified
                </a>
              </div>
            </div>

            {/* Large icon */}
            <div style={{
              width: '120px', height: '120px', borderRadius: '28px',
              background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 48px ${glowColor}`,
              flexShrink: 0,
            }}>
              <config.icon size={52} color="white" strokeWidth={1.4} />
            </div>
          </div>
        </div>
      </div>

      {/* ── What you'll learn ─────────────────────────────────────────────── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 28px 0' }}>
        <h2 style={{
          fontSize: 'clamp(24px, 3vw, 36px)',
          fontWeight: 900, letterSpacing: '-1px',
          color: 'rgba(255,255,255,0.95)', marginBottom: '12px',
        }}>
          What you'll <span style={{
            background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>learn</span>
        </h2>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.48)', marginBottom: '40px', lineHeight: 1.7 }}>
          {config.learningIntro}
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
          marginBottom: '80px',
        }}>
          {config.learningAreas.map((area, i) => {
            const AreaIcon = area.icon;
            return (
              <div key={i} style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(255,255,255,0.035)',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'border-color 0.25s, background 0.25s',
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${accentColor}33`; e.currentTarget.style.background = 'rgba(255,255,255,0.055)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.background = 'rgba(255,255,255,0.035)'; }}
              >
                <div style={{
                  width: '40px', height: '40px', borderRadius: '10px',
                  background: `${accentColor}1a`,
                  border: `1px solid ${accentColor}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: '14px',
                }}>
                  <AreaIcon size={19} color={accentColor} strokeWidth={1.8} />
                </div>
                <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'rgba(255,255,255,0.9)', marginBottom: '6px' }}>
                  {area.title}
                </h4>
                <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.52)', lineHeight: 1.65 }}>
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* ── Content library ─────────────────────────────────────────────── */}
        <div id="content">
          <h2 style={{
            fontSize: 'clamp(22px, 2.8vw, 34px)',
            fontWeight: 900, letterSpacing: '-0.8px',
            color: 'rgba(255,255,255,0.95)', marginBottom: '8px',
          }}>
            Content Library
          </h2>
          <p style={{ fontSize: '14.5px', color: 'rgba(255,255,255,0.45)', marginBottom: '28px' }}>
            Videos, guides, PDFs, and templates — filter by what you need.
          </p>

          {/* Type tabs */}
          <div style={{
            display: 'flex', gap: '4px', flexWrap: 'wrap',
            marginBottom: '32px',
            padding: '5px',
            background: 'rgba(255,255,255,0.04)',
            borderRadius: '10px',
            border: '1px solid rgba(255,255,255,0.07)',
            width: 'fit-content',
          }}>
            {CONTENT_TYPES.map(t => {
              const isActive = activeType === t;
              const tc = TYPE_CONFIG[t];
              return (
                <button
                  key={t}
                  onClick={() => setActiveType(t)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '5px',
                    padding: '7px 16px', borderRadius: '7px', border: 'none',
                    cursor: 'pointer', fontSize: '13px', fontWeight: isActive ? 700 : 500,
                    color: isActive ? 'white' : 'rgba(255,255,255,0.5)',
                    background: isActive ? `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})` : 'transparent',
                    boxShadow: isActive ? `0 2px 14px ${glowColor}` : 'none',
                    transition: 'all 0.2s', textTransform: 'capitalize',
                  }}
                  onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.8)'; }}
                  onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
                >
                  {tc && <tc.icon size={11} strokeWidth={2.5} />}
                  {t === 'all' ? 'All' : tc.label}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '18px',
            marginBottom: '100px',
          }}>
            {filtered.map(item => (
              <ContentCard key={item.id} item={item} accentColor={accentColor} />
            ))}
            {filtered.length === 0 && (
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', gridColumn: '1/-1', padding: '40px 0' }}>
                No {activeType} content yet — check back soon.
              </p>
            )}
          </div>
        </div>

        {/* ── Subscribe CTA ──────────────────────────────────────────────── */}
        <div
          id="subscribe"
          style={{
            borderRadius: '24px',
            background: `linear-gradient(135deg, ${gradientFrom}18, ${gradientTo}0d)`,
            border: `1px solid ${accentColor}2a`,
            padding: '56px 48px',
            marginBottom: '80px',
            textAlign: 'center',
          }}
        >
          <div style={{
            width: '52px', height: '52px', borderRadius: '14px',
            background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px', boxShadow: `0 4px 24px ${glowColor}`,
          }}>
            <config.icon size={24} color="white" strokeWidth={1.6} />
          </div>
          <h3 style={{
            fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 900,
            letterSpacing: '-0.8px', color: 'rgba(255,255,255,0.95)',
            marginBottom: '12px',
          }}>
            Stay ahead in <span style={{
              background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>{config.fullName}</span>
          </h3>
          <p style={{
            fontSize: '15px', color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.7, maxWidth: '440px', margin: '0 auto 32px',
          }}>
            {config.subscribeTagline}
          </p>
          <div style={{ maxWidth: '480px', margin: '0 auto' }}>
            <SubscribeForm
              branchId={config.id}
              accentColor={accentColor}
              gradientFrom={gradientFrom}
              gradientTo={gradientTo}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
