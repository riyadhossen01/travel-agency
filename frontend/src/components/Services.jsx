import React from 'react';
import { motion } from 'framer-motion';
import { FaPlaneDeparture, FaHotel, FaPassport, FaUserFriends, FaMapMarked, FaHeartbeat } from 'react-icons/fa';

function Services() {
  const servicesList = [
    {
      icon: <FaPlaneDeparture size={24} />,
      title: 'Flight Bookings',
      desc: 'Access global routes, group bookings, multi-city flights, and instant ticketing assistance.',
      color: '#FF6F3F'
    },
    {
      icon: <FaHotel size={24} />,
      title: 'Hotel Reservations',
      desc: 'Exclusive properties, luxury resorts, cozy home stays, and corporate accommodation packages.',
      color: '#06B6D4'
    },
    {
      icon: <FaPassport size={24} />,
      title: 'Visa Processing',
      desc: 'Fast document prep, application checking, priority filing, and direct embassy liaison.',
      color: '#FBBF24'
    },
    {
      icon: <FaUserFriends size={24} />,
      title: 'Group Tour Experiences',
      desc: 'Fully guided historical expeditions, student tour circles, and corporate team events.',
      color: '#10B981'
    },
    {
      icon: <FaMapMarked size={24} />,
      title: 'Customize Packages',
      desc: 'Build custom trips selecting stays, flight options, local guides, and daily tour schedules.',
      color: '#8B5CF6'
    },
    {
      icon: <FaHeartbeat size={24} />,
      title: 'Travel Insurance',
      desc: 'Comprehensive protection plans for baggage loss, health emergencies, and trip delays.',
      color: '#EC4899'
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="services" style={{
      padding: '100px 0',
      background: 'rgba(255, 255, 255, 0.01)',
      borderTop: '1px solid rgba(255, 255, 255, 0.03)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.03)',
      position: 'relative'
    }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ color: 'var(--color-primary)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Smart Services</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--color-text-main)', marginTop: '8px', marginBottom: '16px' }}>
            We Offer <span className="text-gradient">Premium Solutions</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', maxWidth: '600px', margin: '0 auto', lineHeight: '1.6' }}>
            From individual flights and visas to comprehensive custom group tour packages, Wizfair takes care of everything.
          </p>
        </div>

        {/* Grid List */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px'
          }}
        >
          {servicesList.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              whileHover={{ y: -8, borderColor: service.color, boxShadow: `0 10px 30px -10px ${service.color}40` }}
              className="glass-panel"
              style={{
                padding: '36px 30px',
                display: 'flex',
                flexDirection: 'column',
                gap: '18px',
                border: '1px solid rgba(15, 23, 42, 0.05)',
                background: 'rgba(255, 255, 255, 1)',
                transition: 'var(--transition-smooth)'
              }}
            >
              {/* Icon Container */}
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: 'rgba(15, 23, 42, 0.02)',
                border: '1px solid rgba(15, 23, 42, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: service.color,
                transition: 'var(--transition-smooth)'
              }}>
                {service.icon}
              </div>

              {/* Copy */}
              <h3 style={{ fontSize: '20px', color: 'var(--color-text-main)', fontWeight: '600' }}>{service.title}</h3>
              <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', lineHeight: '1.6' }}>{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
