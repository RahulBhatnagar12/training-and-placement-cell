import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsDashboard from './components/StatsDashboard';
import ExperienceForm from './components/ExperienceForm';
import ExperienceList from './components/ExperienceList';
import ResourceHub from './components/ResourceHub';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showRegModal, setShowRegModal] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const handleRegisterClick = () => {
    setShowRegModal(true);
  };

  return (
    <div style={styles.appWrapper}>
      {/* Navigation Bar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onRegisterClick={handleRegisterClick} 
      />

      {/* Main Content Area */}
      <main style={styles.main}>
        {activeTab === 'home' && (
          <>
            <Hero 
              onExploreStats={() => setActiveTab('stats')} 
              onExploreExperiences={() => setActiveTab('experiences')} 
            />
            {/* HBTU Placement Cell Overview Info Panel */}
            <section style={styles.infoSection}>
              <div style={styles.container}>
                <div className="glass-panel" style={styles.infoCard}>
                  <h3 style={styles.infoTitle}>About HBTU Training & Placement Cell</h3>
                  <p style={styles.infoText}>
                    The Training and Placement Cell of Harcourt Butler Technical University, Kanpur, acts as 
                    a crucial interface between the university and recruiting organizations. The cell works 
                    relentlessly to arrange campus interviews, industrial visits, and expert lectures to groom 
                    students and prepare them for professional challenges.
                  </p>
                  <p style={styles.infoText}>
                    With a rich legacy spanning over a century, HBTU graduates have established themselves 
                    as pioneers in fields ranging from Software Engineering to Chemical and Paint Technology. 
                    Our alumni occupy leading global positions, testifying to the university's rigorous 
                    curriculum and career development initiatives.
                  </p>
                  <div style={styles.shortcutGrid}>
                    <div style={styles.shortcutItem} onClick={() => setActiveTab('share')}>
                      <span style={styles.shortcutIcon}>📝</span>
                      <div>
                        <h4 style={styles.shortcutHeader}>Senior Interview Form</h4>
                        <p style={styles.shortcutSub}>Provide review of your recruitment rounds.</p>
                      </div>
                    </div>
                    <div style={styles.shortcutItem} onClick={() => setActiveTab('resources')}>
                      <span style={styles.shortcutIcon}>📚</span>
                      <div>
                        <h4 style={styles.shortcutHeader}>Preparation Materials</h4>
                        <p style={styles.shortcutSub}>Access DSA, Web Dev and core subjects resources.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeTab === 'stats' && <StatsDashboard />}
        
        {activeTab === 'share' && (
          <ExperienceForm 
            onSubmitSuccess={() => {
              triggerToast('Interview experience shared successfully!');
              setActiveTab('experiences');
            }} 
          />
        )}
        
        {activeTab === 'experiences' && <ExperienceList />}
        
        {activeTab === 'resources' && <ResourceHub />}
        
        {activeTab === 'contact' && <ContactUs />}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Registration Info Modal */}
      {showRegModal && (
        <div className="modal-overlay" onClick={() => setShowRegModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={styles.modalContent}>
            <button className="modal-close" onClick={() => setShowRegModal(false)}>×</button>
            <h3 style={styles.modalTitle}>Placement Registration (2024 - 2025)</h3>
            <p style={styles.modalText}>
              All final year HBTU students eligible for the placement cycle must register through the 
              official University ERP portal.
            </p>
            <div style={styles.modalAlert}>
              📢 <strong>Registration Link:</strong> Active registration forms are sent to your student 
              email IDs directly by the T&P Cell Coordinators.
            </div>
            <p style={styles.modalText}>
              If you have not received your registration credentials or encounter issues with ERP login, 
              please visit the T&P office or send a support message through the **Contact Us** tab.
            </p>
            <div style={styles.modalButtons}>
              <button 
                className="btn btn-primary" 
                onClick={() => {
                  setShowRegModal(false);
                  setActiveTab('contact');
                }}
              >
                Go to Contact Us
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => setShowRegModal(false)}
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast notifications */}
      {toastMessage && (
        <div className="toast animate-fade-in">
          <span>🔔</span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

const styles = {
  appWrapper: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
    backgroundColor: '#0a1128'
  },
  main: {
    flexGrow: 1
  },
  infoSection: {
    padding: '0 24px 80px 24px'
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto'
  },
  infoCard: {
    padding: '40px 48px'
  },
  infoTitle: {
    fontSize: '1.8rem',
    color: '#ffffff',
    marginBottom: '20px',
    borderLeft: '4px solid #e5b842',
    paddingLeft: '16px'
  },
  infoText: {
    color: '#cbd5e1',
    lineHeight: '1.8',
    fontSize: '1.05rem',
    marginBottom: '16px'
  },
  shortcutGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '20px',
    marginTop: '36px'
  },
  shortcutItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '20px',
    backgroundColor: 'rgba(10, 17, 40, 0.4)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '12px',
    cursor: 'pointer',
    transition: 'all 0.2s',
    ':hover': {
      borderColor: '#e5b842',
      transform: 'translateY(-2px)'
    }
  },
  shortcutIcon: {
    fontSize: '2rem'
  },
  shortcutHeader: {
    fontSize: '1rem',
    color: '#ffffff',
    fontWeight: '700',
    margin: 0
  },
  shortcutSub: {
    fontSize: '0.8rem',
    color: '#94a3b8',
    margin: '4px 0 0 0'
  },
  modalContent: {
    padding: '36px',
    maxWidth: '500px'
  },
  modalTitle: {
    fontSize: '1.4rem',
    color: '#ffffff',
    fontWeight: '700',
    marginBottom: '16px',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    paddingBottom: '10px'
  },
  modalText: {
    color: '#cbd5e1',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    marginBottom: '16px'
  },
  modalAlert: {
    backgroundColor: 'rgba(229,184,66,0.08)',
    border: '1px solid #e5b842',
    color: '#e5b842',
    padding: '14px',
    borderRadius: '6px',
    fontSize: '0.9rem',
    marginBottom: '16px',
    lineHeight: '1.5'
  },
  modalButtons: {
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '12px',
    marginTop: '24px'
  }
};
