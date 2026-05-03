import React from 'react';
import { Zap, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const SOCIAL = [
  { icon: Linkedin,  href: 'https://linkedin.com/company/mvp-institute', label: 'LinkedIn',  handle: '/mvp-institute' },
  { icon: Instagram, href: 'https://instagram.com/mvpinstitute',         label: 'Instagram', handle: '@mvpinstitute' },
];

const PLATFORM_LINKS = [
  { label: 'Library', path: '/library' },
  { label: 'Branches', path: '/#branches' },
  { label: 'Pricing',  path: '#' },
  { label: 'Roadmap',  path: '#' },
];

const LINKS = {
  Platform: ['Library', 'Branches', 'Pricing', 'Roadmap'],
  Branches: [
    { label: 'Product MVP',      path: '/branch/product' },
    { label: 'Professional MVP', path: '/branch/professional' },
    { label: 'Parenting MVP',    path: '/branch/parenting' },
  ],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Legal: ['Privacy', 'Terms', 'Cookies'],
};

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.07)', padding: '72px 28px 44px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Social strip */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: '16px', marginBottom: '64px', flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.38)', fontWeight: 500 }}>
            Follow the journey
          </span>
          {SOCIAL.map(({ icon: Icon, href, label, handle }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px', padding: '9px 18px',
                color: 'rgba(255,255,255,0.6)', textDecoration: 'none',
                fontSize: '13.5px', fontWeight: 600, letterSpacing: '0.2px',
                transition: 'all 0.25s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(138,43,226,0.15)';
                e.currentTarget.style.borderColor = 'rgba(138,43,226,0.35)';
                e.currentTarget.style.color = '#C084FC';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.color = 'rgba(255,255,255,0.6)';
              }}
            >
              <Icon size={15} /> {label} <span style={{ color: 'rgba(255,255,255,0.35)' }}>{handle}</span>
            </a>
          ))}
        </div>

        {/* Links grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr repeat(4, 1fr)',
          gap: '48px', marginBottom: '64px',
        }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', marginBottom: '14px' }}>
              <div style={{
                width: '30px', height: '30px', borderRadius: '7px',
                background: 'linear-gradient(135deg, #8A2BE2, #B05CF5)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 0 14px rgba(138,43,226,0.4)',
              }}>
                <Zap size={14} color="white" strokeWidth={2.5} />
              </div>
              <span style={{ fontWeight: 800, fontSize: '15px', letterSpacing: '-0.3px' }}>
                <span style={{ color: '#A855F7' }}>MVP</span>
                <span style={{ color: 'rgba(255,255,255,0.85)' }}> Institute</span>
              </span>
            </Link>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.42)', lineHeight: 1.7, maxWidth: '210px' }}>
              Building the knowledge platform for the AI generation.
            </p>
          </div>

          {/* Platform links */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
              Platform
            </p>
            <ul style={{ listStyle: 'none' }}>
              {PLATFORM_LINKS.map(({ label, path }) => (
                <li key={label} style={{ marginBottom: '10px' }}>
                  <Link to={path} style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '13.5px', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.target.style.color = 'rgba(255,255,255,0.82)')}
                    onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.5)')}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Branch links */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
              Branches
            </p>
            <ul style={{ listStyle: 'none' }}>
              {LINKS.Branches.map(({ label, path }) => (
                <li key={label} style={{ marginBottom: '10px' }}>
                  <Link to={path} style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '13.5px', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.target.style.color = '#C084FC')}
                    onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.5)')}
                  >{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
              Company
            </p>
            <ul style={{ listStyle: 'none' }}>
              {LINKS.Company.map(item => (
                <li key={item} style={{ marginBottom: '10px' }}>
                  <a href="#" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '13.5px', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.target.style.color = 'rgba(255,255,255,0.82)')}
                    onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.5)')}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
              Legal
            </p>
            <ul style={{ listStyle: 'none' }}>
              {LINKS.Legal.map(item => (
                <li key={item} style={{ marginBottom: '10px' }}>
                  <a href="#" style={{ color: 'rgba(255,255,255,0.5)', textDecoration: 'none', fontSize: '13.5px', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.target.style.color = 'rgba(255,255,255,0.82)')}
                    onMouseLeave={e => (e.target.style.color = 'rgba(255,255,255,0.5)')}
                  >{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          paddingTop: '28px', borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: '12px',
        }}>
          <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.2px' }}>
            © {new Date().getFullYear()} MVP Institute. All rights reserved.
          </p>
          <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.2)' }}>
            Building for the New Tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
}
