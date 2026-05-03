import React, { useState } from 'react';
import { Video, Bell, Calendar, Users, Mic, Zap } from 'lucide-react';

const UPCOMING = [
  {
    title: 'Building Your First AI Agent: Live Workshop',
    host: 'Product Team',
    date: 'Coming Q3 2025',
    branch: 'Product',
    color: '#8A2BE2',
    attendees: '—',
  },
  {
    title: 'Career Reinvention AMA: The AI-Era PM',
    host: 'Professional Branch',
    date: 'Coming Q3 2025',
    branch: 'Professional',
    color: '#A855F7',
    attendees: '—',
  },
  {
    title: 'Family AI Summit: Navigating the Home Frontier',
    host: 'Parenting Branch',
    date: 'Coming Q4 2025',
    branch: 'Parenting',
    color: '#C084FC',
    attendees: '—',
  },
];

export default function LiveSessions() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleNotify = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-12 px-7 md:pt-[80px] md:pb-[120px]" style={{
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Section background accent */}
      <div style={{
        position: 'absolute',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px', height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(138,43,226,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div className="gap-4 md:gap-5 mb-8 md:mb-12" style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <Video size={18} color="#8A2BE2" />
              <p style={{
                fontSize: '12px', fontWeight: 700, letterSpacing: '2px',
                textTransform: 'uppercase', color: '#8A2BE2',
              }}>
                Live Sessions
              </p>
              <span style={{
                fontSize: '10px', fontWeight: 700, letterSpacing: '1px',
                textTransform: 'uppercase',
                background: 'rgba(138,43,226,0.15)',
                border: '1px solid rgba(138,43,226,0.3)',
                borderRadius: '100px',
                padding: '2px 10px',
                color: 'rgba(138,43,226,0.8)',
              }}>
                Coming Soon
              </span>
            </div>
            <h2 style={{
              fontSize: 'clamp(26px, 3.2vw, 42px)',
              fontWeight: 900, letterSpacing: '-1.2px', lineHeight: 1.15,
              color: 'rgba(255,255,255,0.95)',
            }}>
              Learn Live, Ask{' '}
              <span className="gradient-text">Anything</span>
            </h2>
            <p style={{
              marginTop: '12px', fontSize: '15px',
              color: 'rgba(255,255,255,0.42)', lineHeight: 1.7,
              maxWidth: '440px',
            }}>
              Interactive workshops, AMAs, and cohort sessions with practitioners building and leading in the AI age.
            </p>
          </div>

          {/* Notify me */}
          {!submitted ? (
            <form
              onSubmit={handleNotify}
              style={{
                display: 'flex', gap: '10px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.09)',
                borderRadius: '12px',
                padding: '8px',
                flexWrap: 'wrap',
              }}
            >
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: 'rgba(255,255,255,0.8)',
                  fontSize: '14px',
                  padding: '8px 12px',
                  minWidth: '200px',
                  fontFamily: 'inherit',
                }}
              />
              <button
                type="submit"
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  background: 'linear-gradient(135deg, #8A2BE2, #6A1CC7)',
                  border: 'none',
                  color: 'white', padding: '10px 20px',
                  borderRadius: '8px', fontSize: '13.5px',
                  fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.25s',
                  letterSpacing: '0.2px',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(138,43,226,0.4)')}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
              >
                <Bell size={13} /> Notify Me
              </button>
            </form>
          ) : (
            <div style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              background: 'rgba(34,197,94,0.1)',
              border: '1px solid rgba(34,197,94,0.25)',
              borderRadius: '12px',
              padding: '16px 24px',
              color: 'rgba(134,239,172,0.9)',
              fontSize: '14px', fontWeight: 600,
            }}>
              <Zap size={16} />
              You're on the list! We'll notify you.
            </div>
          )}
        </div>

        {/* Upcoming sessions — blurred/locked */}
        <div className="gap-3 md:gap-4" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        }}>
          {UPCOMING.map((session) => (
            <div
              key={session.title}
              style={{
                position: 'relative',
                borderRadius: '16px',
                border: '1px solid rgba(255,255,255,0.07)',
                background: 'rgba(255,255,255,0.03)',
                padding: '24px',
                overflow: 'hidden',
              }}
            >
              {/* Blur overlay */}
              <div style={{
                position: 'absolute', inset: 0,
                backdropFilter: 'blur(2px)',
                background: 'rgba(5,5,5,0.45)',
                zIndex: 2,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: '16px',
              }}>
                <div style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '10px',
                    background: 'rgba(138,43,226,0.2)',
                    border: '1px solid rgba(138,43,226,0.35)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Calendar size={18} color="#A855F7" />
                  </div>
                  <span style={{
                    fontSize: '11px', fontWeight: 700, letterSpacing: '1.5px',
                    textTransform: 'uppercase', color: 'rgba(138,43,226,0.8)',
                  }}>
                    {session.date}
                  </span>
                </div>
              </div>

              {/* Card content (blurred behind) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: session.color,
                  boxShadow: `0 0 8px ${session.color}`,
                }} />
                <span style={{ fontSize: '11.5px', fontWeight: 600, color: session.color, letterSpacing: '0.5px' }}>
                  {session.branch}
                </span>
              </div>

              <h4 style={{
                fontSize: '15px', fontWeight: 700, lineHeight: 1.4,
                color: 'rgba(255,255,255,0.7)', marginBottom: '12px',
              }}>
                {session.title}
              </h4>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Mic size={12} color="rgba(255,255,255,0.3)" />
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>{session.host}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Users size={12} color="rgba(255,255,255,0.3)" />
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>{session.attendees}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
