import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FaMapMarkerAlt,
  FaStar,
  FaChevronRight,
  FaPlane,
  FaUtensils,
  FaHotel,
  FaAddressCard
} from 'react-icons/fa';

function Packages({ user, openAuth }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const queryParams = new URLSearchParams(location.search);
  const destinationFilter = queryParams.get('destination');

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch('/api/packages');
        if (!response.ok) throw new Error('Could not retrieve packages.');
        const data = await response.json();
        setPackages(data);
      } catch (err) {
        console.error(err);
        setError('Error loading tour packages. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchPackages();
  }, []);

  const handleBookNowClick = (pkg) => {
    if (!user) {
      openAuth('login');
      return;
    }
    navigate(`/checkout/${pkg._id}`);
  };

  const getInclusionIcon = (inc) => {
    const lower = inc.toLowerCase();
    if (lower.includes('flight')) return <FaPlane title="Flights Included" />;
    if (lower.includes('hotel')) return <FaHotel title="Hotel Accommodation" />;
    if (lower.includes('meal')) return <FaUtensils title="Meals Provided" />;
    return <FaAddressCard title={inc} />;
  };

  const filteredPackages = destinationFilter
    ? packages.filter(pkg => pkg.location.toLowerCase().includes(destinationFilter.toLowerCase()))
    : packages;

  return (
    <section id="packages" style={{ padding: '100px 0', background: 'var(--color-bg)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'space-between',
          justifyContent: 'space-between',
          marginBottom: '50px',
          gap: '20px'
        }} className="section-head-flex">
          <div>
            <span style={{ color: 'var(--color-primary)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Popular Deals</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--color-text-main)', marginTop: '8px' }}>
              Our Best-Selling <span className="text-gradient">Tour Packages</span>
            </h2>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', maxWidth: '500px', lineHeight: '1.6' }}>
            Book custom-curated travel packages at direct wholesale prices. Select from our group tours or request customization.
          </p>
        </div>

        {/* Loading / Error States */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>Retrieving packages...</div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#EF4444' }}>{error}</div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '30px'
          }}>
            {filteredPackages.map((pkg) => (
              <motion.div
                key={pkg._id}
                whileHover={{ y: -6 }}
                className="glass-panel"
                style={{
                  background: 'rgba(255, 255, 255, 0.7)',
                  border: '1px solid rgba(15, 23, 42, 0.05)',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'var(--transition-smooth)'
                }}
              >
                {/* Package Image */}
                <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  {/* Tour Type Badge */}
                  <span style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(4px)',
                    color: 'var(--color-primary)',
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    border: '1px solid rgba(255,111,63,0.3)'
                  }}>
                    {pkg.tourType}
                  </span>
                  {/* Rating */}
                  <div style={{
                    position: 'absolute',
                    bottom: '16px',
                    right: '16px',
                    background: 'rgba(255, 255, 255, 0.85)',
                    backdropFilter: 'blur(4px)',
                    color: 'var(--color-text-main)',
                    fontSize: '12px',
                    fontWeight: '600',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <FaStar color="var(--color-accent-yellow)" size={10} />
                    {pkg.rating} ({pkg.reviewsCount})
                  </div>
                </div>

                {/* Package Body */}
                <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '14px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                    <FaMapMarkerAlt size={12} color="var(--color-primary)" />
                    {pkg.location}
                  </div>
                  <h3 style={{ fontSize: '20px', color: 'var(--color-text-main)', fontWeight: '700' }}>{pkg.title}</h3>
                  <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
                    {pkg.experience}
                  </p>

                  {/* Inclusions */}
                  <div style={{ display: 'flex', gap: '10px', margin: '6px 0' }}>
                    {pkg.inclusions.map((inc, i) => (
                      <div
                        key={i}
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: 'rgba(15, 23, 42, 0.02)',
                          border: '1px solid rgba(15, 23, 42, 0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--color-text-main)',
                          fontSize: '12px'
                        }}
                      >
                        {getInclusionIcon(inc)}
                      </div>
                    ))}
                  </div>

                  {/* Divider */}
                  <div style={{ borderTop: '1px solid rgba(15, 23, 42, 0.06)', margin: '4px 0' }} />

                  {/* Pricing + Action */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <div>
                      <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block' }}>From / Person</span>
                      <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--color-text-main)' }}>${pkg.price}</span>
                    </div>
                    <button
                      onClick={() => handleBookNowClick(pkg)}
                      className="btn btn-primary"
                      style={{ padding: '10px 18px', fontSize: '13px' }}
                    >
                      Book Now
                      <FaChevronRight size={10} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>

      <style>{`
        .section-head-flex {
          flex-direction: column;
        }
        @media (min-width: 768px) {
          .section-head-flex {
            flex-direction: row !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Packages;
