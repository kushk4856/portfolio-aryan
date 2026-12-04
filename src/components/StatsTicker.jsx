import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StatsTicker() {
  const tickerRef = useRef(null);

  const stats = [
    { target: 99.4, suffix: '%', label: 'Model Precision / ROC-AUC' },
    { target: 10, suffix: 'M+', label: 'Rows Cleaned & Modeled' },
    { target: 15, suffix: '+', label: 'Interactive BI Dashboards' },
    { target: 4, suffix: 'x', label: 'SQL Query Speedup' }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = tickerRef.current.querySelectorAll('.stat-counter');

      counters.forEach((el, index) => {
        const stat = stats[index];
        const numObj = { val: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(numObj, {
              val: stat.target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                const formatted = Number.isInteger(stat.target)
                  ? Math.floor(numObj.val)
                  : numObj.val.toFixed(1);
                el.innerText = `${formatted}${stat.suffix}`;
              }
            });
          }
        });
      });
    }, tickerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={tickerRef}
      style={{
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(11, 17, 28, 0.45)',
        backdropFilter: 'blur(10px)',
        padding: '38px 0',
        position: 'relative',
        zIndex: 2
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24,
            textAlign: 'center'
          }}
          className="stats-grid-responsive"
        >
          {stats.map((item, idx) => (
            <div key={idx} style={{ padding: '8px 12px' }}>
              <div
                className="stat-counter"
                data-magnify="true"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2rem, 3.2vw, 2.8rem)',
                  fontWeight: 800,
                  color: '#fff',
                  lineHeight: 1.1,
                  marginBottom: 6
                }}
              >
                0{item.suffix}
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 840px) {
          .stats-grid-responsive {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 28px !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid-responsive {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
