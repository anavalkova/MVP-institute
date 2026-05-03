import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, Play, FileText, LayoutGrid, Map } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import MaterialCard, { TYPE_CONFIG } from '../components/MaterialCard';
import { STATIC_MATERIALS } from '../data/materials.js';

const TABS = [
  { id: 'all',          label: 'All' },
  { id: 'product',      label: 'Product' },
  { id: 'professional', label: 'Professional' },
  { id: 'parenting',    label: 'Parenting' },
  { id: 'live',         label: 'Live Sessions', comingSoon: true },
];

const TYPE_TABS = [
  { id: 'all',      label: 'All types' },
  { id: 'video',    label: 'Videos' },
  { id: 'pdf',      label: 'PDFs' },
  { id: 'article',  label: 'Articles' },
  { id: 'template', label: 'Templates' },
  { id: 'guide',    label: 'Guides' },
];

export default function Library() {
  const navigate = useNavigate();
  const [materials, setMaterials]   = useState(STATIC_MATERIALS);
  const [branchTab, setBranchTab]   = useState('all');
  const [typeTab, setTypeTab]       = useState('all');

  useEffect(() => {
    window.scrollTo({ top: 0 });
    fetch('/api/materials')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setMaterials)
      .catch(() => {});
  }, []);

  const filtered = materials.filter(m => {
    const branchOk = branchTab === 'all' || m.branch === branchTab;
    const typeOk   = typeTab   === 'all' || m.type   === typeTab;
    return branchOk && typeOk;
  });

  const total = filtered.length;

  return (
    <div style={{ paddingTop: '64px', minHeight: '100vh' }}>

      {/* Page header */}
      <div style={{
        position: 'relative', overflow: 'hidden',
        padding: '56px 28px 60px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'linear-gradient(180deg, rgba(138,43,226,0.07) 0%, transparent 100%)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.6)',
              padding: '7px 14px', borderRadius: '8px',
              fontSize: '13px', fontWeight: 500,
              cursor: 'pointer', marginBottom: '32px',
              transition: 'all 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; }}
          >
            <ArrowLeft size={14} strokeWidth={2.5} /> Back
          </button>

          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <p style={{
                fontSize: '12px', fontWeight: 700, letterSpacing: '2px',
                textTransform: 'uppercase', color: '#8A2BE2', marginBottom: '10px',
              }}>
                Knowledge Library
              </p>
              <h1 style={{
                fontSize: 'clamp(30px, 4vw, 48px)',
                fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.1,
                color: 'rgba(255,255,255,0.95)',
              }}>
                All <span className="gradient-text">Resources</span>
              </h1>
              <p style={{ marginTop: '10px', fontSize: '15px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
                Videos, PDFs, guides, templates, and articles across all three branches.
              </p>
            </div>

            <div style={{
              background: 'rgba(138,43,226,0.1)',
              border: '1px solid rgba(138,43,226,0.25)',
              borderRadius: '10px', padding: '12px 20px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '28px', fontWeight: 900, color: '#A855F7', letterSpacing: '-1px' }}>
                {total}
              </div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)', fontWeight: 500, marginTop: '2px' }}>
                resource{total !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        padding: '36px 28px 0',
        display: 'flex', flexDirection: 'column', gap: '16px',
      }}>
        {/* Branch tabs */}
        <div style={{
          display: 'flex', gap: '4px', flexWrap: 'wrap',
          padding: '5px',
          background: 'rgba(255,255,255,0.04)',
          borderRadius: '12px', border: '1px solid rgba(255,255,255,0.07)',
          width: 'fit-content',
        }}>
          {TABS.map(tab => {
            const isActive   = branchTab === tab.id;
            const isDisabled = !!tab.comingSoon;
            return (
              <button key={tab.id}
                onClick={() => !isDisabled && setBranchTab(tab.id)}
                disabled={isDisabled}
                style={{
                  padding: '8px 18px', borderRadius: '8px', border: 'none',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  fontSize: '13.5px',
                  fontWeight: isActive ? 700 : 500,
                  color: isDisabled ? 'rgba(255,255,255,0.25)' : isActive ? 'white' : 'rgba(255,255,255,0.55)',
                  background: isActive ? 'linear-gradient(135deg, #8A2BE2, #6A1CC7)' : 'transparent',
                  boxShadow: isActive ? '0 2px 16px rgba(138,43,226,0.35)' : 'none',
                  transition: 'all 0.2s ease',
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

        {/* Type filter chips */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {TYPE_TABS.map(t => {
            const isActive = typeTab === t.id;
            const tc = TYPE_CONFIG[t.id];
            return (
              <button key={t.id}
                onClick={() => setTypeTab(t.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '5px',
                  padding: '6px 14px', borderRadius: '100px',
                  cursor: 'pointer', fontSize: '12.5px', fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'white' : 'rgba(255,255,255,0.5)',
                  background: isActive ? 'rgba(138,43,226,0.3)' : 'rgba(255,255,255,0.05)',
                  border: isActive ? '1px solid rgba(138,43,226,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  transition: 'all 0.18s',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = 'rgba(255,255,255,0.82)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)'; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; } }}
              >
                {tc && <tc.icon size={11} strokeWidth={2.5} color={isActive ? 'white' : tc.color} />}
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 28px 100px' }}>
        {filtered.length > 0 ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '20px',
          }}>
            {filtered.map(item => (
              <MaterialCard key={item.id} item={item} showDescription />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'rgba(255,255,255,0.35)', fontSize: '15px' }}>
            No resources match this filter yet — check back soon.
          </div>
        )}
      </div>
    </div>
  );
}
