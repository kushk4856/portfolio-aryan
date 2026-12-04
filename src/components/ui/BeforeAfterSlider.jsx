import React, { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

function DataTable({ rows, variant }) {
  if (!rows || rows.length === 0) return null;
  const [header, ...body] = rows;
  const isBefore = variant === 'before';

  return (
    <div style={{ overflowX: 'auto' }}>
      <div
        style={{
          display: 'inline-block',
          marginBottom: 10,
          padding: '3px 10px',
          borderRadius: 'var(--radius-full)',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.72rem',
          fontWeight: 600,
          background: isBefore ? 'rgba(244, 63, 94, 0.14)' : 'rgba(16, 185, 129, 0.14)',
          color: isBefore ? 'var(--accent-rose)' : 'var(--accent-emerald)',
        }}
      >
        {isBefore ? 'BEFORE · Raw / Messy' : 'AFTER · Cleaned Schema'}
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
        <thead>
          <tr>
            {header.map((col, idx) => (
              <th
                key={idx}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderBottom: '1px solid var(--border-subtle)',
                  color: 'var(--text-primary)',
                  whiteSpace: 'nowrap',
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, rIdx) => (
            <tr key={rIdx}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  style={{
                    padding: '8px 10px',
                    borderBottom: '1px solid var(--border-subtle)',
                    color: cell === '' || cell === 'null' || cell === 'bad_date' || cell === '?'
                      ? 'var(--accent-rose)'
                      : 'var(--text-secondary)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {cell === '' ? '(empty)' : cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function BeforeAfterSlider({ before, after }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const updateFromClientX = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(8, Math.min(92, Math.round(pct))));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(8, p - 5));
    if (e.key === 'ArrowRight') setPosition((p) => Math.min(92, p + 5));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={(e) => dragging.current && updateFromClientX(e.clientX)}
      onPointerUp={() => {
        dragging.current = false;
      }}
      onPointerLeave={() => {
        dragging.current = false;
      }}
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        background: 'var(--bg-surface)',
        overflow: 'hidden',
        userSelect: 'none',
        minHeight: 220,
      }}
    >
      {/* Clean layer (underneath) */}
      <div style={{ padding: 20 }}>
        <DataTable rows={after} variant="after" />
      </div>

      {/* Messy layer (clipped) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          padding: 20,
          background: 'var(--bg-surface-elevated)',
          clipPath: `inset(0 ${100 - position}% 0 0)`,
          pointerEvents: 'none',
        }}
      >
        <DataTable rows={before} variant="before" />
      </div>

      {/* Divider + Draggable Handle */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after cleaned data"
        aria-valuemin={8}
        aria-valuemax={92}
        aria-valuenow={position}
        onKeyDown={handleKeyDown}
        onPointerDown={(e) => {
          dragging.current = true;
          updateFromClientX(e.clientX);
        }}
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${position}%`,
          transform: 'translateX(-50%)',
          width: 3,
          background: 'var(--accent)',
          cursor: 'ew-resize',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 5,
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'var(--accent)',
            color: '#06090e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
          }}
        >
          <MoveHorizontal size={16} />
        </div>
      </div>
    </div>
  );
}
