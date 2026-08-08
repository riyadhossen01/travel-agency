import React, { useState } from 'react';
import { FaPassport, FaCheckCircle, FaExclamationCircle, FaInfoCircle } from 'react-icons/fa';

const VISA_INFO = {
  france: {
    title: 'France (Schengen Visa)',
    duration: '10 - 15 Working Days',
    price: '$120 Official Fee',
    documents: [
      'Original Passport with at least 6 months validity',
      'Completed Schengen Visa application form',
      'Two recent passport-size photographs (white background)',
      'Proof of travel details (round-trip flight reservation)',
      'Proof of accommodation (hotel block vouchers)',
      'Travel Health Insurance covering at least €30,000',
      'Last 3 months personal bank statements'
    ]
  },
  japan: {
    title: 'Japan Tourist Visa',
    duration: '5 - 7 Working Days',
    price: '$30 Official Fee',
    documents: [
      'Original Passport with blank pages',
      'Completed Visa Application form with photograph attached',
      'Detailed Daily Itinerary outline (Schedule of stay)',
      'Official Hotel Confirmation voucher',
      'Last 3 months bank statements showing sufficient funds',
      'Company No-Objection Certificate (NOC) or student card copy'
    ]
  },
  canada: {
    title: 'Canada Temporary Resident Visa (TRV) / eTA',
    duration: '15 - 30 Working Days',
    price: '$100 CAD Fee',
    documents: [
      'Scanned copy of passport info page (and physical passport later if requested)',
      'Application for Visitor Visa (IMM 5257) filled online',
      'Family Information Form (IMM 5645)',
      'Digital photograph (frame specifications apply)',
      'Proof of financial support (statements, property papers)',
      'Purpose of travel documentation (letter of explanation)'
    ]
  },
  jordan: {
    title: 'Jordan Visa on Arrival / Jordan Pass',
    duration: 'Instant / Online purchase',
    price: '$56 - $99 USD',
    documents: [
      'Original Passport with at least 6 months validity',
      'Return flight ticket confirmation',
      'Hotel reservation proof',
      'Highly Recommended: Jordan Pass purchased online before departure (waives visa fee if staying 3+ nights)'
    ]
  }
};

function VisaPage({ user }) {
  const [selectedDest, setSelectedDest] = useState('france');
  const [inquiryStatus, setInquiryStatus] = useState('');
  const [inquiryLoading, setInquiryLoading] = useState(false);
  const [form, setForm] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    passportCountry: 'United States',
    notes: ''
  });

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    setInquiryLoading(true);
    setInquiryStatus('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.uid || 'guest',
          userName: form.name,
          userEmail: form.email,
          phone: form.phone,
          fromDestination: form.passportCountry,
          toDestination: VISA_INFO[selectedDest].title,
          message: `Visa Assistance Request. Notes: ${form.notes}`,
          type: 'Contact'
        })
      });

      if (response.ok) {
        setInquiryStatus('success');
        setForm({
          name: user?.displayName || '',
          email: user?.email || '',
          phone: '',
          passportCountry: 'United States',
          notes: ''
        });
      } else {
        setInquiryStatus('error');
      }
    } catch (err) {
      console.error(err);
      setInquiryStatus('error');
    } finally {
      setInquiryLoading(false);
    }
  };

  const selectedInfo = VISA_INFO[selectedDest];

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
            Visa Assistance & <span className="text-gradient">Filing Support</span>
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', marginTop: '8px', maxWidth: '600px', margin: '8px auto 0 auto', fontWeight: '500', lineHeight: '1.6' }}>
            Complete document pre-checking, online form fills, and priority appointment booking support to ensure your application gets approved.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '40px'
        }} className="visa-page-grid">
          
          {/* Left Column: Selector & Requirements */}
          <div style={{ flexGrow: 1 }}>
            <div className="glass-panel" style={{ 
              padding: '30px', 
              background: 'var(--color-bg-card)', 
              border: '1.5px solid var(--color-border)',
              boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)'
            }}>
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', color: 'var(--color-text-main)', opacity: '0.8', fontSize: '13px', fontWeight: '700', marginBottom: '8px' }}>
                  Select Destination Country
                </label>
                <select
                  value={selectedDest}
                  onChange={(e) => setSelectedDest(e.target.value)}
                  style={{
                    width: '100%',
                    background: '#FFF',
                    border: '1.5px solid rgba(15, 23, 42, 0.08)',
                    borderRadius: '10px',
                    padding: '12px 16px',
                    color: 'var(--color-text-main)',
                    fontSize: '15px',
                    outline: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(15, 23, 42, 0.01)',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <option value="france">France (Schengen Visa)</option>
                  <option value="japan">Japan (Tourist Visa)</option>
                  <option value="canada">Canada (Visitor Visa)</option>
                  <option value="jordan">Jordan (Visa on Arrival/Pass)</option>
                </select>
              </div>

              {selectedInfo && (
                <div>
                  <h2 style={{ color: 'var(--color-text-main)', fontSize: '22px', fontWeight: '700', borderBottom: '1.5px solid rgba(15, 23, 42, 0.06)', paddingBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FaPassport color="var(--color-primary)" />
                    {selectedInfo.title} Requirements
                  </h2>

                  {/* Summary badges */}
                  <div style={{ display: 'flex', gap: '16px', margin: '20px 0' }}>
                    <div style={{ background: 'rgba(15, 23, 42, 0.02)', padding: '10px 16px', borderRadius: '10px', border: '1.5px solid rgba(15, 23, 42, 0.04)' }}>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '600' }}>Processing Duration</span>
                      <strong style={{ color: 'var(--color-text-main)', fontSize: '14px' }}>{selectedInfo.duration}</strong>
                    </div>
                    <div style={{ background: 'rgba(15, 23, 42, 0.02)', padding: '10px 16px', borderRadius: '10px', border: '1.5px solid rgba(15, 23, 42, 0.04)' }}>
                      <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '600' }}>Visa Fee Estimate</span>
                      <strong style={{ color: 'var(--color-primary)', fontSize: '14px' }}>{selectedInfo.price}</strong>
                    </div>
                  </div>

                  <h3 style={{ color: 'var(--color-text-main)', fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>Required Documents:</h3>
                  <ul style={{ listStyleType: 'none', paddingLeft: '0', display: 'flex', flexDirection: 'column', gap: '12px', color: 'var(--color-text-main)', opacity: '0.9', fontSize: '14px' }}>
                    {selectedInfo.documents.map((doc, idx) => (
                      <li key={idx} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', lineHeight: '1.5' }}>
                        <FaCheckCircle color="var(--color-primary)" style={{ flexShrink: 0, marginTop: '3px' }} />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ 
                    marginTop: '24px', 
                    display: 'flex', 
                    gap: '10px', 
                    background: 'rgba(14, 165, 233, 0.05)', 
                    border: '1.5px solid rgba(14, 165, 233, 0.15)', 
                    padding: '14px', 
                    borderRadius: '10px', 
                    fontSize: '13px', 
                    color: '#0369A1', 
                    lineHeight: '1.5',
                    fontWeight: '500'
                  }}>
                    <FaInfoCircle size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--color-accent-teal)' }} />
                    <span>Documents are subject to embassy updates. Wizfair provides full assistance formatting your daily itineraries and hotel booking reservations to optimize confirmation rates.</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Contact/Request Form */}
          <div style={{ width: '100%' }} className="visa-form-width">
            <div className="glass-panel" style={{ 
              padding: '30px', 
              background: 'var(--color-bg-card)', 
              border: '1.5px solid var(--color-border)',
              boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)'
            }}>
              <h2 style={{ color: 'var(--color-text-main)', fontSize: '20px', fontWeight: '700', marginBottom: '4px' }}>Request Visa Assistance</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginBottom: '24px', fontWeight: '500' }}>
                Fill out the request and our processing specialists will get back to you with rates and appointment details.
              </p>

              {inquiryStatus === 'success' ? (
                <div style={{ textAlign: 'center', padding: '30px 0', color: '#10B981' }}>
                  <FaCheckCircle size={44} style={{ marginBottom: '12px' }} />
                  <h3 style={{ color: 'var(--color-text-main)', fontSize: '18px', marginBottom: '4px' }}>Application Logged!</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>A travel counselor will reach out to you within 24 hours.</p>
                  <button onClick={() => setInquiryStatus('')} className="btn btn-secondary" style={{ marginTop: '20px', padding: '6px 16px', fontSize: '12px' }}>New Request</button>
                </div>
              ) : inquiryStatus === 'error' ? (
                <div style={{ textAlign: 'center', padding: '30px 0', color: '#EF4444' }}>
                  <FaExclamationCircle size={44} style={{ marginBottom: '12px' }} />
                  <h3 style={{ color: 'var(--color-text-main)', fontSize: '18px', marginBottom: '4px' }}>Submission Failed</h3>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Error connecting to server. Please try again.</p>
                  <button onClick={() => setInquiryStatus('')} className="btn btn-secondary" style={{ marginTop: '20px', padding: '6px 16px', fontSize: '12px' }}>Try Again</button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Your Full Name</label>
                    <input type="text" required placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Your Email</label>
                    <input type="email" required placeholder="john@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Phone Number</label>
                    <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Passport Country (Citizenship)</label>
                    <input type="text" placeholder="e.g. United States" value={form.passportCountry} onChange={(e) => setForm({ ...form, passportCountry: e.target.value })} style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-main)', opacity: '0.8', marginBottom: '8px', fontWeight: '700' }}>Additional Information / Special Notes</label>
                    <textarea placeholder="e.g. traveling for business, family group of 4, passport expiring soon..." rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} style={textareaStyle} />
                  </div>
                  <button type="submit" disabled={inquiryLoading} className="btn btn-primary" style={{ width: '100%', padding: '14px', borderRadius: '10px' }}>
                    {inquiryLoading ? 'Submitting...' : 'Submit Visa Request'}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
      
      <style>{`
        .visa-page-grid {
          grid-template-columns: 1fr;
        }
        .visa-form-width {
          max-width: 100%;
        }
        .visa-page-grid select option {
          color: #0F172A;
          background-color: #FFFFFF;
        }
        .visa-page-grid input::placeholder, .visa-page-grid textarea::placeholder {
          color: #94A3B8 !important;
          opacity: 1;
        }
        .visa-page-grid input:focus, .visa-page-grid textarea:focus, .visa-page-grid select:focus {
          border-color: var(--color-primary) !important;
          box-shadow: 0 0 0 3px rgba(233, 96, 62, 0.1) !important;
          background-color: #FFFFFF !important;
        }
        @media (min-width: 992px) {
          .visa-page-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
          .visa-form-width {
            max-width: 480px !important;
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

export default VisaPage;
