import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaChevronRight, FaStar, FaShieldAlt, FaMapMarkedAlt } from 'react-icons/fa';

function Hero({ openAuth }) {
  const scrollToPackages = () => {
    const el = document.getElementById('packages');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section style={{
      position: 'relative',
      padding: '80px 0 100px 0',
      background: 'radial-gradient(circle at 10% 20%, rgba(255, 111, 63, 0.08) 0%, rgba(248, 250, 252, 0) 60%)',
      overflow: 'hidden'
    }}>
      {/* Background grid overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: 'radial-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        zIndex: 1,
        pointerEvents: 'none'
      }} />

      <div className="container hero-grid" style={{
        position: 'relative',
        zIndex: 2,
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '60px',
        alignItems: 'center'
      }}>
        {/* Left Col - Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}
        >
          {/* Trust Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(255, 111, 63, 0.1)',
            border: '1px solid rgba(255, 111, 63, 0.2)',
            borderRadius: '50px',
            padding: '6px 16px',
            alignSelf: 'flex-start',
            color: 'var(--color-primary)',
            fontSize: '13px',
            fontWeight: '600'
          }}>
            <FaStar size={12} />
            Rated 4.9/5 stars by over 12,000+ travelers
          </div>

          {/* Headline */}
          <h1 style={{
            fontSize: 'clamp(40px, 6vw, 64px)',
            lineHeight: '1.1',
            color: 'var(--color-text-main)',
            fontWeight: 800
          }}>
            Explore The World <br />
            With <span className="text-gradient">Smart Journeys</span>
          </h1>

          {/* Subtext */}
          <p style={{
            fontSize: '16px',
            color: 'var(--color-text-muted)',
            lineHeight: '1.6',
            maxWidth: '520px'
          }}>
            Travel Agency crafts personalized, custom itineraries, seamless visa applications, and discount tour packages so you can travel without the stress.
          </p>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
            <button onClick={scrollToPackages} className="btn btn-primary">
              View Tour Packages
              <FaChevronRight size={12} />
            </button>
            <button onClick={() => openAuth('signup')} className="btn btn-secondary">
              <FaPlay size={10} style={{ marginRight: '4px' }} />
              Start Planning
            </button>
          </div>

          {/* Core Trust Pillars */}
          <div style={{
            display: 'flex',
            gap: '24px',
            marginTop: '10px',
            flexWrap: 'wrap'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(6, 182, 212, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-accent-teal)'
              }}>
                <FaShieldAlt size={16} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '13px', color: 'var(--color-text-main)', fontWeight: '600' }}>100% Protected</span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Secure bookings guarantee</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(251, 191, 36, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--color-accent-yellow)'
              }}>
                <FaMapMarkedAlt size={16} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '13px', color: 'var(--color-text-main)', fontWeight: '600' }}>Tailored Trips</span>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Custom travel itineraries</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Col - Visual Asset */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative'
          }}
        >
          {/* Floating backdrop glow */}
          <div style={{
            position: 'absolute',
            width: '300px',
            height: '300px',
            background: 'rgba(255, 111, 63, 0.15)',
            filter: 'blur(80px)',
            borderRadius: '50%',
            top: '20%',
            left: '20%',
            zIndex: 1,
            pointerEvents: 'none'
          }} />

          <img
            src="/assets/images/hero_real_place.png"
            alt="Amalfi Coast Scenic Travel View"
            style={{
              width: '100%',
              maxWidth: '520px',
              height: 'auto',
              borderRadius: '24px',
              border: '6px solid #FFF',
              boxShadow: '0 20px 40px rgba(15, 23, 42, 0.12)',
              position: 'relative',
              zIndex: 2,
            }}
          />
        </motion.div>
      </div>

      <style>{`
        .hero-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .hero-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Hero;
