import React from 'react';
import { motion } from 'framer-motion';

export default function FilterTabs({ tabs, activeTab, onChange, layoutId = 'filter-pill' }) {
  return (
    <div
      role="tablist"
      aria-label="Filter items"
      style={{
        display: 'inline-flex',
        flexWrap: 'wrap',
        gap: 6,
        padding: 5,
        borderRadius: 'var(--radius-full)',
        background: 'var(--bg-surface)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {tabs.map((tab) => {
        const active = tab === activeTab;
        return (
          <button
            key={tab}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(tab)}
            style={{
              position: 'relative',
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: 'transparent',
              color: active ? '#06090e' : 'var(--text-secondary)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.86rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'color 0.2s ease',
              zIndex: 1,
            }}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--accent)',
                  zIndex: -1,
                }}
              />
            )}
            {tab}
          </button>
        );
      })}
    </div>
  );
}
