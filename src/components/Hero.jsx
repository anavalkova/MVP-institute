import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="min-h-[75vh] md:min-h-screen pt-[75px] pb-[50px] px-7 md:pt-[120px] md:pb-[100px]" style={{
      position: 'relative',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      {/* Background grid */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(138,43,226,0.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(138,43,226,0.07) 1px, transparent 1px)
        `,
        backgroundSize: '56px 56px', zIndex: 0,
      }} />

      {/* Glow orbs */}
      <div style={{
        position: 'absolute', top: '18%', left: '50%',
        transform: 'translateX(-50%)',
        width: '700px', height: '600px', borderRadius: '50%',
        background: 'radial-gradient(ellipse at center, rgba(138,43,226,0.18) 0%, transparent 70%)',
        zIndex: 0, animation: 'orbFloat 12s ease-in-out infinite', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '10%',
        width: '380px', height: '380px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(180,43,226,0.1) 0%, transparent 65%)',
        zIndex: 0, animation: 'orbFloat 16s ease-in-out infinite reverse', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: '30%', right: '8%',
        width: '300px', height: '300px', borderRadius: '50%',
        background: 'radial-gradient(ellipse, rgba(100,43,226,0.12) 0%, transparent 65%)',
        zIndex: 0, animation: 'orbFloat 14s ease-in-out infinite', pointerEvents: 'none',
      }} />

      {/* Content */}
      <div className="space-y-4 md:space-y-6" style={{ position: 'relative', zIndex: 1, maxWidth: '820px', textAlign: 'center' }}>
        {/* Badge */}
        <div className="fade-in-up" style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          background: 'rgba(138,43,226,0.12)',
          border: '1px solid rgba(138,43,226,0.28)',
          borderRadius: '100px', padding: '6px 16px',
          fontSize: '12.5px', fontWeight: 600,
          color: '#C084FC', letterSpacing: '0.6px', textTransform: 'uppercase',
        }}>
          <Sparkles size={12} strokeWidth={2.5} />
          AI-Powered Learning Platform
        </div>

        {/* Headline */}
        <h1 className="fade-in-up fade-in-up-delay-1" style={{
          fontSize: 'clamp(44px, 7vw, 80px)',
          fontWeight: 900, lineHeight: 1.08,
          letterSpacing: '-2.5px',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.95)', display: 'block' }}>Building for the</span>
          <span className="gradient-text" style={{ display: 'block' }}>New Tomorrow.</span>
        </h1>

        {/* Subheadline */}
        <p className="fade-in-up fade-in-up-delay-2" style={{
          fontSize: 'clamp(15px, 2vw, 19px)',
          color: 'rgba(255,255,255,0.55)',
          lineHeight: 1.7, maxWidth: '600px',
          margin: '0 auto', fontWeight: 400,
        }}>
          Free and premium resources for builders, professionals, and parents navigating the AI revolution — across three distinct branches.
        </p>

        {/* CTAs */}
        <div className="fade-in-up fade-in-up-delay-3"
          style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <a href="#branches" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'linear-gradient(135deg, #8A2BE2, #6A1CC7)',
            color: 'white', padding: '14px 30px', borderRadius: '10px',
            fontSize: '14.5px', fontWeight: 700, textDecoration: 'none',
            transition: 'all 0.25s ease',
            boxShadow: '0 4px 32px rgba(138,43,226,0.35)', letterSpacing: '0.2px',
          }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 44px rgba(138,43,226,0.55)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 4px 32px rgba(138,43,226,0.35)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Explore Branches <ArrowRight size={15} strokeWidth={2.5} />
          </a>
          <a href="#newsletter" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: 'rgba(255,255,255,0.85)', padding: '14px 30px',
            borderRadius: '10px', fontSize: '14.5px', fontWeight: 600,
            textDecoration: 'none', transition: 'all 0.25s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >
            Get the Newsletter
          </a>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '180px',
        background: 'linear-gradient(to bottom, transparent, #050505)',
        zIndex: 1, pointerEvents: 'none',
      }} />
    </section>
  );
}
