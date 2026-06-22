import React, { useState } from 'react';
import { API_BASE } from '../config';

export default function ExperienceForm({ onSubmitSuccess }) {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    branch: 'Computer Science',
    year: new Date().getFullYear(),
    company: '',
    role: '',
    package: '',
    difficulty: 'Medium',
    category: 'On-Campus',
    rating: 5,
    tips: ''
  });

  const [rounds, setRounds] = useState([
    { name: 'Round 1: Online Assessment', details: '' }
  ]);

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const branches = [
    'Computer Science',
    'Information Technology',
    'Electronics',
    'Chemical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Electrical Engineering',
    'Leather Technology',
    'Food Technology',
    'Paint Technology',
    'Plastic Technology',
    'Bio-Chemical Engineering'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRoundChange = (idx, field, val) => {
    const newRounds = [...rounds];
    newRounds[idx][field] = val;
    setRounds(newRounds);
  };

  const addRound = () => {
    setRounds([...rounds, { name: `Round ${rounds.length + 1}: `, details: '' }]);
  };

  const removeRound = (idx) => {
    if (rounds.length === 1) return;
    const newRounds = rounds.filter((_, i) => i !== idx);
    setRounds(newRounds);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSuccess(false);

    // Basic Validation
    if (!formData.studentName || !formData.email || !formData.company || !formData.role || !formData.package) {
      setError('Please fill in all required fields.');
      setSubmitting(false);
      return;
    }

    const payload = {
      ...formData,
      rounds: rounds.filter((r) => r.details.trim() !== '')
    };

    try {
      const res = await fetch(`${API_BASE}/api/experiences`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error('Failed to submit interview experience.');
      }

      setSuccess(true);
      setFormData({
        studentName: '',
        email: '',
        branch: 'Computer Science',
        year: new Date().getFullYear(),
        company: '',
        role: '',
        package: '',
        difficulty: 'Medium',
        category: 'On-Campus',
        rating: 5,
        tips: ''
      });
      setRounds([{ name: 'Round 1: Online Assessment', details: '' }]);

      // Notify parent to refresh experiences feed
      if (onSubmitSuccess) {
        onSubmitSuccess();
      }
    } catch (err) {
      setError(err.message || 'An error occurred during submission.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="animate-fade-in" style={styles.container}>
      <div style={styles.header}>
        <span style={styles.communityTag}>COMMUNITY INSIGHTS</span>
        <h2 style={styles.title}>Share Your Interview Experience</h2>
        <p style={styles.subtitle}>Help your juniors crack their dream jobs by detailing your placement journey.</p>
      </div>

      <div className="glass-panel" style={styles.formCard}>
        {success && (
          <div style={styles.successAlert}>
            🎉 <strong>Thank you, Senior!</strong> Your interview experience has been shared successfully with the T&P Cell database.
          </div>
        )}

        {error && (
          <div style={styles.errorAlert}>
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div className="form-group" style={styles.col}>
              <label className="form-label">Your Name <span className="required">*</span></label>
              <input
                type="text"
                name="studentName"
                className="form-control"
                placeholder="e.g. Rahul Sharma"
                value={formData.studentName}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group" style={styles.col}>
              <label className="form-label">Official Email ID <span className="required">*</span></label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="e.g. yourname.cse24@hbtu.ac.in"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div style={styles.row}>
            <div className="form-group" style={styles.col}>
              <label className="form-label">Branch / Department <span className="required">*</span></label>
              <select
                name="branch"
                className="form-control"
                value={formData.branch}
                onChange={handleInputChange}
                required
              >
                {branches.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="form-group" style={styles.col}>
              <label className="form-label">Graduation Year <span className="required">*</span></label>
              <input
                type="number"
                name="year"
                className="form-control"
                min="2020"
                max="2030"
                value={formData.year}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <hr style={styles.divider} />

          <div style={styles.row}>
            <div className="form-group" style={styles.col}>
              <label className="form-label">Company Name <span className="required">*</span></label>
              <input
                type="text"
                name="company"
                className="form-control"
                placeholder="e.g. Amazon, TCS, Infosys"
                value={formData.company}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group" style={styles.col}>
              <label className="form-label">Job Profile / Designation <span className="required">*</span></label>
              <input
                type="text"
                name="role"
                className="form-control"
                placeholder="e.g. SDE-1, System Engineer"
                value={formData.role}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div style={styles.row}>
            <div className="form-group" style={styles.col}>
              <label className="form-label">CTC Offered (in LPA) <span className="required">*</span></label>
              <input
                type="number"
                step="0.1"
                name="package"
                className="form-control"
                placeholder="e.g. 18.0"
                value={formData.package}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group" style={styles.col}>
              <label className="form-label">Placement Channel <span className="required">*</span></label>
              <select
                name="category"
                className="form-control"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="On-Campus">On-Campus</option>
                <option value="Off-Campus">Off-Campus</option>
              </select>
            </div>
          </div>

          <div style={styles.row}>
            <div className="form-group" style={styles.col}>
              <label className="form-label">Interview Difficulty <span className="required">*</span></label>
              <select
                name="difficulty"
                className="form-control"
                value={formData.difficulty}
                onChange={handleInputChange}
                required
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>

            <div className="form-group" style={styles.col}>
              <label className="form-label">Overall Rating (1-5 Stars)</label>
              <select
                name="rating"
                className="form-control"
                value={formData.rating}
                onChange={handleInputChange}
              >
                <option value="5">⭐⭐⭐⭐⭐ (Excellent)</option>
                <option value="4">⭐⭐⭐⭐ (Good)</option>
                <option value="3">⭐⭐⭐ (Average)</option>
                <option value="2">⭐⭐ (Fair)</option>
                <option value="1">⭐ (Poor)</option>
              </select>
            </div>
          </div>

          <hr style={styles.divider} />

          {/* Dynamic Rounds */}
          <div style={styles.roundsHeader}>
            <h3 style={styles.subTitle}>Interview Rounds & Recruitment Flow</h3>
            <button type="button" style={styles.addRoundBtn} onClick={addRound}>
              + Add Round
            </button>
          </div>

          {rounds.map((round, idx) => (
            <div key={idx} style={styles.roundCard}>
              <div style={styles.roundCardHeader}>
                <input
                  type="text"
                  className="form-control"
                  style={styles.roundNameInput}
                  value={round.name}
                  onChange={(e) => handleRoundChange(idx, 'name', e.target.value)}
                  placeholder="e.g. Round 1: Online Assessment"
                  required
                />
                {rounds.length > 1 && (
                  <button
                    type="button"
                    style={styles.removeRoundBtn}
                    onClick={() => removeRound(idx)}
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="form-group" style={{ margin: 0 }}>
                <textarea
                  className="form-control"
                  rows="3"
                  style={{ resize: 'vertical' }}
                  placeholder="Detail the questions asked, topics covered, and difficulty of this specific round..."
                  value={round.details}
                  onChange={(e) => handleRoundChange(idx, 'details', e.target.value)}
                  required
                ></textarea>
              </div>
            </div>
          ))}

          <hr style={styles.divider} />

          <div className="form-group">
            <label className="form-label">Preparation Tips & Recommended Resources</label>
            <textarea
              name="tips"
              className="form-control"
              rows="4"
              style={{ resize: 'vertical' }}
              placeholder="What subjects, coding platforms, or books did you prepare from? Any final advice for juniors?"
              value={formData.tips}
              onChange={handleInputChange}
            ></textarea>
          </div>

          <div style={styles.submitWrapper}>
            <button type="submit" className="btn btn-primary" style={styles.submitBtn} disabled={submitting}>
              {submitting ? 'Sharing Experience...' : 'Share Experience with T&P'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '850px',
    margin: '0 auto',
    padding: '40px 24px 80px 24px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px'
  },
  communityTag: {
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
  formCard: {
    padding: '36px'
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
    flex: '1 1 300px'
  },
  divider: {
    border: 'none',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    margin: '24px 0'
  },
  roundsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px'
  },
  subTitle: {
    fontSize: '1.2rem',
    color: '#ffffff',
    fontWeight: '600'
  },
  addRoundBtn: {
    padding: '6px 14px',
    backgroundColor: 'rgba(229, 184, 66, 0.1)',
    color: '#e5b842',
    border: '1px solid #e5b842',
    borderRadius: '6px',
    cursor: 'pointer',
    fontFamily: 'var(--font-heading)',
    fontWeight: '600',
    fontSize: '0.85rem',
    transition: 'all 0.2s'
  },
  roundCard: {
    background: 'rgba(10, 17, 40, 0.4)',
    border: '1px solid rgba(255,255,255,0.05)',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '16px'
  },
  roundCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px'
  },
  roundNameInput: {
    flexGrow: 1,
    padding: '8px 12px',
    fontSize: '0.9rem',
    fontWeight: '600',
    backgroundColor: '#0a1128'
  },
  removeRoundBtn: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    borderRadius: '4px',
    padding: '6px 12px',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '600'
  },
  submitWrapper: {
    marginTop: '12px'
  },
  submitBtn: {
    width: '100%',
    padding: '14px'
  },
  successAlert: {
    backgroundColor: 'rgba(16, 185, 129, 0.12)',
    border: '1px solid #10b981',
    color: '#34d399',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '24px',
    fontSize: '0.95rem'
  },
  errorAlert: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    border: '1px solid #ef4444',
    color: '#f87171',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '24px',
    fontSize: '0.95rem'
  }
};
