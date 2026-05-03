import React, { useState } from 'react';
import { Cpu, BrainCircuit, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const BRANCHES = [
  {
    id: 'product',
    path: '/branch/product',
    abbr: 'MVP',
    fullName: 'Minimum Viable Product',
    tagline: 'Build · Scale · Iterate',
    description:
      "The builder's playbook for the AI era. Learn to prototype at speed, ship with confidence, and scale products using the latest AI-powered tools and frameworks.",
    icon: Cpu,
    accentColor: '#8A2BE2',
    glowColor: 'rgba(138,43,226,0.22)',
    borderGlow: 'rgba(138,43,226,0.4)',
    gradientFrom: '#8A2BE2',
    gradientTo: '#5B0FA8',
    topics: ['AI Prototyping', 'Product Strategy', 'Rapid Deployment'],
    cta: 'Start Building',
  },
  {
    id: 'professional',
    path: '/branch/professional',
    abbr: 'MVP',
    fullName: 'Most Versatile Practitioner',
    tagline: 'Evolve · Lead · Adapt',
    description:
      'Reinvent your professional identity for an AI-dominant market. For Product Managers, strategists, and knowledge workers ready to lead — not just survive — the transformation.',
    icon: BrainCircuit,
    accentColor: '#A855F7',
    glowColor: 'rgba(168,85,247,0.2)',
    borderGlow: 'rgba(168,85,247,0.4)',
    gradientFrom: '#A855F7',
    gradientTo: '#7C3AED',
    topics: ['AI Skills for PMs', 'Career Evolution', 'Strategic Thinking'],
    cta: 'Evolve Your Role',
  },
  {
    id: 'parenting',
    path: '/branch/parenting',
    abbr: 'MVP',
    fullName: 'Modern Values in Parenting',
    tagline: 'Nurture · Guide · Protect',
    description:
      'Raising children in the AI age with intention. Evidence-based guidance on screen time, digital literacy, creative AI use, and building healthy boundaries at home.',
    icon: Heart,
    accentColor: '#C084FC',
    glowColor: 'rgba(192,132,252,0.18)',
    borderGlow: 'rgba(192,132,252,0.38)',
    gradientFrom: '#C084FC',
    gradientTo: '#9333EA',
    topics: ['Digital Literacy', 'Screen Balance', 'Family AI Safety'],
    cta: 'Explore Parenting',
  },
];

function BranchCard({ branch }) {
  const [hovered, setHovered] = useState(false);
  const Icon = branch.icon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: '20px',
        border: `1px solid ${hovered ? branch.borderGlow : 'rgba(255,255,255,0.07)'}`,
        background: hovered ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.035)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        padding: '32px',
        display: 'flex', flexDirection: 'column',
        cursor: 'default',
        transition: 'all 0.35s ease',
        boxShadow: hovered ? `0 8px 56px ${branch.glowColor}` : '0 2px 24px rgba(0,0,0,0.3)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '60%', height: '1px',
        background: `linear-gradient(90deg, ${branch.accentColor}, transparent)`,
        borderRadius: '20px 0 0 0',
        opacity: hovered ? 1 : 0.4, transition: 'opacity 0.3s',
      }} />

      {/* Icon */}
      <div style={{
        width: '48px', height: '48px', borderRadius: '12px',
        background: `linear-gradient(135deg, ${branch.gradientFrom}, ${branch.gradientTo})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px',
        boxShadow: `0 4px 20px ${branch.glowColor}`,
      }}>
        <Icon size={22} color="white" strokeWidth={1.8} />
      </div>

      {/* Abbr + tagline */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        fontSize: '11px', fontWeight: 700, letterSpacing: '1.2px',
        color: branch.accentColor, textTransform: 'uppercase', marginBottom: '10px',
      }}>
        <span>{branch.abbr}</span>
        <span style={{ color: 'rgba(255,255,255,0.25)', fontWeight: 400 }}>·</span>
        <span style={{ color: 'rgba(255,255,255,0.5)', fontWeight: 500, textTransform: 'none', letterSpacing: '0' }}>
          {branch.tagline}
        </span>
      </div>

      {/* Full name */}
      <h3 style={{
        fontSize: '22px', fontWeight: 800, lineHeight: 1.25,
        letterSpacing: '-0.6px', color: 'rgba(255,255,255,0.95)',
        marginBottom: '14px',
      }}>
        {branch.fullName}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: '14px', color: 'rgba(255,255,255,0.58)',
        lineHeight: 1.75, marginBottom: '20px', flexGrow: 1,
      }}>
        {branch.description}
      </p>

      {/* Topic chips */}
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
        {branch.topics.map(topic => (
          <span key={topic} style={{
            fontSize: '11.5px', fontWeight: 500,
            color: 'rgba(255,255,255,0.52)',
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.09)',
            borderRadius: '100px', padding: '4px 12px',
          }}>{topic}</span>
        ))}
      </div>

      {/* CTA */}
      <Link to={branch.path} style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '7px',
        background: hovered
          ? `linear-gradient(135deg, ${branch.gradientFrom}, ${branch.gradientTo})`
          : 'rgba(255,255,255,0.07)',
        border: hovered ? 'none' : '1px solid rgba(255,255,255,0.1)',
        color: 'white', padding: '12px 20px', borderRadius: '10px',
        fontSize: '14px', fontWeight: 600, textDecoration: 'none',
        transition: 'all 0.3s ease', letterSpacing: '0.2px',
      }}>
        {branch.cta} <ArrowRight size={14} strokeWidth={2.5} />
      </Link>
    </div>
  );
}

export default function BranchNavigator() {
  return (
    <section id="branches" className="py-12 px-7 md:py-[100px]" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div className="text-center mb-8 md:mb-16">
        <p style={{
          fontSize: '12px', fontWeight: 700, letterSpacing: '2px',
          textTransform: 'uppercase', color: '#8A2BE2', marginBottom: '12px',
        }}>
          Choose Your Path
        </p>
        <h2 style={{
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.1,
          color: 'rgba(255,255,255,0.95)',
        }}>
          The Three <span className="gradient-text">Branches</span>
        </h2>
        <p style={{
          marginTop: '16px', maxWidth: '520px', margin: '16px auto 0',
          fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7,
        }}>
          One abbreviation. Three dimensions of growth. Pick where you are, then build everywhere else.
        </p>
      </div>

      <div className="gap-4 md:gap-5" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      }}>
        {BRANCHES.map(branch => <BranchCard key={branch.id} branch={branch} />)}
      </div>
    </section>
  );
}
