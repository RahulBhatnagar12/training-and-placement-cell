import React from 'react';

export default function Footer({ setActiveTab }) {
  return (
    <footer style={styles.footer} className="no-print">
      <div style={styles.container}>
        <div style={styles.infoBlock}>
          <div style={styles.logoRow}>
            <div style={styles.logoCircle}>T&P</div>
            <span style={styles.collegeName}>HBTU Training & Placement Cell</span>
          </div>
          <p style={styles.collegeDesc}>
            Harcourt Butler Technical University is a premier technological institution established in 1921, 
            committed to promoting education, research, and innovation in engineering and technology.
          </p>
        </div>

        <div style={styles.linksBlock}>
          <h4 style={styles.linksTitle}>Quick Navigation</h4>
          <div style={styles.linksGrid}>
            <span style={styles.link} onClick={() => setActiveTab('home')}>Home</span>
            <span style={styles.link} onClick={() => setActiveTab('stats')}>Placement Stats</span>
            <span style={styles.link} onClick={() => setActiveTab('experiences')}>Experiences</span>
            <span style={styles.link} onClick={() => setActiveTab('resources')}>Resources</span>
            <span style={styles.link} onClick={() => setActiveTab('contact')}>Contact Us</span>
            <span style={styles.link} onClick={() => setActiveTab('share')}>Share Review</span>
          </div>
        </div>
      </div>

      <div style={styles.bottomBar}>
        <div style={styles.bottomContainer}>
          <p style={styles.copy}>
            &copy; {new Date().getFullYear()} Harcourt Butler Technical University, Kanpur. All rights reserved.
          </p>
          <p style={styles.author}>
            Designed & Developed for HBTU placement prep.
          </p>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#070c1b',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '60px',
    color: '#cbd5e1'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px 40px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '40px'
  },
  infoBlock: {
    flex: '1 1 400px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  logoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  logoCircle: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#e5b842',
    color: '#0a1128',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '800',
    fontSize: '0.9rem'
  },
  collegeName: {
    color: '#ffffff',
    fontSize: '1.1rem',
    fontWeight: '700'
  },
  collegeDesc: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    lineHeight: '1.6',
    maxWidth: '500px'
  },
  linksBlock: {
    flex: '1 1 250px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  linksTitle: {
    fontSize: '1rem',
    color: '#ffffff',
    fontWeight: '700'
  },
  linksGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px'
  },
  link: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    cursor: 'pointer',
    transition: 'color 0.2s',
    textDecoration: 'none',
    ':hover': {
      color: '#e5b842'
    }
  },
  bottomBar: {
    borderTop: '1px solid rgba(255, 255, 255, 0.04)',
    padding: '24px 0',
    backgroundColor: '#050914'
  },
  bottomContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '12px',
    fontSize: '0.8rem',
    color: '#64748b'
  },
  copy: {
    margin: 0
  },
  author: {
    margin: 0
  }
};
