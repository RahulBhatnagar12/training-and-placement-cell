import React, { useState, useEffect } from 'react';
import { API_BASE } from '../config';

export default function StatsDashboard() {
  const [statsData, setStatsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Hover states for visual indicators
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredSlice, setHoveredSlice] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/stats`)
      .then(res => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then(data => {
        setStatsData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error loading stats:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading placement stats...</p>
      </div>
    );
  }

  if (error || !statsData) {
    return (
      <div style={styles.errorContainer}>
        <p>Could not load statistics. Please make sure the backend server is running.</p>
        <button style={styles.retryBtn} onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  const { packageDistribution, sectorWise, companies } = statsData;

  // --- SVG Bar Chart Constants ---
  const chartHeight = 220;
  const chartWidth = 450;
  const paddingLeft = 40;
  const paddingBottom = 40;
  const paddingTop = 20;
  const paddingRight = 20;

  const graphWidth = chartWidth - paddingLeft - paddingRight;
  const graphHeight = chartHeight - paddingTop - paddingBottom;
  const maxVal = 120; // Matches screenshot upper boundary of 120

  // Colors for bars matching the screenshot
  const barColors = [
    '#c59c41', // 3-5 LPA: Gold
    '#7eaed7', // 5-7 LPA: Light Blue
    '#111e3b', // 7-10 LPA: Dark Navy
    '#2c9d64', // 10-15 LPA: Green
    '#cc9e4c'  // 15+ LPA: Gold
  ];

  // --- Donut Chart Calculation ---
  const radius = 55;
  const circ = 2 * Math.PI * radius; // ~345.57
  const donutColors = [
    '#0c142b', // IT/Software (Dark Navy/Black)
    '#25558c', // Core Engg (Muted Blue)
    '#cfab5c', // Consulting (Gold)
    '#dec48c', // E-Commerce (Light Gold/Beige)
    '#399e69', // Finance (Green)
    '#668bca'  // Others (Periwinkle)
  ];

  let accumulatedPercent = 0;

  return (
    <div className="animate-fade-in" style={styles.dashboardContainer}>
      <div style={styles.header}>
        <span style={styles.prepHub}>PREPARATION HUB</span>
        <h2 style={styles.pageTitle}>Placement Statistics (2024)</h2>
        <p style={styles.subtitle}>Consolidated records of recruits, compensation distribution, and industry sectors</p>
      </div>

      {/* Visual Charts Grid */}
      <div style={styles.chartsGrid}>
        
        {/* Chart 1: Bar Chart */}
        <div className="glass-panel" style={styles.chartPanel}>
          <h3 style={styles.chartTitle}>Package Distribution (2024)</h3>
          <div style={styles.svgWrapper}>
            <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} style={styles.svg}>
              {/* Y Axis Gridlines & Labels */}
              {[0, 20, 40, 60, 80, 100, 120].map((val) => {
                const y = paddingTop + graphHeight - (val / maxVal) * graphHeight;
                return (
                  <g key={val}>
                    <line x1={paddingLeft} y1={y} x2={chartWidth - paddingRight} y2={y} style={styles.gridLine} />
                    <text x={paddingLeft - 8} y={y + 4} style={styles.axisLabel} textAnchor="end">{val}</text>
                  </g>
                );
              })}

              {/* Bars */}
              {packageDistribution.map((d, i) => {
                const barWidth = 40;
                const gap = (graphWidth - barWidth * packageDistribution.length) / (packageDistribution.length + 1);
                const x = paddingLeft + gap + i * (barWidth + gap);
                const barHeight = (d.count / maxVal) * graphHeight;
                const y = paddingTop + graphHeight - barHeight;

                return (
                  <g 
                    key={d.range}
                    onMouseEnter={() => setHoveredBar(i)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {/* Background hover highlights */}
                    {hoveredBar === i && (
                      <rect 
                        x={x - gap/2} 
                        y={paddingTop} 
                        width={barWidth + gap} 
                        height={graphHeight} 
                        fill="rgba(255,255,255,0.02)" 
                        rx="4"
                      />
                    )}
                    {/* Actual Bar */}
                    <rect
                      x={x}
                      y={y}
                      width={barWidth}
                      height={Math.max(barHeight, 4)} // Ensure tiny height is visible
                      fill={barColors[i]}
                      rx="4"
                      ry="4"
                      className="chart-bar"
                      style={{
                        stroke: hoveredBar === i ? '#ffffff' : 'none',
                        strokeWidth: 1.5
                      }}
                    />
                    {/* Tooltip on top of bar */}
                    {hoveredBar === i && (
                      <g>
                        <rect x={x - 10} y={y - 28} width={barWidth + 20} height={20} fill="#101f42" rx="4" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                        <text x={x + barWidth/2} y={y - 14} fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">{d.count}</text>
                      </g>
                    )}
                    {/* X Axis labels */}
                    <text 
                      x={x + barWidth / 2} 
                      y={chartHeight - paddingBottom + 18} 
                      style={{
                        ...styles.axisLabel,
                        fontWeight: hoveredBar === i ? '700' : '400',
                        fill: hoveredBar === i ? '#e5b842' : '#94a3b8'
                      }}
                      textAnchor="middle"
                    >
                      {d.range}
                    </text>
                  </g>
                );
              })}
              
              {/* Bottom Baseline */}
              <line x1={paddingLeft} y1={paddingTop + graphHeight} x2={chartWidth - paddingRight} y2={paddingTop + graphHeight} style={styles.baseLine} />
            </svg>
          </div>
        </div>

        {/* Chart 2: Donut Chart */}
        <div className="glass-panel" style={styles.chartPanel}>
          <h3 style={styles.chartTitle}>Sector-wise Placements</h3>
          <div style={styles.donutWrapper}>
            <div style={styles.svgWrapperHalf}>
              <svg viewBox="0 0 150 150" style={styles.svg}>
                <g transform="rotate(-90 75 75)">
                  {sectorWise.map((d, i) => {
                    const strokeLength = (d.value / 100) * circ;
                    const strokeOffset = circ - (accumulatedPercent / 100) * circ;
                    accumulatedPercent += d.value;

                    return (
                      <circle
                        key={d.name}
                        cx="75"
                        cy="75"
                        r={radius}
                        fill="transparent"
                        stroke={donutColors[i]}
                        strokeWidth="20"
                        strokeDasharray={`${strokeLength} ${circ - strokeLength}`}
                        strokeDashoffset={strokeOffset}
                        className="chart-slice"
                        onMouseEnter={() => setHoveredSlice(i)}
                        onMouseLeave={() => setHoveredSlice(null)}
                        style={{
                          transformOrigin: 'center',
                          transform: hoveredSlice === i ? 'scale(1.05)' : 'scale(1)',
                          transition: 'all 0.3s'
                        }}
                      />
                    );
                  })}
                </g>
                {/* Center Hole for Donut Look */}
                <circle cx="75" cy="75" r="40" fill="#101f42" />
                <text x="75" y="70" textAnchor="middle" style={styles.donutCenterLabel}>2024</text>
                <text x="75" y="88" textAnchor="middle" style={styles.donutCenterVal}>BATCH</text>
              </svg>
            </div>

            {/* Donut Legend */}
            <div style={styles.legendContainer}>
              {sectorWise.map((d, i) => (
                <div 
                  key={d.name} 
                  style={{
                    ...styles.legendItem,
                    opacity: hoveredSlice === null || hoveredSlice === i ? 1 : 0.4
                  }}
                  onMouseEnter={() => setHoveredSlice(i)}
                  onMouseLeave={() => setHoveredSlice(null)}
                >
                  <span style={{ ...styles.legendDot, backgroundColor: donutColors[i] }}></span>
                  <span style={styles.legendText}>{d.name}</span>
                  <span style={styles.legendVal}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Company Statistics Table */}
      <div className="glass-panel" style={styles.tablePanel}>
        <h3 style={styles.tableTitle}>Recruiting Overview (Company-wise)</h3>
        <div style={styles.tableResponsive}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>Company</th>
                <th style={styles.th}>Sector</th>
                <th style={styles.th} text-align="center">Offers Made</th>
                <th style={styles.th} text-align="center">Highest Package</th>
                <th style={styles.th} text-align="center">Average Package</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((c, i) => (
                <tr key={c.company} style={styles.tr}>
                  <td style={{ ...styles.td, fontWeight: '700', color: '#ffffff' }}>{c.company}</td>
                  <td style={styles.td}>{c.sector}</td>
                  <td style={{ ...styles.td, textAlign: 'center', fontWeight: '600' }}>{c.offersMade}</td>
                  <td style={{ ...styles.td, textAlign: 'center' }}>
                    <span style={styles.packageBadgeHighest}>₹{c.highestPackage}L</span>
                  </td>
                  <td style={{ ...styles.td, textAlign: 'center' }}>
                    <span style={styles.packageBadgeAvg}>₹{c.averagePackage}L</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const styles = {
  dashboardContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 24px 80px 24px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  prepHub: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#e5b842',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '8px'
  },
  pageTitle: {
    fontSize: '2.4rem',
    color: '#ffffff',
    fontWeight: '800'
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1rem',
    marginTop: '8px'
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '24px',
    marginBottom: '40px',
    '@media(min-width: 992px)': {
      gridTemplateColumns: '1.2fr 1fr'
    }
  },
  chartPanel: {
    padding: '24px'
  },
  chartTitle: {
    fontSize: '1.2rem',
    color: '#ffffff',
    marginBottom: '24px',
    borderLeft: '4px solid #e5b842',
    paddingLeft: '12px'
  },
  svgWrapper: {
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  svg: {
    width: '100%',
    maxHeight: '260px'
  },
  gridLine: {
    stroke: 'rgba(255,255,255,0.04)',
    strokeWidth: 1
  },
  axisLabel: {
    fill: '#94a3b8',
    fontSize: '10px',
    fontFamily: 'var(--font-body)'
  },
  baseLine: {
    stroke: 'rgba(255,255,255,0.15)',
    strokeWidth: 1
  },
  donutWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '20px',
    padding: '10px 0'
  },
  svgWrapperHalf: {
    width: '160px',
    height: '160px'
  },
  donutCenterLabel: {
    fill: '#e5b842',
    fontSize: '16px',
    fontFamily: 'var(--font-heading)',
    fontWeight: '800'
  },
  donutCenterVal: {
    fill: '#94a3b8',
    fontSize: '10px',
    fontFamily: 'var(--font-body)',
    fontWeight: '600',
    letterSpacing: '0.05em'
  },
  legendContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    minWidth: '180px'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.85rem',
    transition: 'opacity 0.2s'
  },
  legendDot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  legendText: {
    color: '#94a3b8',
    flexGrow: 1
  },
  legendVal: {
    color: '#ffffff',
    fontWeight: '600'
  },
  tablePanel: {
    padding: '24px'
  },
  tableTitle: {
    fontSize: '1.2rem',
    color: '#ffffff',
    marginBottom: '20px',
    borderLeft: '4px solid #e5b842',
    paddingLeft: '12px'
  },
  tableResponsive: {
    width: '100%',
    overflowX: 'auto'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left'
  },
  thRow: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(10, 17, 40, 0.3)'
  },
  th: {
    padding: '14px 18px',
    color: '#94a3b8',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontWeight: '600'
  },
  tr: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.01)'
    }
  },
  td: {
    padding: '16px 18px',
    color: '#cbd5e1',
    fontSize: '0.9rem'
  },
  packageBadgeHighest: {
    display: 'inline-block',
    padding: '3px 8px',
    borderRadius: '4px',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    color: '#10b981',
    fontWeight: '600',
    fontSize: '0.85rem'
  },
  packageBadgeAvg: {
    display: 'inline-block',
    padding: '3px 8px',
    borderRadius: '4px',
    backgroundColor: 'rgba(229, 184, 66, 0.08)',
    color: '#e5b842',
    fontWeight: '600',
    fontSize: '0.85rem'
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '100px 0',
    color: '#e5b842'
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid rgba(229, 184, 66, 0.1)',
    borderRadius: '50%',
    borderTopColor: '#e5b842',
    animation: 'spin 1s linear infinite',
    marginBottom: '16px'
  },
  errorContainer: {
    textAlign: 'center',
    padding: '80px 24px',
    color: '#94a3b8'
  },
  retryBtn: {
    marginTop: '16px',
    padding: '8px 16px',
    backgroundColor: '#e5b842',
    color: '#0a1128',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600'
  }
};
