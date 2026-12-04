import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, TrendingUp, Sparkles } from 'lucide-react';
import { PLAYGROUND_REGIONS, PLAYGROUND_CATEGORIES, PLAYGROUND_BASE_DATA } from '../data/portfolioData';
import { useSpotlight } from '../hooks/useSpotlight';

export default function LivePlayground() {
  const spotlight = useSpotlight();
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [activeMetric, setActiveMetric] = useState('gmv'); // 'gmv' | 'orders' | 'conv' | 'churn'

  // Filter dataset
  const filteredData = useMemo(() => {
    return PLAYGROUND_BASE_DATA.filter((item) => {
      const matchRegion = selectedRegion === 'All Regions' || item.region === selectedRegion;
      const matchCategory = selectedCategory === 'All Categories' || item.category === selectedCategory;
      return matchRegion && matchCategory;
    });
  }, [selectedRegion, selectedCategory]);

  // Aggregate stats
  const aggregates = useMemo(() => {
    if (filteredData.length === 0) return { totalGmv: 0, totalOrders: 0, avgConv: 0, avgChurn: 0 };

    const totalGmv = filteredData.reduce((acc, curr) => acc + curr.gmv, 0);
    const totalOrders = filteredData.reduce((acc, curr) => acc + curr.orders, 0);
    const avgConv = (filteredData.reduce((acc, curr) => acc + curr.conv, 0) / filteredData.length).toFixed(1);
    const avgChurn = (filteredData.reduce((acc, curr) => acc + curr.churn, 0) / filteredData.length).toFixed(1);

    return { totalGmv, totalOrders, avgConv, avgChurn };
  }, [filteredData]);

  // Determine max value for SVG bar scaling
  const maxMetricVal = useMemo(() => {
    const vals = filteredData.map((d) => d[activeMetric]);
    return Math.max(...vals, 1);
  }, [filteredData, activeMetric]);

  const getMetricLabel = () => {
    switch (activeMetric) {
      case 'gmv':
        return 'Gross Merchandise Value ($K)';
      case 'orders':
        return 'Order Volume';
      case 'conv':
        return 'Conversion Rate (%)';
      case 'churn':
        return 'Predicted Churn Risk (%)';
      default:
        return '';
    }
  };

  return (
    <section id="playground" className="section" style={{ background: 'rgba(9, 14, 23, 0.5)' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Interactive Widget</span>
          <h2 className="section-title" data-magnify="true">
            Live Interactive Data Playground
          </h2>
          <p className="section-subtitle">
            Filter this embedded live mock dataset across regions and sectors. Watch the KPI cards, distribution bars, and risk metrics dynamically re-render in real time.
          </p>
        </div>

        <div
          className="spotlight-card"
          {...spotlight}
          style={{
            padding: 36,
            background: 'var(--bg-surface)'
          }}
        >
          {/* Controls Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 20,
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid var(--border-subtle)',
              paddingBottom: 24,
              marginBottom: 28
            }}
          >
            {/* Region Filter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: 0.5 }}>
                SELECT GEOGRAPHIC REGION
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {PLAYGROUND_REGIONS.map((region) => (
                  <button
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    data-cursor-badge={region}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid',
                      borderColor: selectedRegion === region ? 'var(--accent-cyan)' : 'rgba(255, 255, 255, 0.08)',
                      background: selectedRegion === region ? 'rgba(0, 242, 254, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      color: selectedRegion === region ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, letterSpacing: 0.5 }}>
                SELECT INDUSTRY CATEGORY
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {PLAYGROUND_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    data-cursor-badge={cat}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid',
                      borderColor: selectedCategory === cat ? 'var(--accent-purple)' : 'rgba(255, 255, 255, 0.08)',
                      background: selectedCategory === cat ? 'rgba(157, 78, 221, 0.18)' : 'rgba(255, 255, 255, 0.03)',
                      color: selectedCategory === cat ? '#fff' : 'var(--text-secondary)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Metric Selector Tabs */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
            {[
              { id: 'gmv', label: 'GMV Revenue ($)' },
              { id: 'orders', label: 'Order Velocity' },
              { id: 'conv', label: 'Conversion %' },
              { id: 'churn', label: 'Churn Risk %' }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setActiveMetric(m.id)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 6,
                  border: 'none',
                  background: activeMetric === m.id ? 'rgba(255, 255, 255, 0.12)' : 'rgba(255, 255, 255, 0.03)',
                  color: activeMetric === m.id ? '#00f2fe' : 'var(--text-muted)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Dynamic Summary Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: 16,
              marginBottom: 32
            }}
          >
            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: 18, borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Filtered GMV</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-cyan)' }}>
                ${aggregates.totalGmv.toLocaleString()}K
              </div>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: 18, borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Orders Handled</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>
                {aggregates.totalOrders.toLocaleString()}
              </div>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: 18, borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Average Conv Rate</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-emerald)' }}>
                {aggregates.avgConv}%
              </div>
            </div>

            <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: 18, borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Predicted Churn</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent-rose)' }}>
                {aggregates.avgChurn}%
              </div>
            </div>
          </div>

          {/* Dynamic Interactive SVG Bar Chart */}
          <div style={{ background: 'rgba(4, 7, 13, 0.6)', borderRadius: 'var(--radius-md)', padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>
                {getMetricLabel()}
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>
                {filteredData.length} records matching filters
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {filteredData.map((item, idx) => {
                const val = item[activeMetric];
                const pct = Math.max(8, (val / maxMetricVal) * 100);

                return (
                  <div key={`${item.region}-${item.category}-${idx}`} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ width: 180, fontSize: '0.82rem', color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      <strong style={{ color: '#fff' }}>{item.region}</strong> — {item.category}
                    </div>

                    <div style={{ flex: 1, height: 20, background: 'rgba(255, 255, 255, 0.04)', borderRadius: 4, overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${pct}%`,
                          background: activeMetric === 'churn' 
                            ? 'linear-gradient(90deg, #f43f5e, #fb7185)' 
                            : 'linear-gradient(90deg, #00f2fe, #7928ca)',
                          borderRadius: 4,
                          transition: 'width 0.45s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                      />
                    </div>

                    <div style={{ width: 75, textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
                      {activeMetric === 'gmv' && `$${val}K`}
                      {activeMetric === 'orders' && val.toLocaleString()}
                      {(activeMetric === 'conv' || activeMetric === 'churn') && `${val}%`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
