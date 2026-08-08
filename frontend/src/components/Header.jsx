import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { signOut, auth } from '../firebase';
import { FaPhoneAlt, FaBars, FaTimes, FaUser, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';

function Header({ user, openAuth }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Packages', path: '/packages' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Services', path: '/services' },
    { name: 'Visa Support', path: '/visa-support' },
    { name: 'Contact', path: '/contact' }
  ];

  const handleLinkClick = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        background: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(15, 23, 42, 0.06)',
        padding: '16px 0',
        transition: 'var(--transition-smooth)'
      }}>
        <div className="container" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '24px'
        }}>
          {/* Logo */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }} className="logo-group">
            <div className="logo-badge" style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: '#0B0F19',
              border: '2px solid var(--color-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(255, 111, 63, 0.3)',
              flexShrink: 0,
              overflow: 'hidden'
            }}>
              <img src="/favicon.svg" alt="Travel Agency Logo" style={{ width: '24px', height: '24px' }} />
            </div>
            <span className="logo-text" style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '25px',
              letterSpacing: '-0.5px'
            }}>
              Travel Agency<span style={{ color: 'var(--color-primary)' }}>.</span>
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav style={{ display: 'none', gap: '28px', alignItems: 'center', margin: '0 auto' }} className="desktop-nav">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.path)}
                className={`nav-item ${isActive(link.path) ? 'active-nav' : ''}`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* Desktop Action Area */}
          <div style={{ display: 'none', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }} className="desktop-actions">
            <a href="tel:+1800123456" className="phone-link">
              <FaPhoneAlt size={11} color="var(--color-primary)" style={{ transition: 'var(--transition-smooth)' }} />
              +1 (800) 123 456
            </a>

            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Link to="/dashboard" className="btn btn-secondary" style={{ padding: '6px 14px', fontSize: '13px' }}>
                  <FaTachometerAlt size={12} />
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn btn-primary" style={{ padding: '6px 14px', fontSize: '13px' }}>
                  <FaSignOutAlt size={12} />
                  Logout
                </button>
              </div>
            ) : (
              <button onClick={() => openAuth('login')} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '13px' }}>
                <FaUser size={12} />
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-text-main)',
              cursor: 'pointer',
              padding: '4px'
            }}
            className="mobile-toggle"
          >
            {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        <style>{`
          .logo-group {
            position: relative;
            text-decoration: none;
          }
          .logo-badge {
            transition: transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
            animation: pulse-ring 2s infinite;
          }
          @keyframes pulse-ring {
            0% {
              box-shadow: 0 0 0 0 rgba(245, 52, 3, 0.4);
            }
            70% {
              box-shadow: 0 0 0 8px rgba(245, 52, 3, 0);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(245, 52, 3, 0);
            }
          }
          .logo-group:hover .logo-badge {
            transform: rotate(360deg) scale(1.1);
          }
          .logo-text {
            color: var(--color-text-main);
            transition: color 0.4s ease;
          }
          .logo-group:hover .logo-text {
            color: var(--color-primary) !important;
          }
          
          .nav-item {
            background: none;
            border: none;
            color: var(--color-text-muted);
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition-smooth);
            padding: 6px 0;
            border-bottom: 2px solid transparent;
            position: relative;
          }
          .nav-item::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 2px;
            background-color: var(--color-primary);
            transform: scaleX(0);
            transform-origin: right;
            transition: transform 0.3s ease;
          }
          .nav-item:hover, .nav-item.active-nav {
            color: var(--color-primary) !important;
          }
          .nav-item:hover::after, .nav-item.active-nav::after {
            transform: scaleX(1);
            transform-origin: left;
          }
          
          .phone-link {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 14px;
            color: var(--color-text-muted);
            font-weight: 600;
            transition: var(--transition-smooth);
          }
          .phone-link:hover {
            color: var(--color-primary) !important;
          }
          .phone-link:hover svg {
            fill: var(--color-primary) !important;
          }

          @media (min-width: 1024px) {
            .desktop-nav {
              display: flex !important;
              margin: 0 auto !important;
            }
            .desktop-actions {
              display: flex !important;
            }
            .mobile-toggle {
              display: none !important;
            }
          }
        `}</style>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '70px',
          left: 0,
          right: 0,
          bottom: 0,
          background: '#FFFFFF',
          zIndex: 1001,
          padding: '32px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          borderTop: '1px solid rgba(15, 23, 42, 0.06)',
          overflowY: 'auto'
        }}>
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleLinkClick(link.path)}
              style={{
                background: 'none',
                border: 'none',
                color: isActive(link.path) ? 'var(--color-primary)' : 'var(--color-text-main)',
                fontSize: '18px',
                fontWeight: '600',
                textAlign: 'left',
                padding: '12px 0',
                borderBottom: '1px solid rgba(15,23,42,0.06)',
                cursor: 'pointer'
              }}
            >
              {link.name}
            </button>
          ))}

          <a href="tel:+1800123456" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '16px',
            color: 'var(--color-text-muted)',
            fontWeight: '600',
            padding: '8px 0'
          }}>
            <FaPhoneAlt color="var(--color-primary)" />
            +1 (800) 123 456
          </a>

          {user ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: 'auto' }}>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                Signed in as: <strong style={{ color: 'var(--color-text-main)' }}>{user.displayName || user.email}</strong>
              </div>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="btn btn-secondary" style={{ width: '100%' }}>
                <FaTachometerAlt />
                Dashboard
              </Link>
              <button onClick={() => { setMobileMenuOpen(false); handleLogout(); }} className="btn btn-primary" style={{ width: '100%' }}>
                <FaSignOutAlt />
                Logout
              </button>
            </div>
          ) : (
            <button onClick={() => { setMobileMenuOpen(false); openAuth('login'); }} className="btn btn-primary" style={{ width: '100%', marginTop: 'auto' }}>
              <FaUser />
              Sign In
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default Header;
