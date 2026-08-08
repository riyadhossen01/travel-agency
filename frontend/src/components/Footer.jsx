import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';

function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setStatus({ type: '', message: '' });
    setLoading(true);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: data.message || 'Thank you for subscribing!' });
        setEmail('');
      } else {
        setStatus({ type: 'error', message: data.message || 'Subscription failed.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: 'Could not connect to server.' });
    } finally {
      setLoading(false);
    }
  };

  const socialLinks = [
    { icon: <FaFacebookF size={14} />, url: 'https://facebook.com' },
    { icon: <FaTwitter size={14} />, url: 'https://twitter.com' },
    { icon: <FaInstagram size={14} />, url: 'https://instagram.com' },
    { icon: <FaLinkedinIn size={14} />, url: 'https://linkedin.com' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Featured Packages', path: '/#packages' },
    { name: 'Top Destinations', path: '/#destinations' },
    { name: 'Services Offered', path: '/#services' },
    { name: 'Privacy Policy', path: '/' },
  ];

  return (
    <footer style={{
      background: '#07090F',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '70px 0 30px 0',
      color: 'var(--color-text-muted)',
      fontFamily: 'var(--font-body)'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px',
          marginBottom: '50px'
        }}>
          {/* Col 1: About */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--color-primary) 0%, #FF8F6B 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFF',
                fontWeight: '800',
                fontSize: '13px',
                flexShrink: 0
              }}>
                TA
              </div>
              <span style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 800,
                fontSize: '20px',
                letterSpacing: '-0.5px',
                color: '#FFF'
              }}>
                Travel Agency<span style={{ color: 'var(--color-primary)' }}>.</span>
              </span>
            </Link>
            <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Travel Agency makes booking trips, processing visas, and customizing tour packages simple, beautiful, and secure.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              {socialLinks.map((s, idx) => (
                <a
                  key={idx}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFF',
                    transition: 'var(--transition-smooth)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--color-primary)';
                    e.currentTarget.style.borderColor = 'var(--color-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{ color: '#FFF', fontSize: '16px', fontWeight: '600' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', padding: 0 }}>
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.path}
                    style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--color-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{ color: '#FFF', fontSize: '16px', fontWeight: '600' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaMapMarkerAlt color="var(--color-primary)" />
                <span>100 Travel Street, New York, NY</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaPhoneAlt color="var(--color-primary)" />
                <a href="tel:+1800123456" style={{ color: 'var(--color-text-muted)' }}>+1 (800) 123 456</a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaEnvelope color="var(--color-primary)" />
                <a href="mailto:support@travelagency.com" style={{ color: 'var(--color-text-muted)' }}>support@travelagency.com</a>
              </div>
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h4 style={{ color: '#FFF', fontSize: '16px', fontWeight: '600' }}>Stay in the Loop</h4>
            <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
              Subscribe to get exclusive discount codes, flight deals, and destination guides.
            </p>
            <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '8px', position: 'relative' }}>
              <input
                type="email"
                placeholder="Your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '30px',
                  padding: '12px 16px',
                  fontSize: '13px',
                  color: '#FFF',
                  outline: 'none',
                  transition: 'var(--transition-smooth)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
              />
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{
                  padding: '10px 18px',
                  fontSize: '12px',
                  position: 'absolute',
                  right: '4px',
                  top: '4px',
                  bottom: '4px'
                }}
              >
                {loading ? '...' : 'Subscribe'}
              </button>
            </form>
            {status.message && (
              <span style={{
                fontSize: '12px',
                color: status.type === 'success' ? '#10B981' : '#EF4444',
                marginTop: '4px'
              }}>
                {status.message}
              </span>
            )}
          </div>
        </div>

        {/* Bottom copyright */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '25px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '15px',
          fontSize: '13px'
        }} className="footer-bottom">
          <p>© {new Date().getFullYear()} Wizfair Travel Agency. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="/" style={{ color: 'var(--color-text-muted)' }}>Terms of Service</a>
            <a href="/" style={{ color: 'var(--color-text-muted)' }}>Privacy Policy</a>
          </div>
        </div>
      </div>
      <style>{`
        @media (min-width: 768px) {
          .footer-bottom {
            flex-direction: row !important;
          }
        }
      `}</style>
    </footer>
  );
}

export default Footer;
