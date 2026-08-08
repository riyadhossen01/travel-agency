import React from 'react';
import Destinations from '../components/Destinations';

function DestinationsPage() {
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
            Top Global <span className="text-gradient">Destinations</span>
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', marginTop: '8px', maxWidth: '600px', margin: '8px auto 0 auto', fontWeight: '500', lineHeight: '1.6' }}>
            Check out our most searched countries offering fully-managed flights, hotels, visa assistance, and city sightseeing guides.
          </p>
        </div>
      </div>
      <Destinations />
    </div>
  );
}

export default DestinationsPage;
