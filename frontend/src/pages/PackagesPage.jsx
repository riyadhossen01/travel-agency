import React from 'react';
import Packages from '../components/Packages';

function PackagesPage({ user, openAuth }) {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '80vh', padding: '40px 0' }}>
      <div className="container" style={{ marginBottom: '20px' }}>
        {/* Banner header */}
        <div className="glass-panel" style={{
          padding: '40px 30px',
          background: 'var(--color-bg-card)',
          border: '1.5px solid var(--color-border)',
          textAlign: 'center',
          boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)'
        }}>
          <h1 style={{ fontSize: '32px', color: 'var(--color-text-main)', fontWeight: '800' }}>
            International <span className="text-gradient">Tour Packages</span>
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', marginTop: '8px', maxWidth: '600px', margin: '8px auto 0 auto', fontWeight: '500', lineHeight: '1.6' }}>
            Browse and book our best-selling all-inclusive packages at competitive rates. Feel free to modify options on confirmation.
          </p>
        </div>
      </div>
      <Packages user={user} openAuth={openAuth} />
    </div>
  );
}

export default PackagesPage;
