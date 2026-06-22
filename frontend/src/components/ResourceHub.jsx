import React, { useState, useEffect } from 'react';
import { API_BASE } from '../config';

export default function ResourceHub() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('DSA');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const categories = ['DSA', 'Web Development', 'System Design', 'Core Subjects', 'Aptitude', 'Others'];

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = () => {
    setLoading(true);
    fetch(`${API_BASE}/api/resources`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to load resources');
        return res.json();
      })
      .then(data => {
        setResources(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError('');

    if (!title || !category || !url || !description) {
      setSubmitError('All fields are required.');
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/resources`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ title, category, url, description })
      });

      if (!res.ok) throw new Error('Server error');

      setSubmitSuccess(true);
      setTitle('');
      setUrl('');
      setDescription('');
      fetchResources(); // Refresh resource list
    } catch (err) {
      setSubmitError('Failed to share resource. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // Group resources by category
  const resourcesByCategory = categories.reduce((acc, cat) => {
    acc[cat] = resources.filter(r => r.category === cat);
    return acc;
  }, {});

  const totalResources = resources.length;
  // Count non-empty categories
  const categoriesCount = Object.keys(resourcesByCategory).filter(cat => resourcesByCategory[cat].length > 0).length;

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading preparation hub...</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.tag}>PREPARATION HUB</span>
        <h2 style={styles.title}>Placement Resources</h2>
        <p style={styles.subtitle}>Curated study material, platforms, and guides for placement preparation</p>
      </div>

      {/* Main Grid: Form + Stats */}
      <div style={styles.topSection}>
        {/* Form panel */}
        <div className="glass-panel" style={styles.formPanel}>
          <h3 style={styles.panelTitle}>Submit a Resource</h3>
          <p style={styles.panelSubtitle}>Know a great resource? Share it with the community.</p>

          {submitSuccess && (
            <div style={styles.alertSuccess}>
              🎉 Resource shared successfully! It is now listed below.
            </div>
          )}
          {submitError && (
            <div style={styles.alertError}>
              ⚠️ {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div className="form-group">
              <label className="form-label">Resource Title <span className="required">*</span></label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="e.g. Cracking the Coding Interview"
                value={title}
                onChange={e => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Category <span className="required">*</span></label>
              <select 
                className="form-control" 
                value={category}
                onChange={e => setCategory(e.target.value)}
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">URL / Link <span className="required">*</span></label>
              <input 
                type="url" 
                className="form-control" 
                placeholder="https://..."
                value={url}
                onChange={e => setUrl(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Brief Description <span className="required">*</span></label>
              <textarea 
                className="form-control" 
                rows="3" 
                style={{ resize: 'vertical' }}
                placeholder="What will students find here? Who is it for?"
                value={description}
                onChange={e => setDescription(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={submitting}>
              {submitting ? 'Sharing...' : 'Share Resource'}
            </button>
          </form>
        </div>

        {/* Stats Panel */}
        <div style={styles.statsPanel}>
          <h3 style={styles.panelTitle}>Quick Stats</h3>
          <p style={styles.panelSubtitle}>Community-driven placement prep resources</p>
          
          <div style={styles.statsGrid}>
            <div className="glass-panel" style={styles.statCard}>
              <div style={styles.statNumber}>{totalResources}</div>
              <div style={styles.statLabel}>Resources Listed</div>
            </div>
            
            <div className="glass-panel" style={{ ...styles.statCard, ...styles.statCardAlt }}>
              <div style={{ ...styles.statNumber, color: '#e5b842' }}>{categoriesCount}</div>
              <div style={{ ...styles.statLabel, color: '#94a3b8' }}>Categories</div>
            </div>
          </div>
        </div>
      </div>

      {/* Catalog lists */}
      <div style={styles.catalogSection}>
        <h3 style={styles.sectionHeader}>Resource Catalog</h3>
        
        <div className="grid-2">
          {categories.map((cat) => {
            const list = resourcesByCategory[cat] || [];
            if (list.length === 0) return null;

            return (
              <div key={cat} className="glass-panel" style={styles.catBlock}>
                <h4 style={styles.catTitle}>{cat}</h4>
                <div style={styles.listWrapper}>
                  {list.map((r, idx) => (
                    <div key={idx} style={styles.resItem}>
                      <div style={styles.resHeader}>
                        <a 
                          href={r.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          style={styles.resLink}
                        >
                          {r.title} ↗
                        </a>
                      </div>
                      <p style={styles.resDesc}>{r.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '40px 24px 80px 24px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  tag: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#e5b842',
    letterSpacing: '0.15em',
    textTransform: 'uppercase',
    display: 'block',
    marginBottom: '8px'
  },
  title: {
    fontSize: '2.4rem',
    color: '#ffffff',
    fontWeight: '800'
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '1rem',
    marginTop: '8px'
  },
  topSection: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '24px',
    marginBottom: '48px',
    '@media(min-width: 992px)': {
      gridTemplateColumns: '1.4fr 1fr'
    }
  },
  formPanel: {
    padding: '28px'
  },
  statsPanel: {
    display: 'flex',
    flexDirection: 'column'
  },
  panelTitle: {
    fontSize: '1.2rem',
    color: '#ffffff',
    fontWeight: '700',
    marginBottom: '4px'
  },
  panelSubtitle: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    marginBottom: '20px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  submitBtn: {
    marginTop: '10px'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '16px',
    flexGrow: 1
  },
  statCard: {
    padding: '30px 20px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.01)'
  },
  statCardAlt: {
    backgroundColor: '#101f42'
  },
  statNumber: {
    fontSize: '3rem',
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: '8px'
  },
  statLabel: {
    fontSize: '0.8rem',
    fontWeight: '500',
    color: '#94a3b8'
  },
  catalogSection: {
    marginTop: '20px'
  },
  sectionHeader: {
    fontSize: '1.4rem',
    color: '#ffffff',
    fontWeight: '700',
    marginBottom: '24px',
    borderLeft: '4px solid #e5b842',
    paddingLeft: '12px'
  },
  catBlock: {
    padding: '24px',
    height: '100%'
  },
  catTitle: {
    fontSize: '1.1rem',
    color: '#e5b842',
    fontWeight: '700',
    marginBottom: '18px',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    paddingBottom: '8px'
  },
  listWrapper: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  resItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  resHeader: {
    display: 'flex',
    alignItems: 'center'
  },
  resLink: {
    color: '#ffffff',
    fontSize: '0.95rem',
    fontWeight: '600',
    textDecoration: 'none',
    transition: 'color 0.2s',
    ':hover': {
      color: '#e5b842'
    }
  },
  resDesc: {
    color: '#94a3b8',
    fontSize: '0.85rem',
    lineHeight: '1.5'
  },
  alertSuccess: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid #10b981',
    color: '#34d399',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '16px',
    fontSize: '0.85rem'
  },
  alertError: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid #ef4444',
    color: '#f87171',
    padding: '12px',
    borderRadius: '6px',
    marginBottom: '16px',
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
  }
};
