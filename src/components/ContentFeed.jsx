import React, { useState, useEffect, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MaterialCard from './MaterialCard';
import { STATIC_MATERIALS } from '../data/materials.js';

const TABS = [
  { id: 'all',          label: 'All' },
  { id: 'product',      label: 'Product' },
  { id: 'professional', label: 'Professional' },
  { id: 'parenting',    label: 'Parenting' },
  { id: 'live',         label: 'Live Sessions', comingSoon: true },
];

export default function ContentFeed() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState(STATIC_MATERIALS);
  const [activeTab, setActiveTab]  = useState('all');

  useEffect(() => {
    fetch('/api/materials')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setMaterials)
      .catch(() => {});
  }, []);

  // Show exactly 6 items: for "all", pick 2 from each branch so the grid is balanced.
  // For a branch tab, show the first 6 of that branch.
  const displayed = useMemo(() => {
    if (activeTab === 'all') {
      const byBranch = { product: [], professional: [], parenting: [] };
      materials.forEach(m => { if (byBranch[m.branch]) byBranch[m.branch].push(m); });
      const mix = [];
      for (let round = 0; round < 2; round++) {
        ['product', 'professional', 'parenting'].forEach(b => {
          const item = byBranch[b][round];
          if (item) mix.push(item);
        });
      }
      return mix;
    }
    return materials.filter(m => m.branch === activeTab).slice(0, 6);
  }, [materials, activeTab]);

  return (
    <section id="library" style={{ padding: '80px 28px 100px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: '40px' }}>
        <p style={{
          fontSize: '12px', fontWeight: 700, letterSpacing: '2px',
          textTransform: 'uppercase', color: '#8A2BE2', marginBottom: '10px',
        }}>
          Knowledge Library
        </p>
        <h2 style={{
          fontSize: 'clamp(28px, 3.5vw, 44px)',
          fontWeight: 900, letterSpacing: '-1.2px', lineHeight: 1.15,
          color: 'rgba(255,255,255,0.95)',
        }}>
          Start Learning <span className="gradient-text">Today</span>
        </h2>
        <p style={{ marginTop: '10px', fontSize: '15px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
          Videos, PDFs, templates, guides, and articles across all three branches.
        </p>
      </div>

      {/* Tab bar */}
      <div style={{
        display: 'flex', gap: '4px', flexWrap: 'wrap',
        marginBottom: '36px', padding: '5px',
        background: 'rgba(255,255,255,0.04)',
        borderRadius: '12px', border: '1px solid rgba(255,255,255,0.07)',
        width: 'fit-content',
      }}>
        {TABS.map(tab => {
          const isActive   = activeTab === tab.id;
          const isDisabled = !!tab.comingSoon;
          return (
            <button key={tab.id}
              onClick={() => !isDisabled && setActiveTab(tab.id)}
              disabled={isDisabled}
              style={{
                padding: '8px 18px', borderRadius: '8px', border: 'none',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
                fontSize: '13.5px',
                fontWeight: isActive ? 700 : 500,
                color: isDisabled
                  ? 'rgba(255,255,255,0.25)'
                  : isActive ? 'white' : 'rgba(255,255,255,0.55)',
                background: isActive ? 'linear-gradient(135deg, #8A2BE2, #6A1CC7)' : 'transparent',
                boxShadow: isActive ? '0 2px 16px rgba(138,43,226,0.35)' : 'none',
                transition: 'all 0.2s ease', letterSpacing: '0.2px',
                display: 'flex', alignItems: 'center', gap: '6px',
              }}
              onMouseEnter={e => { if (!isDisabled && !isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.85)'; }}
              onMouseLeave={e => { if (!isDisabled && !isActive) e.currentTarget.style.color = 'rgba(255,255,255,0.55)'; }}
            >
              {tab.label}
              {tab.comingSoon && (
                <span style={{
                  fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.8px',
                  textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '100px', padding: '1px 7px',
                }}>Soon</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Grid — always exactly 6 tiles */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '20px',
      }}>
        {displayed.map(item => <MaterialCard key={item.id} item={item} />)}
      </div>

      {/* View all → Library page */}
      <div style={{ textAlign: 'center', marginTop: '48px' }}>
        <button
          onClick={() => navigate('/library')}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
            color: 'rgba(255,255,255,0.7)', padding: '13px 32px',
            borderRadius: '10px', fontSize: '14px', fontWeight: 600,
            cursor: 'pointer', transition: 'all 0.25s', letterSpacing: '0.3px',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(138,43,226,0.14)';
            e.currentTarget.style.borderColor = 'rgba(138,43,226,0.35)';
            e.currentTarget.style.color = 'rgba(255,255,255,0.95)';
            e.currentTarget.style.boxShadow = '0 0 24px rgba(138,43,226,0.15)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)';
            e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          View All in Library <ArrowRight size={15} strokeWidth={2.5} />
        </button>
      </div>
    </section>
  );
}
