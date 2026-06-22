import React, { useState, useEffect } from 'react';
import { API_BASE } from '../config';

export default function ExperienceList() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Active filters
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterBranch, setFilterBranch] = useState('All');
  const [filterDifficulty, setFilterDifficulty] = useState('All');

  // Selected experience for detailed modal
  const [selectedExp, setSelectedExp] = useState(null);

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = () => {
    setLoading(true);
    fetch(`${API_BASE}/api/experiences`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch experiences');
        return res.json();
      })
      .then(data => {
        setExperiences(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
      });
  };

  // Unique branches from data for dynamic filters
  const branchesList = ['All', 'Computer Science', 'Information Technology', 'Electronics', 'Mechanical Engineering', 'Chemical Engineering'];

  // Filter logic
  const filteredExperiences = experiences.filter(exp => {
    const matchCategory = filterCategory === 'All' || exp.category === filterCategory;
    
    // Support partial match for branch (e.g. "Computer" matches "Computer Science")
    const matchBranch = filterBranch === 'All' || 
      exp.branch.toLowerCase().includes(filterBranch.toLowerCase()) ||
      filterBranch.toLowerCase().includes(exp.branch.toLowerCase());

    const matchDifficulty = filterDifficulty === 'All' || exp.difficulty === filterDifficulty;

    return matchCategory && matchBranch && matchDifficulty;
  });

  const triggerPDFDownload = (exp) => {
    // We open a new small window for printing, or just trigger window.print with an element
    setSelectedExp(exp);
    // Give state a fraction of a second to render, then open print dialog
    setTimeout(() => {
      window.print();
    }, 300);
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p>Loading experiences...</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={styles.container}>
      <div style={styles.header}>
        <span style={styles.tag}>COMMUNITY KNOWLEDGE</span>
        <h2 style={styles.title}>Interview Experiences</h2>
        <p style={styles.subtitle}>Real interview accounts shared by HBTU alumni to help you prepare.</p>
      </div>

      {/* Filters Section */}
      <div className="glass-panel" style={styles.filterBar}>
        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Placement Channel</label>
          <div style={styles.btnFilterGroup}>
            {['All', 'On-Campus', 'Off-Campus'].map(cat => (
              <button 
                key={cat} 
                onClick={() => setFilterCategory(cat)} 
                style={{
                  ...styles.filterBtn,
                  ...(filterCategory === cat ? styles.filterBtnActive : {})
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Branch</label>
          <div style={styles.btnFilterGroup}>
            {['All', 'Computer Science', 'Electronics'].map(b => (
              <button 
                key={b} 
                onClick={() => setFilterBranch(b === 'Computer Science' ? 'Computer' : b === 'Electronics' ? 'Electronics' : 'All')} 
                style={{
                  ...styles.filterBtn,
                  ...((filterBranch === 'All' && b === 'All') || (filterBranch === 'Computer' && b === 'Computer Science') || (filterBranch === 'Electronics' && b === 'Electronics') ? styles.filterBtnActive : {})
                }}
              >
                {b === 'Computer Science' ? 'CSE' : b === 'Electronics' ? 'ECE' : b}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.filterGroup}>
          <label style={styles.filterLabel}>Difficulty</label>
          <div style={styles.btnFilterGroup}>
            {['All', 'Easy', 'Medium', 'Hard'].map(diff => (
              <button 
                key={diff} 
                onClick={() => setFilterDifficulty(diff)} 
                style={{
                  ...styles.filterBtn,
                  ...(filterDifficulty === diff ? styles.filterBtnActive : {})
                }}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid List */}
      {filteredExperiences.length === 0 ? (
        <div style={styles.emptyContainer}>
          <p>No interview experiences match your current filters.</p>
        </div>
      ) : (
        <div className="grid-3" style={{ marginTop: '24px' }}>
          {filteredExperiences.map((exp, idx) => (
            <div key={idx} className="glass-panel" style={styles.card}>
              <div style={styles.cardHeader}>
                <span style={styles.companyBadge}>{exp.company}</span>
                <span className={`badge badge-${exp.difficulty.toLowerCase()}`}>
                  {exp.difficulty}
                </span>
              </div>

              <h3 style={styles.cardTitle}>{exp.role}</h3>
              
              <div style={styles.metaText}>
                {exp.studentName} • {exp.branch} • {exp.year} • ₹{exp.package}L
              </div>

              <p style={styles.descriptionSnippet}>
                {exp.rounds && exp.rounds[0] 
                  ? `${exp.rounds[0].name} → ${exp.rounds[0].details.substring(0, 100)}...`
                  : 'No round details provided.'}
              </p>

              <div style={styles.ratingRow}>
                <span style={styles.stars}>
                  {'★'.repeat(exp.rating)}{'☆'.repeat(5 - exp.rating)}
                </span>
                <span className="badge badge-campus">{exp.category}</span>
              </div>

              <div style={styles.btnRow}>
                <button 
                  className="btn btn-secondary" 
                  style={{ flexGrow: 1, padding: '8px 12px', fontSize: '0.85rem' }}
                  onClick={() => setSelectedExp(exp)}
                >
                  Read Review
                </button>
                <button 
                  className="btn btn-outline" 
                  style={{ padding: '8px 14px', fontSize: '0.85rem', display: 'flex', gap: '4px' }}
                  onClick={() => triggerPDFDownload(exp)}
                >
                  📥 PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View Detail Modal */}
      {selectedExp && (
        <div className="modal-overlay" onClick={() => setSelectedExp(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={styles.modalContent}>
            <button className="modal-close" onClick={() => setSelectedExp(null)}>×</button>
            
            <div style={styles.modalHeader}>
              <span style={styles.modalCompany}>{selectedExp.company}</span>
              <span className={`badge badge-${selectedExp.difficulty.toLowerCase()}`} style={{ marginLeft: '12px' }}>
                {selectedExp.difficulty}
              </span>
              <span className="badge badge-campus" style={{ marginLeft: '8px' }}>{selectedExp.category}</span>
            </div>

            <h2 style={styles.modalTitle}>{selectedExp.role}</h2>
            
            <div style={styles.modalMeta}>
              <strong>Shared by:</strong> {selectedExp.studentName} ({selectedExp.branch}, Class of {selectedExp.year})<br />
              <strong>Compensation Package:</strong> ₹{selectedExp.package} LPA<br />
              <strong>Overall Experience:</strong> {'★'.repeat(selectedExp.rating)}{'☆'.repeat(5 - selectedExp.rating)}
            </div>

            <div style={styles.modalBody}>
              <h3 style={styles.modalSectionTitle}>Recruitment Rounds</h3>
              {selectedExp.rounds && selectedExp.rounds.length > 0 ? (
                selectedExp.rounds.map((r, rIdx) => (
                  <div key={rIdx} style={styles.modalRound}>
                    <h4 style={styles.modalRoundName}>{r.name}</h4>
                    <p style={styles.modalRoundDetails}>{r.details}</p>
                  </div>
                ))
              ) : (
                <p>No round details shared.</p>
              )}

              {selectedExp.tips && (
                <>
                  <h3 style={styles.modalSectionTitle}>Preparation Tips & Resources</h3>
                  <p style={styles.modalTips}>{selectedExp.tips}</p>
                </>
              )}
            </div>

            <div style={styles.modalFooter} className="no-print">
              <button 
                className="btn btn-primary" 
                style={{ padding: '8px 20px', fontSize: '0.9rem' }}
                onClick={() => window.print()}
              >
                Print / Save PDF
              </button>
              <button 
                className="btn btn-secondary" 
                style={{ padding: '8px 20px', fontSize: '0.9rem' }}
                onClick={() => setSelectedExp(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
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
  filterBar: {
    padding: '20px 24px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '24px',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  filterGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px'
  },
  filterLabel: {
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    color: '#94a3b8',
    letterSpacing: '0.05em'
  },
  btnFilterGroup: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap'
  },
  filterBtn: {
    padding: '6px 12px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 255, 255, 0.08)',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    color: '#94a3b8',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '500',
    transition: 'all 0.2s'
  },
  filterBtnActive: {
    backgroundColor: '#0a1128',
    borderColor: '#e5b842',
    color: '#e5b842',
    fontWeight: '600'
  },
  emptyContainer: {
    textAlign: 'center',
    padding: '60px 0',
    color: '#94a3b8'
  },
  card: {
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '260px'
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '14px'
  },
  companyBadge: {
    backgroundColor: '#0a1128',
    color: '#e5b842',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.8rem',
    letterSpacing: '0.02em',
    border: '1px solid rgba(229,184,66,0.15)'
  },
  cardTitle: {
    fontSize: '1.15rem',
    color: '#ffffff',
    marginBottom: '8px',
    fontWeight: '700'
  },
  metaText: {
    fontSize: '0.8rem',
    color: '#94a3b8',
    marginBottom: '14px'
  },
  descriptionSnippet: {
    fontSize: '0.85rem',
    color: '#cbd5e1',
    lineHeight: '1.5',
    marginBottom: '16px',
    flexGrow: 1
  },
  ratingRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  stars: {
    color: '#e5b842',
    fontSize: '0.9rem',
    letterSpacing: '2px'
  },
  btnRow: {
    display: 'flex',
    gap: '8px'
  },
  modalContent: {
    padding: '36px'
  },
  modalHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px'
  },
  modalCompany: {
    fontSize: '1rem',
    fontWeight: '700',
    backgroundColor: '#0a1128',
    color: '#e5b842',
    padding: '4px 12px',
    borderRadius: '4px',
    border: '1px solid rgba(229,184,66,0.2)'
  },
  modalTitle: {
    fontSize: '1.8rem',
    color: '#ffffff',
    fontWeight: '800',
    marginBottom: '12px'
  },
  modalMeta: {
    fontSize: '0.9rem',
    color: '#94a3b8',
    lineHeight: '1.7',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    paddingBottom: '16px',
    marginBottom: '20px'
  },
  modalBody: {
    color: '#cbd5e1'
  },
  modalSectionTitle: {
    fontSize: '1.15rem',
    color: '#ffffff',
    fontWeight: '600',
    marginBottom: '14px',
    marginTop: '20px',
    borderBottom: '2px solid rgba(229,184,66,0.2)',
    paddingBottom: '4px',
    display: 'inline-block'
  },
  modalRound: {
    marginBottom: '18px'
  },
  modalRoundName: {
    fontSize: '0.95rem',
    color: '#e5b842',
    fontWeight: '600',
    marginBottom: '6px'
  },
  modalRoundDetails: {
    fontSize: '0.9rem',
    lineHeight: '1.6'
  },
  modalTips: {
    fontSize: '0.9rem',
    lineHeight: '1.6',
    backgroundColor: 'rgba(10, 17, 40, 0.4)',
    padding: '14px',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.04)'
  },
  modalFooter: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    borderTop: '1px solid rgba(255,255,255,0.06)',
    paddingTop: '16px',
    marginTop: '24px'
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
