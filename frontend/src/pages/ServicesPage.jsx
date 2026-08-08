import React from 'react';
import Services from '../components/Services';

function ServicesPage() {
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
            Our Professional <span className="text-gradient">Travel Services</span>
          </h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', marginTop: '8px', maxWidth: '600px', margin: '8px auto 0 auto', fontWeight: '500', lineHeight: '1.6' }}>
            Wizfair provides flight reservations, hotel check-ins, visa support prechecks, and custom group sightseeing plans.
          </p>
        </div>
      </div>
      <Services />
    </div>
  );
}

export default ServicesPage;
