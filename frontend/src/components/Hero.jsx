import React from 'react';

export default function Hero({ onExploreStats, onExploreExperiences }) {
  const quickStats = [
    { label: 'Highest Package', value: '48.0 LPA', sub: '2024 Season' },
    { label: 'Average Package', value: '8.45 LPA', sub: 'Across Branches' },
    { label: 'Total Offers', value: '345+', sub: 'and counting' },
    { label: 'Recruiting Partners', value: '75+', sub: 'Top Tier Companies' }
  ];

  return (
    <section className="hero-section">
      <div style={styles.content}>
        <span style={styles.preTitle}>HBTU KANPUR - ESTD 1921</span>
        <h2 style={styles.title}>
          Empowering HBTU Alumni, <br />
          <span style={styles.gradientText}>Shaping Future Leaders</span>
        </h2>
        <p style={styles.description}>
          Welcome to the official Training and Placement Cell of Harcourt Butler Technical University. 
          We bridge the gap between academic brilliance and industry needs, facilitating exceptional career 
          opportunities for our engineering, technology, and science graduates.
        </p>

        <div style={styles.btnGroup}>
          <button style={styles.btnPrimary} onClick={onExploreStats}>
            View Placement Stats
          </button>
          <button style={styles.btnSecondary} onClick={onExploreExperiences}>
            Read Interview Experiences
          </button>
        </div>
      </div>

      <div style={styles.statsGrid}>
        {quickStats.map((stat, idx) => (
          <div key={idx} className="glass-panel" style={styles.statCard}>
            <div style={styles.statLabel}>{stat.label}</div>
            <div style={styles.statValue}>{stat.value}</div>
            <div style={styles.statSub}>{stat.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  content: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start'
  },
  preTitle: {
    color: '#e5b842',
    fontSize: '0.85rem',
    fontWeight: '700',
    letterSpacing: '0.15em',
    marginBottom: '16px',
    textTransform: 'uppercase'
  },
  title: {
    fontSize: '3rem',
    lineHeight: '1.15',
    color: '#ffffff',
    marginBottom: '24px',
    fontWeight: '800'
  },
  gradientText: {
    background: 'linear-gradient(135deg, #e5b842 30%, #ffd066 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  description: {
    color: '#94a3b8',
    fontSize: '1.1rem',
    lineHeight: '1.7',
    maxWidth: '560px',
    marginBottom: '36px'
  },
  btnGroup: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap'
  },
  btnPrimary: {
    background: 'linear-gradient(135deg, #e5b842 0%, #c49526 100%)',
    color: '#0a1128',
    border: 'none',
    borderRadius: '8px',
    padding: '14px 28px',
    fontFamily: 'var(--font-heading)',
    fontWeight: '600',
    fontSize: '1rem',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(229, 184, 66, 0.2)',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  btnSecondary: {
    background: 'rgba(255, 255, 255, 0.05)',
    color: '#ffffff',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '8px',
    padding: '14px 28px',
    fontFamily: 'var(--font-heading)',
    fontWeight: '600',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background 0.2s, border-color 0.2s'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '20px'
  },
  statCard: {
    padding: '30px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  },
  statLabel: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '10px'
  },
  statValue: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#ffffff',
    lineHeight: '1.2',
    marginBottom: '8px',
    background: 'linear-gradient(135deg, #ffffff 60%, #e5b842 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  },
  statSub: {
    fontSize: '0.75rem',
    color: '#e5b842',
    fontWeight: '500'
  }
};
