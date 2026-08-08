import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function Testimonials() {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'Family Vacationer',
      text: 'Outstanding flight planning! Wizfair handled our family flight schedules to Paris, resolving a sudden airline cancellation within 20 minutes and rebooking us immediately at no extra charge. Incredible customer backup.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&fit=crop&q=80'
    },
    {
      name: 'Robert Chen',
      role: 'Business & Solo Traveler',
      text: 'Visa processed in record time. Their passport precheck service pointed out a small signature error that would have delayed my trip. Booking the Kyoto group tour through them saved me hundreds of dollars.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&fit=crop&q=80'
    },
    {
      name: 'Sophia Martinez',
      role: 'Adventure Globetrotter',
      text: 'The custom itinerary widget is a game-changer! I planned a complete Jordan trekking guide. They organized the local desert vehicles, private camps, dead sea entry, and flight tickets seamlessly.',
      rating: 5,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&fit=crop&q=80'
    }
  ];

  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section style={{
      padding: '100px 0',
      background: 'radial-gradient(circle at 90% 80%, rgba(6, 182, 212, 0.04) 0%, rgba(248, 250, 252, 0) 50%)',
      position: 'relative'
    }}>
      <div className="container testimonial-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '60px',
        alignItems: 'center'
      }}>
        {/* Left Side: Stats / Trust Box */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          <span style={{ color: 'var(--color-primary)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Testimonials</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--color-text-main)' }}>
            What Travelers Say <br />
            About <span className="text-gradient">Travel Agency</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', lineHeight: '1.6', maxWidth: '420px' }}>
            Thousands of families, solo backpackers, and business travelers trust Travel Agency to plan secure, cost-effective journeys.
          </p>

          {/* Trustpilot Score Badge */}
           <div className="glass-panel" style={{
            alignSelf: 'flex-start',
            padding: '18px 24px',
            background: 'rgba(255,255,255,0.6)',
            border: '1px solid rgba(15, 23, 42, 0.05)',
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}>
            <div>
              <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--color-text-main)', display: 'block' }}>4.9 / 5.0</span>
              <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', marginTop: '2px' }}>Average Rating</span>
            </div>
            <div style={{ width: '1px', height: '40px', background: 'rgba(15, 23, 42, 0.1)' }} />
            <div>
              <div style={{ display: 'flex', gap: '2px', marginBottom: '4px' }}>
                {[...Array(5)].map((_, i) => <FaStar key={i} color="#10B981" size={12} />)}
              </div>
              <span style={{ fontSize: '12px', color: 'var(--color-text-main)', fontWeight: '600' }}>Trustpilot Verified</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Animated Review Carousel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ position: 'relative' }}
        >
          <div className="glass-panel" style={{
            padding: '40px 36px',
            background: 'rgba(255, 255, 255, 0.65)',
            border: '1px solid rgba(15, 23, 42, 0.05)',
            minHeight: '280px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative'
          }}>
            <FaQuoteLeft size={36} color="var(--color-primary)" style={{ opacity: 0.15, position: 'absolute', top: '24px', left: '24px' }} />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                style={{ position: 'relative', zIndex: 1 }}
              >
                {/* Rating stars */}
                <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
                  {[...Array(reviews[index].rating)].map((_, i) => (
                    <FaStar key={i} color="var(--color-accent-yellow)" size={14} />
                  ))}
                </div>

                {/* Review Text */}
                <p style={{
                  color: 'var(--color-text-main)',
                  fontSize: '15px',
                  lineHeight: '1.7',
                  fontStyle: 'italic',
                  marginBottom: '30px'
                }}>
                  "{reviews[index].text}"
                </p>

                {/* User info */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <img
                    src={reviews[index].avatar}
                    alt={reviews[index].name}
                    style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                  <div>
                    <h4 style={{ color: 'var(--color-text-main)', fontSize: '15px', fontWeight: '600' }}>{reviews[index].name}</h4>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '12px' }}>{reviews[index].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation Buttons */}
            <div style={{
              display: 'flex',
              gap: '10px',
              alignSelf: 'flex-end',
              marginTop: '20px',
              position: 'relative',
              zIndex: 5
            }}>
              <button
                onClick={handlePrev}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(15, 23, 42, 0.02)',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  color: 'var(--color-text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(15, 23, 42, 0.08)'}
              >
                <FaChevronLeft size={10} />
              </button>
              <button
                onClick={handleNext}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(15, 23, 42, 0.02)',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  color: 'var(--color-text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(15, 23, 42, 0.08)'}
              >
                <FaChevronRight size={10} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .testimonial-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .testimonial-grid {
            grid-template-columns: 0.9fr 1.1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Testimonials;
