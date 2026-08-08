import React, { useState } from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

function ContactPage({ user }) {
  const [form, setForm] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(''); // 'success' or 'error'

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.uid || 'guest',
          userName: form.name,
          userEmail: form.email,
          phone: form.phone,
          message: form.message,
          type: 'Contact'
        })
      });

      if (response.ok) {
        setStatus('success');
        setForm({
          name: user?.displayName || '',
          email: user?.email || '',
          phone: '',
          message: ''
        });
      } else {
        setStatus('error');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '80vh', padding: '60px 0' }}>
      <div className="container">
        {/* Banner */}
        <div className="glass-panel" style={{
          padding: '40px 30px',
          background: 'var(--color-bg-card)',
          border: '1.5px solid var(--color-border)',
          textAlign: 'center',
          marginBottom: '40px',
          boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)'
        }}>
          <h1 style={{ fontSize: '32px', color: 'var(--color-text-main)', fontWeight: '800' }}>
            Contact <span className="text-gradient">Travel Agency Operations</span>
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', marginTop: '8px', maxWidth: '600px', margin: '8px auto 0 auto', fontWeight: '500', lineHeight: '1.6' }}>
            Have questions about group booking sizes, custom flight legs, or booking confirmation details? Message our operations deck directly.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '40px',
          alignItems: 'start'
        }} className="contact-grid">
          
          {/* Details Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            <div className="glass-panel" style={{ 
              padding: '30px', 
              background: 'var(--color-bg-card)', 
              border: '1.5px solid var(--color-border)', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '24px',
              boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)'
            }}>
              <h2 style={{ color: 'var(--color-text-main)', fontSize: '20px', fontWeight: '700' }}>Office Headquarters</h2>
              
              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'rgba(255,111,63,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-primary)',
                  flexShrink: 0
                }}>
                  <FaPhoneAlt size={14} />
                </div>
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '600' }}>Call Operations</span>
                  <a href="tel:+1800123456" style={{ fontSize: '16px', color: 'var(--color-text-main)', fontWeight: '600' }}>+1 (800) 123 456</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'rgba(6,182,212,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-accent-teal)',
                  flexShrink: 0
                }}>
                  <FaEnvelope size={14} />
                </div>
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '600' }}>Email Support</span>
                   <a href="mailto:support@travelagency.com" style={{ fontSize: '16px', color: 'var(--color-text-main)', fontWeight: '600' }}>support@travelagency.com</a>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '12px',
                  background: 'rgba(251,191,36,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-accent-yellow)',
                  flexShrink: 0
                }}>
                  <FaMapMarkerAlt size={14} />
                </div>
                <div>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '600' }}>Main Address</span>
                  <span style={{ fontSize: '16px', color: 'var(--color-text-main)', fontWeight: '600' }}>100 Travel Street, New York, NY</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div style={{ flexGrow: 1 }}>
            <div className="glass-panel" style={{ 
              padding: '30px', 
              background: 'var(--color-bg-card)', 
              border: '1.5px solid var(--color-border)',
              boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)'
            }}>
              <h2 style={{ color: 'var(--color-text-main)', fontSize: '20px', fontWeight: '700', marginBottom: '16px' }}>Send a Message</h2>

              {status === 'success' ? (
                <div style={{ textAlign: 'center', padding: '30px 0', color: '#10B981' }}>
                  <FaCheckCircle size={44} style={{ marginBottom: '12px' }} />
                  <h3 style={{ color: 'var(--color-text-main)', fontSize: '18px', marginBottom: '4px' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Thank you. Our operations center will email you in 24 hours.</p>
                  <button onClick={() => setStatus('')} className="btn btn-secondary" style={{ marginTop: '20px', padding: '6px 16px', fontSize: '12px' }}>Send Another</button>
                </div>
              ) : status === 'error' ? (
                <div style={{ textAlign: 'center', padding: '30px 0', color: '#EF4444' }}>
                  <FaExclamationCircle size={44} style={{ marginBottom: '12px' }} />
                  <h3 style={{ color: 'var(--color-text-main)', fontSize: '18px', marginBottom: '4px' }}>Submission Failed</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Connection error. Please check backend connection.</p>
                  <button onClick={() => setStatus('')} className="btn btn-secondary" style={{ marginTop: '20px', padding: '6px 16px', fontSize: '12px' }}>Try Again</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="contact-form-row">
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Your Name</label>
                      <input type="text" required placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Email Address</label>
                      <input type="email" required placeholder="john@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} />
                    </div>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Phone Number (Optional)</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Message / Details</label>
                    <textarea required placeholder="How can we help you plan your journey?" rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={textareaStyle} />
                  </div>
                  <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '14px', borderRadius: '10px' }}>
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .contact-grid {
          grid-template-columns: 1fr;
        }
        .contact-form-row {
          grid-template-columns: 1fr !important;
        }
        .contact-grid input::placeholder, .contact-grid textarea::placeholder {
          color: #94A3B8 !important;
          opacity: 1;
        }
        .contact-grid input:focus, .contact-grid textarea:focus {
          border-color: var(--color-primary) !important;
          box-shadow: 0 0 0 3px rgba(233, 96, 62, 0.1) !important;
          background-color: #FFFFFF !important;
        }
        @media (min-width: 768px) {
          .contact-form-row {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 0.8fr 1.2fr !important;
          }
        }
      `}</style>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  background: '#FFFFFF',
  border: '1.5px solid rgba(15, 23, 42, 0.08)',
  borderRadius: '10px',
  padding: '12px 16px',
  color: 'var(--color-text-main)',
  outline: 'none',
  fontSize: '14px',
  transition: 'var(--transition-smooth)'
};

const textareaStyle = {
  ...inputStyle,
  resize: 'none',
  fontFamily: 'inherit'
};

export default ContactPage;
