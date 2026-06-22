import React, { useState } from 'react';
import { API_BASE } from '../config';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Student',
    subject: '',
    message: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccess(false);
    setError('');

    if (!formData.name || !formData.email || !formData.role || !formData.subject || !formData.message) {
      setError('Please fill in all fields.');
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) throw new Error('Server error');

      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        role: 'Student',
        subject: '',
        message: ''
      });
    } catch (err) {
      setError('Could not send message. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  const contactDetails = [
    {
      icon: '📍',
      label: 'Address',
      val: 'Harcourt Butler Technical University\nNawabganj, Kanpur, Uttar Pradesh 208002'
    },
    {
      icon: '✉️',
      label: 'Email',
      val: 'placements@hbtu.ac.in\ntpc@hbtu.ac.in'
    },
    {
      icon: '📞',
      label: 'Phone',
      val: '+91-120-XXXXXXXX\n+91-XXXXXXXXXX (WhatsApp)'
    },
    {
      icon: '🕒',
      label: 'Office Hours',
      val: 'Monday to Saturday\n9:00 AM - 5:00 PM IST'
    }
  ];

  return (
    <div className="animate-fade-in" style={styles.container}>
      
      {/* Header */}
      <div style={styles.header}>
        <span style={styles.tag}>GET IN TOUCH</span>
        <h2 style={styles.title}>Contact the T&P Cell</h2>
        <p style={styles.subtitle}>For placement queries, recruiter coordination, or student support</p>
      </div>

      <div style={styles.mainGrid}>
        
        {/* Contact Info Cards */}
        <div style={styles.infoCol}>
          {contactDetails.map((item, idx) => (
            <div key={idx} className="glass-panel" style={styles.infoCard}>
              <div style={styles.iconCircle}>{item.icon}</div>
              <div style={styles.infoDetails}>
                <h4 style={styles.infoLabel}>{item.label}</h4>
                <p style={styles.infoVal}>{item.val}</p>
              </div>
            </div>
          ))}

          {/* Social Links */}
          <div className="glass-panel" style={styles.socialCard}>
            <h4 style={styles.socialTitle}>Connect with T&P Cell</h4>
            <div style={styles.socialIconsRow}>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={styles.socialIcon} title="LinkedIn">in</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" style={styles.socialIcon} title="Instagram">ig</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" style={styles.socialIcon} title="Twitter">tw</a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" style={styles.socialIcon} title="YouTube">yt</a>
            </div>
          </div>
        </div>

        {/* Message Form */}
        <div className="glass-panel" style={styles.formPanel}>
          <h3 style={styles.formTitle}>Send a Message</h3>

          {success && (
            <div style={styles.alertSuccess}>
              ✉️ Your message was sent successfully. We will get back to you shortly!
            </div>
          )}
          {error && (
            <div style={styles.alertError}>
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.row}>
              <div className="form-group" style={styles.col}>
                <label className="form-label">Your Name <span className="required">*</span></label>
                <input 
                  type="text" 
                  name="name"
                  className="form-control" 
                  placeholder="Full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group" style={styles.col}>
                <label className="form-label">Email <span className="required">*</span></label>
                <input 
                  type="email" 
                  name="email"
                  className="form-control" 
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">You are a <span className="required">*</span></label>
              <select 
                name="role"
                className="form-control"
                value={formData.role}
                onChange={handleInputChange}
                required
              >
                <option value="Student">Student</option>
                <option value="Recruiter">Recruiter</option>
                <option value="Alumni">Alumni</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Subject <span className="required">*</span></label>
              <input 
                type="text" 
                name="subject"
                className="form-control" 
                placeholder="How can we help?"
                value={formData.subject}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Message <span className="required">*</span></label>
              <textarea 
                name="message"
                className="form-control" 
                rows="5" 
                style={{ resize: 'vertical' }}
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleInputChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={submitting}>
              {submitting ? 'Sending Message...' : 'Send Message'}
            </button>
          </form>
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
  mainGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr',
    gap: '32px',
    '@media(min-width: 992px)': {
      gridTemplateColumns: '1fr 1.3fr'
    }
  },
  infoCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  infoCard: {
    padding: '20px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  iconCircle: {
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    backgroundColor: '#0a1128',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.4rem',
    border: '1px solid rgba(255, 255, 255, 0.06)'
  },
  infoDetails: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  infoLabel: {
    fontSize: '0.9rem',
    color: '#e5b842',
    fontWeight: '700'
  },
  infoVal: {
    fontSize: '0.85rem',
    color: '#cbd5e1',
    whiteSpace: 'pre-line',
    lineHeight: '1.5'
  },
  socialCard: {
    padding: '20px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
    alignItems: 'center'
  },
  socialTitle: {
    fontSize: '0.95rem',
    color: '#ffffff',
    fontWeight: '700'
  },
  socialIconsRow: {
    display: 'flex',
    gap: '14px'
  },
  socialIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    backgroundColor: '#0a1128',
    color: '#e5b842',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.9rem',
    fontWeight: '700',
    textDecoration: 'none',
    border: '1px solid rgba(229,184,66,0.2)',
    transition: 'all 0.2s',
    ':hover': {
      backgroundColor: '#e5b842',
      color: '#0a1128',
      transform: 'translateY(-2px)'
    }
  },
  formPanel: {
    padding: '32px'
  },
  formTitle: {
    fontSize: '1.25rem',
    color: '#ffffff',
    fontWeight: '700',
    marginBottom: '20px',
    borderLeft: '4px solid #e5b842',
    paddingLeft: '12px'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  row: {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap'
  },
  col: {
    flex: '1 1 200px'
  },
  submitBtn: {
    marginTop: '12px'
  },
  alertSuccess: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid #10b981',
    color: '#34d399',
    padding: '14px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '0.9rem'
  },
  alertError: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    border: '1px solid #ef4444',
    color: '#f87171',
    padding: '14px',
    borderRadius: '8px',
    marginBottom: '20px',
    fontSize: '0.9rem'
  }
};
