import React from 'react';
import { Handshake, ExternalLink, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PARTNERS = [
  {
    name: 'RaiseAmaze',
    url: 'https://raiseamaze.me',
    domain: 'raiseamaze.me',
    category: 'Parenting MVP',
    description:
      'A space for parents navigating technology and AI in child-rearing — bridging the gap between mindful parenting and the digital world. RaiseAmaze helps families find the golden mean between offline living and technology use, so children grow up to become builders of the future. A parent raises, AI amazes.',
    accentColor: '#C084FC',
  },
  {
    name: 'Digital Assistance — Elitsa Raynova',
    url: 'https://de.linkedin.com/in/elitsaraynova',
    domain: 'linkedin.com/in/elitsaraynova',
    category: 'Professional MVP',
    description:
      'IT consulting, project management, and corporate training practice led by Elitsa Raynova — Certified SAFe Scrum Master, Agile practitioner, and executive coach. Elitsa brings real-world experience guiding cross-functional teams through complex initiatives to the Professional MVP branch, helping our community build the skills that actually move careers forward.',
    accentColor: '#A855F7',
  },
];

export default function Partners() {
  return (
    <div style={{ minHeight: '100vh', paddingTop: '80px', paddingBottom: '80px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 24px' }}>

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
        <div style={{ marginBottom: '56px' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            background: 'rgba(138,43,226,0.15)',
            border: '1px solid rgba(138,43,226,0.3)',
            borderRadius: '100px', padding: '6px 16px',
            fontSize: '11.5px', fontWeight: 700,
            color: '#C084FC', letterSpacing: '1px',
            textTransform: 'uppercase', marginBottom: '20px',
          }}>
            <Handshake size={12} strokeWidth={2.5} />
            Partnership Network
          </div>
          <h1 style={{
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 900, lineHeight: 1.08,
            letterSpacing: '-2px',
            color: 'rgba(255,255,255,0.97)',
            marginBottom: '16px',
          }}>
            Our{' '}
            <span style={{
              background: 'linear-gradient(135deg, #A855F7 0%, #DA70D6 50%, #F472B6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Partners
            </span>
          </h1>
          <p style={{
            fontSize: '17px', color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.75, maxWidth: '560px',
          }}>
            We collaborate with organisations that share our commitment to growth, learning, and navigating the AI age with intention.
          </p>
        </div>

        {/* Partner cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {PARTNERS.map(partner => (
            <div key={partner.name} style={{
              borderRadius: '20px',
              border: '1px solid rgba(255,255,255,0.08)',
              background: 'rgba(255,255,255,0.03)',
              padding: '36px',
              position: 'relative',
              overflow: 'hidden',
            }}>
              {/* Top accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0,
                width: '40%', height: '1px',
                background: `linear-gradient(90deg, ${partner.accentColor}, transparent)`,
              }} />

              <div style={{
                display: 'inline-block',
                fontSize: '10.5px', fontWeight: 700, letterSpacing: '1.2px',
                textTransform: 'uppercase', color: partner.accentColor,
                background: `${partner.accentColor}18`,
                border: `1px solid ${partner.accentColor}33`,
                borderRadius: '100px', padding: '3px 12px',
                marginBottom: '16px',
              }}>
                {partner.category}
              </div>

              <h2 style={{
                fontSize: '24px', fontWeight: 800, letterSpacing: '-0.5px',
                color: 'rgba(255,255,255,0.95)', marginBottom: '12px',
              }}>
                {partner.name}
              </h2>

              <p style={{
                fontSize: '15px', color: 'rgba(255,255,255,0.55)',
                lineHeight: 1.75, marginBottom: '24px', maxWidth: '620px',
              }}>
                {partner.description}
              </p>

              {partner.url !== '#' ? (
                <a href={partner.url} target="_blank" rel="noopener noreferrer" style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  color: partner.accentColor, textDecoration: 'none',
                  fontSize: '13.5px', fontWeight: 600,
                  transition: 'opacity 0.2s',
                }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '0.75')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                >
                  {partner.domain} <ExternalLink size={13} strokeWidth={2.5} />
                </a>
              ) : (
                <span style={{
                  fontSize: '13px', color: 'rgba(255,255,255,0.25)',
                  fontStyle: 'italic',
                }}>
                  {partner.domain}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{
          marginTop: '64px', textAlign: 'center',
          padding: '48px 32px',
          borderRadius: '20px',
          background: 'rgba(138,43,226,0.06)',
          border: '1px solid rgba(138,43,226,0.15)',
        }}>
          <h3 style={{
            fontSize: '22px', fontWeight: 800, letterSpacing: '-0.5px',
            color: 'rgba(255,255,255,0.9)', marginBottom: '10px',
          }}>
            Interested in partnering?
          </h3>
          <p style={{
            fontSize: '15px', color: 'rgba(255,255,255,0.45)',
            lineHeight: 1.7, marginBottom: '24px',
          }}>
            We're always looking for aligned organisations to grow with. Reach out to discuss collaboration.
          </p>
          <a href="mailto:hello@mvpinstitute.com" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'linear-gradient(135deg, #8A2BE2, #6A1CC7)',
            color: 'white', padding: '13px 28px', borderRadius: '10px',
            fontSize: '14px', fontWeight: 700, textDecoration: 'none',
            transition: 'box-shadow 0.25s',
          }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 28px rgba(138,43,226,0.45)')}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
          >
            Get in Touch
          </a>
        </div>
      </div>
    </div>
  );
}
