import React from 'react';

export default function Navbar({ activeTab, setActiveTab, onRegisterClick }) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'stats', label: 'Placement Stats' },
    { id: 'share', label: 'Share Experience' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'resources', label: 'Resources' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.logoContainer} onClick={() => setActiveTab('home')}>
          <div style={styles.logoCircle}>T&P</div>
          <div>
            <h1 style={styles.collegeName}>Harcourt Butler Technical University</h1>
            <p style={styles.subDept}>TRAINING & PLACEMENT CELL</p>
          </div>
        </div>

        <nav style={styles.nav}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              style={{
                ...styles.navLink,
                ...(activeTab === item.id ? styles.activeNavLink : {})
              }}
            >
              {item.label}
            </button>
          ))}
          
          <button style={styles.registerBtn} onClick={onRegisterClick}>
            Register for Placements
          </button>
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: '#0a1128',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)'
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '16px 24px',
    flexWrap: 'wrap',
    gap: '16px'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    cursor: 'pointer'
  },
  logoCircle: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    backgroundColor: '#e5b842',
    color: '#0a1128',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-heading)',
    fontWeight: '800',
    fontSize: '1.1rem',
    boxShadow: '0 0 12px rgba(229, 184, 66, 0.3)'
  },
  collegeName: {
    fontSize: '1rem',
    fontWeight: '700',
    color: '#ffffff',
    margin: 0,
    lineHeight: '1.2'
  },
  subDept: {
    fontSize: '0.75rem',
    fontWeight: '600',
    color: '#e5b842',
    margin: 0,
    letterSpacing: '0.05em'
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexWrap: 'wrap'
  },
  navLink: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#94a3b8',
    fontSize: '0.9rem',
    fontWeight: '500',
    padding: '8px 16px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    transition: 'all 0.2s ease'
  },
  activeNavLink: {
    color: '#e5b842',
    backgroundColor: 'rgba(229, 184, 66, 0.08)',
    fontWeight: '600'
  },
  registerBtn: {
    background: 'linear-gradient(135deg, #e5b842 0%, #c49526 100%)',
    color: '#050b18',
    border: 'none',
    borderRadius: '8px',
    padding: '10px 18px',
    fontFamily: 'var(--font-heading)',
    fontWeight: '600',
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    marginLeft: '8px',
    boxShadow: '0 4px 10px rgba(229, 184, 66, 0.15)'
  }
};
