import React from 'react';
import { motion } from 'framer-motion';
import { FaTag, FaRoute, FaUserShield } from 'react-icons/fa';

function Trustpoint() {
  const values = [
    {
      icon: <FaTag size={20} />,
      title: 'We Find You The Best Deals',
      desc: 'Through our direct airline contracting and wholesale hotel associations, we secure rates you cannot find on generic travel engines.',
      color: 'rgba(255, 111, 63, 0.15)',
      iconColor: 'var(--color-primary)'
    },
    {
      icon: <FaRoute size={20} />,
      title: 'Tailored Journeys & Itineraries',
      desc: 'Build your dream itinerary with expert tour guidance, private car transfers, and selected guides matching your speed and interests.',
      color: 'rgba(6, 182, 212, 0.15)',
      iconColor: 'var(--color-accent-teal)'
    },
    {
      icon: <FaUserShield size={20} />,
      title: 'Global Security & 24/7 Support',
      desc: 'Travel with absolute confidence. Our operations desk is available round-the-clock to manage itinerary adjustments, cancellations, and support.',
      color: 'rgba(251, 191, 36, 0.15)',
      iconColor: 'var(--color-accent-yellow)'
    }
  ];

  return (
    <section id="about" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container trust-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '60px',
        alignItems: 'center'
      }}>
        {/* Left - Visual Overlay Cards */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
        >
          {/* Main scenic picture */}
          <div style={{
            width: '100%',
            maxWidth: '460px',
            height: '420px',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 20px 40px rgba(15, 23, 42, 0.1)',
            position: 'relative'
          }}>
            <img
              src="/assets/images/waterfall_trustpoint.png"
              alt="Waterfalls and cliffs scenic travel view"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.5s ease'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            />
          </div>

          {/* Overlapping glass card */}
          <div className="glass-panel overlay-glass" style={{
            position: 'absolute',
            bottom: '-30px',
            right: '0',
            maxWidth: '240px',
            padding: '24px',
            background: 'rgba(255, 255, 255, 0.85)',
            border: '1px solid rgba(15, 23, 42, 0.08)',
            borderRadius: '16px',
            display: 'none'
          }}>
            <span style={{ fontSize: '36px', fontWeight: '800', color: 'var(--color-primary)', display: 'block' }}>12+</span>
            <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-main)', display: 'block', marginTop: '4px' }}>Years Experience</span>
            <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '8px', lineHeight: '1.4' }}>
              Crafting premium travel experiences worldwide since 2014.
            </p>
          </div>
        </motion.div>

        {/* Right - Value Propositions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}
        >
          <div>
            <span style={{ color: 'var(--color-primary)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Why Wizfair?</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--color-text-main)', marginTop: '8px' }}>
              Your Journey deserves <br />
              <span className="text-gradient">Expert Protection</span>
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
            {values.map((v, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '20px' }}>
                {/* Icon Circle */}
                <div style={{
                  flexShrink: 0,
                  width: '48px',
                  height: '48px',
                  borderRadius: '16px',
                  background: v.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: v.iconColor,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}>
                  {v.icon}
                </div>
                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <h3 style={{ fontSize: '18px', color: 'var(--color-text-main)', fontWeight: '600' }}>{v.title}</h3>
                  <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .trust-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .trust-grid {
            grid-template-columns: 0.95fr 1.05fr !important;
          }
          .overlay-glass {
            display: block !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Trustpoint;
