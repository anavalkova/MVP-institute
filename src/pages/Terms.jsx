import React from 'react';
import { FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '780px', margin: '0 auto', padding: '0 24px' }}>

        {/* Back link */}
        <Link to="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          color: 'rgba(255,255,255,0.4)', textDecoration: 'none',
          fontSize: '13.5px', fontWeight: 500, marginBottom: '40px',
          transition: 'color 0.2s',
        }}
          onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
        >
          <ArrowLeft size={14} strokeWidth={2.5} /> Back to Home
        </Link>

        {/* Header */}
        <div style={{ marginBottom: '48px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            background: 'rgba(138,43,226,0.15)',
            border: '1px solid rgba(138,43,226,0.3)',
            borderRadius: '100px', padding: '6px 16px',
            fontSize: '11.5px', fontWeight: 700,
            color: '#C084FC', letterSpacing: '1px',
            textTransform: 'uppercase', marginBottom: '20px',
          }}>
            <FileText size={12} strokeWidth={2.5} />
            Legal
          </div>
          <h1 style={{
            fontSize: 'clamp(30px, 4vw, 52px)',
            fontWeight: 900, lineHeight: 1.1,
            letterSpacing: '-1.5px',
            color: 'rgba(255,255,255,0.95)',
            marginBottom: '12px',
          }}>
            Terms & Conditions
          </h1>
          <p style={{
            fontSize: '14px', color: 'rgba(255,255,255,0.35)',
            fontStyle: 'italic',
          }}>
            Last updated: Coming soon — full terms are being prepared.
          </p>
        </div>

        {/* Placeholder content */}
        <div style={{
          borderRadius: '20px',
          border: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(255,255,255,0.02)',
          padding: '48px',
        }}>
          <div style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            textAlign: 'center', gap: '16px', padding: '40px 0',
          }}>
            <div style={{
              width: '64px', height: '64px', borderRadius: '16px',
              background: 'rgba(138,43,226,0.12)',
              border: '1px solid rgba(138,43,226,0.25)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <FileText size={28} color="#A855F7" strokeWidth={1.5} />
            </div>
            <h2 style={{
              fontSize: '20px', fontWeight: 700, letterSpacing: '-0.3px',
              color: 'rgba(255,255,255,0.8)',
            }}>
              Our Terms & Conditions are being drafted
            </h2>
            <p style={{
              fontSize: '15px', color: 'rgba(255,255,255,0.4)',
              lineHeight: 1.75, maxWidth: '460px',
            }}>
              We're preparing a comprehensive and transparent set of terms for all users of the MVP Institute platform. Check back soon.
            </p>
            <p style={{
              fontSize: '13.5px', color: 'rgba(255,255,255,0.28)',
              lineHeight: 1.7, maxWidth: '440px',
            }}>
              In the meantime, if you have any questions about your use of our platform or services, please reach out at{' '}
              <a href="mailto:hello@mvpinstitute.com" style={{ color: '#A855F7', textDecoration: 'none' }}>
                hello@mvpinstitute.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
