import React, { useState, useEffect, useRef } from 'react';
import { Zap, Menu, X, ChevronDown, ArrowRight, Linkedin, Instagram, Cpu, BrainCircuit, Heart } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const BRANCHES = [
  {
    id: 'product',
    path: '/branch/product',
    icon: Cpu,
    label: 'Minimum Viable Product',
    tagline: 'Build · Scale · Iterate',
    desc: 'AI-powered prototyping, product strategy, and rapid deployment for builders.',
    color: '#8A2BE2',
    gradientFrom: '#8A2BE2',
    gradientTo: '#5B0FA8',
    cta: 'Start Building',
  },
  {
    id: 'professional',
    path: '/branch/professional',
    icon: BrainCircuit,
    label: 'Most Versatile Practitioner',
    tagline: 'Evolve · Lead · Adapt',
    desc: 'Career evolution and AI fluency for PMs and knowledge workers.',
    color: '#A855F7',
    gradientFrom: '#A855F7',
    gradientTo: '#7C3AED',
    cta: 'Evolve Your Role',
  },
  {
    id: 'parenting',
    path: '/branch/parenting',
    icon: Heart,
    label: 'Modern Values in Parenting',
    tagline: 'Nurture · Guide · Protect',
    desc: "Evidence-based guidance on AI literacy and digital boundaries for families.",
    color: '#C084FC',
    gradientFrom: '#C084FC',
    gradientTo: '#9333EA',
    cta: 'Explore Parenting',
  },
];

const SOCIAL = [
  { icon: Linkedin,  href: 'https://linkedin.com/company/mvp-institute', label: 'LinkedIn' },
  { icon: Instagram, href: 'https://instagram.com/mvpinstitute',         label: 'Instagram' },
];

function scrollToNewsletter() {
  document.getElementById('newsletter')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Nav() {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileOpen, setMobileOpen]     = useState(false);
  const [branchesOpen, setBranchesOpen] = useState(false);
  const dropdownRef                     = useRef(null);
  const navigate  = useNavigate();
  const location  = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    if (!branchesOpen) return;
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setBranchesOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [branchesOpen]);

  // Close dropdown and mobile menu on route change
  useEffect(() => {
    setBranchesOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleJoinFree = () => {
    setBranchesOpen(false);
    setMobileOpen(false);
    if (location.pathname === '/') {
      scrollToNewsletter();
    } else {
      navigate('/', { state: { scrollTo: 'newsletter' } });
    }
  };

  const navBg = scrolled || branchesOpen
    ? 'rgba(5,5,5,0.95)'
    : 'transparent';

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      transition: 'background 0.35s ease, border-color 0.35s ease',
      background: navBg,
      backdropFilter: (scrolled || branchesOpen) ? 'blur(24px)' : 'none',
      WebkitBackdropFilter: (scrolled || branchesOpen) ? 'blur(24px)' : 'none',
      borderBottom: (scrolled || branchesOpen) ? '1px solid rgba(255,255,255,0.07)' : '1px solid transparent',
    }}>
      {/* ── Main bar ─────────────────────────────────────────────────────── */}
      <div className="px-4 md:px-7" style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '64px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            width: '32px', height: '32px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #8A2BE2, #B05CF5)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 18px rgba(138,43,226,0.45)',
          }}>
            <Zap size={15} color="white" strokeWidth={2.5} />
          </div>
          <span style={{ fontWeight: 800, fontSize: '16.5px', letterSpacing: '-0.4px' }}>
            <span style={{ color: '#A855F7' }}>MVP</span>
            <span style={{ color: 'rgba(255,255,255,0.9)' }}> Institute</span>
          </span>
        </Link>

        {/* Center links — desktop only */}
        <div className="hidden md:flex items-center gap-1">
          <Link to="/library" style={{
            color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
            fontSize: '13.5px', fontWeight: 500, padding: '6px 12px',
            borderRadius: '7px', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.background = 'transparent'; }}
          >
            Library
          </Link>

          {/* Branches dropdown trigger */}
          <div ref={dropdownRef} style={{ position: 'relative' }}>
            <button
              onClick={() => setBranchesOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: '5px',
                color: branchesOpen ? '#fff' : 'rgba(255,255,255,0.55)',
                background: branchesOpen ? 'rgba(138,43,226,0.12)' : 'transparent',
                border: 'none',
                fontSize: '13.5px', fontWeight: 500, padding: '6px 12px',
                borderRadius: '7px', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { if (!branchesOpen) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; } }}
              onMouseLeave={e => { if (!branchesOpen) { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.background = 'transparent'; } }}
            >
              Branches
              <ChevronDown
                size={13} strokeWidth={2.5}
                style={{ transition: 'transform 0.25s', transform: branchesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>

            {/* Dropdown mega-menu — positioned fixed below the nav */}
            <div style={{
              position: 'fixed',
              top: '64px', left: 0, right: 0,
              background: 'rgba(6,6,6,0.97)',
              backdropFilter: 'blur(28px)',
              WebkitBackdropFilter: 'blur(28px)',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              padding: '32px 28px 36px',
              opacity: branchesOpen ? 1 : 0,
              transform: branchesOpen ? 'translateY(0)' : 'translateY(-8px)',
              pointerEvents: branchesOpen ? 'auto' : 'none',
              transition: 'opacity 0.22s ease, transform 0.22s ease',
              zIndex: -1, // below the nav bar itself but above page content
            }}>
              <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Dropdown header */}
                <p style={{
                  fontSize: '11px', fontWeight: 700, letterSpacing: '2px',
                  textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
                  marginBottom: '20px',
                }}>
                  Our Branches
                </p>

                {/* Branch cards row */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '16px',
                }}>
                  {BRANCHES.map(branch => {
                    const Icon = branch.icon;
                    return (
                      <Link
                        key={branch.id}
                        to={branch.path}
                        onClick={() => setBranchesOpen(false)}
                        style={{
                          display: 'flex', gap: '14px',
                          padding: '18px',
                          borderRadius: '14px',
                          border: '1px solid rgba(255,255,255,0.07)',
                          background: 'rgba(255,255,255,0.03)',
                          textDecoration: 'none',
                          transition: 'all 0.22s ease',
                          position: 'relative',
                          overflow: 'hidden',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.borderColor = `${branch.color}44`;
                          e.currentTarget.style.background = 'rgba(255,255,255,0.055)';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = `0 6px 32px rgba(138,43,226,0.12)`;
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                          e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        {/* Icon */}
                        <div style={{
                          width: '40px', height: '40px', borderRadius: '10px', flexShrink: 0,
                          background: `linear-gradient(135deg, ${branch.gradientFrom}, ${branch.gradientTo})`,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          boxShadow: `0 4px 16px ${branch.color}33`,
                          marginTop: '2px',
                        }}>
                          <Icon size={18} color="white" strokeWidth={1.8} />
                        </div>

                        {/* Text */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{
                            fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.6px',
                            textTransform: 'uppercase', color: branch.color,
                            marginBottom: '4px',
                          }}>
                            MVP · {branch.tagline}
                          </div>
                          <div style={{
                            fontSize: '14.5px', fontWeight: 700,
                            color: 'rgba(255,255,255,0.9)',
                            letterSpacing: '-0.3px', lineHeight: 1.3,
                            marginBottom: '6px',
                          }}>
                            {branch.label}
                          </div>
                          <p style={{
                            fontSize: '12.5px', color: 'rgba(255,255,255,0.48)',
                            lineHeight: 1.55, margin: 0,
                          }}>
                            {branch.desc}
                          </p>
                          <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '4px',
                            marginTop: '10px',
                            fontSize: '12px', fontWeight: 600, color: branch.color,
                          }}>
                            {branch.cta} <ArrowRight size={11} strokeWidth={2.5} />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <a href="/#about" style={{
            color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
            fontSize: '13.5px', fontWeight: 500, padding: '6px 12px',
            borderRadius: '7px', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; e.currentTarget.style.background = 'transparent'; }}
          >
            About
          </a>
        </div>

        {/* Right: social icons + CTA (desktop) / burger (mobile) */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Social icons — desktop only */}
          <div className="hidden md:flex items-center gap-2">
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                style={{
                  width: '32px', height: '32px', borderRadius: '7px',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.09)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(138,43,226,0.18)'; e.currentTarget.style.borderColor = 'rgba(138,43,226,0.4)'; e.currentTarget.style.color = '#C084FC'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.09)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
              >
                <Icon size={14} />
              </a>
            ))}
          </div>

          {/* Join Free — desktop only */}
          <button
            className="hidden md:flex items-center"
            onClick={handleJoinFree}
            style={{
              gap: '6px',
              background: 'linear-gradient(135deg, #8A2BE2, #6B1CC7)',
              border: '1px solid rgba(138,43,226,0.35)',
              color: 'white', padding: '8px 18px',
              borderRadius: '8px', fontSize: '13.5px', fontWeight: 700,
              cursor: 'pointer', letterSpacing: '0.2px',
              transition: 'all 0.25s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 22px rgba(138,43,226,0.5)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Join Free
          </button>

          {/* Burger — mobile only, 44×44 touch target */}
          <button
            className="md:hidden flex items-center justify-center"
            onClick={() => setMobileOpen(o => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            style={{
              width: '44px', height: '44px',
              background: 'none', border: 'none',
              color: 'rgba(255,255,255,0.8)', cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ─────────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="px-4 pb-6" style={{
          background: 'rgba(7,7,7,0.98)', backdropFilter: 'blur(24px)',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          paddingTop: '12px',
        }}>
          <Link to="/library" onClick={() => setMobileOpen(false)} style={{ display: 'block', color: 'rgba(255,255,255,0.75)', textDecoration: 'none', padding: '14px 0', fontSize: '15px', fontWeight: 500, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>Library</Link>

          <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <p style={{ padding: '14px 0 8px', fontSize: '15px', fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>Branches</p>
            {BRANCHES.map(branch => {
              const Icon = branch.icon;
              return (
                <Link
                  key={branch.id}
                  to={branch.path}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '10px 0 10px 12px', textDecoration: 'none',
                  }}
                >
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '7px', flexShrink: 0,
                    background: `linear-gradient(135deg, ${branch.gradientFrom}, ${branch.gradientTo})`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon size={14} color="white" strokeWidth={2} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>{branch.label}</div>
                    <div style={{ fontSize: '11.5px', color: branch.color, fontWeight: 500, marginTop: '1px' }}>{branch.tagline}</div>
                  </div>
                </Link>
              );
            })}
          </div>

          <a href="/#about" onClick={() => setMobileOpen(false)} style={{ display: 'block', color: 'rgba(255,255,255,0.75)', textDecoration: 'none', padding: '14px 0', fontSize: '15px', fontWeight: 500, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>About</a>

          <button onClick={handleJoinFree} style={{ width: '100%', marginTop: '16px', background: 'linear-gradient(135deg, #8A2BE2, #6B1CC7)', border: 'none', color: 'white', padding: '14px', borderRadius: '10px', fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>
            Join Free — Subscribe to Newsletter
          </button>
        </div>
      )}
    </nav>
  );
}
