import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  FaCompass,
  FaTimes,
  FaCalendarAlt,
  FaPassport,
  FaMoneyBillWave,
  FaChevronLeft,
  FaChevronRight,
  FaCheckCircle
} from 'react-icons/fa';

function Destinations() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Selected destination state for detail modal
  const [selectedDest, setSelectedDest] = useState(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  // Detailed mock information & photo galleries for locations
  const destinationDetails = {
    'Canada': {
      fullDescription: 'Canada is a land of vast distances and rich natural beauty. From the pristine alpine lakes of Banff and Jasper in the Rocky Mountains to the vibrant metropolises of Toronto and Vancouver, it offers an incredible mix of rugged wilderness and cosmopolitan culture.',
      bestTime: 'Sept to Nov (Autumn) or June to Aug (Summer)',
      attractions: ['Banff National Park & Lake Louise', 'Niagara Falls Scenic Area', 'CN Tower & Toronto Skyline', 'Old Quebec Historic District'],
      budget: '$150 - $250 USD / Day',
      visaInfo: 'eTA or Tourist Visa depending on nationality',
      photos: [
        'https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'
      ]
    },
    'Jamaica': {
      fullDescription: 'Jamaica, a Caribbean island nation, has a lush topography of mountains, rainforests and reef-lined beaches. Famous as the birthplace of reggae music, it is home to Bob Marley Museum, historic plantation houses, and renowned Dunn\'s River Falls.',
      bestTime: 'November to mid-December (pleasant weather, low crowds)',
      attractions: ['Seven Mile Beach, Negril', 'Dunn\'s River Falls, Ocho Rios', 'Blue Mountains National Park', 'Port Antonio & Blue Lagoon'],
      budget: '$100 - $180 USD / Day',
      visaInfo: 'Visa-free for many countries, or eVisa on arrival',
      photos: [
        'https://images.unsplash.com/photo-1543872084-c7bd3822856f?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1530789253388-582c481c54b0?auto=format&fit=crop&w=800&q=80'
      ]
    },
    'United States': {
      fullDescription: 'The United States offers an incredibly diverse range of travel experiences. From the bright neon lights of Times Square in New York and the iconic Golden Gate Bridge in San Francisco to the breathtaking vistas of the Grand Canyon and Yellowstone National Park, there is something for every traveler.',
      bestTime: 'Spring (March to May) or Autumn (September to November)',
      attractions: ['Times Square & Statue of Liberty, NYC', 'Grand Canyon National Park', 'Golden Gate Bridge, San Francisco', 'Yellowstone National Park'],
      budget: '$180 - $300 USD / Day',
      visaInfo: 'ESTA (Visa Waiver) or B1/B2 tourist visa',
      photos: [
        'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1615551043360-33de8b5f410c?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&w=800&q=80'
      ]
    },
    'Jordan': {
      fullDescription: 'Jordan, an Arab nation on the east bank of the Jordan River, is defined by ancient monuments, nature reserves and seaside resorts. It is home to the famed archaeological site of Petra, the rose-red Nabataean capital, and the stunning desert valley of Wadi Rum.',
      bestTime: 'March to May (Spring) or September to November (Autumn)',
      attractions: ['The Treasury, Petra', 'Wadi Rum Protected Desert Area', 'Dead Sea Salt Floating', 'Roman Ruins of Jerash'],
      budget: '$90 - $160 USD / Day',
      visaInfo: 'Visa on arrival / Jordan Pass for most nationalities',
      photos: [
        'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
      ]
    }
  };

  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        const response = await fetch('/api/destinations');
        if (!response.ok) throw new Error('Failed to retrieve destinations.');
        const data = await response.json();
        setDestinations(data);
      } catch (err) {
        console.error(err);
        setError('Error loading destinations.');
      } finally {
        setLoading(false);
      }
    };
    fetchDestinations();
  }, []);

  const handleCardClick = (dest) => {
    setSelectedDest(dest);
    setActivePhotoIndex(0);
  };

  const handleBrowsePackages = (destName) => {
    setSelectedDest(null);
    navigate(`/packages?destination=${encodeURIComponent(destName)}`);
  };

  const details = selectedDest ? destinationDetails[selectedDest.name] : null;

  // Auto-play slideshow every 3.5 seconds when modal is open
  useEffect(() => {
    if (!selectedDest || !details) return;
    
    const interval = setInterval(() => {
      setActivePhotoIndex((prev) => (prev < details.photos.length - 1 ? prev + 1 : 0));
    }, 3500);
    
    return () => clearInterval(interval);
  }, [selectedDest, details]);

  return (
    <section id="destinations" style={{ padding: '100px 0', position: 'relative' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ color: 'var(--color-primary)', fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Top Locations</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', color: 'var(--color-text-main)', marginTop: '8px' }}>
            Browse Top <span className="text-gradient">Destinations</span>
          </h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '15px', maxWidth: '580px', margin: '16px auto 0 auto', lineHeight: '1.6' }}>
            Discover our high-demand international hotspots offering fully-managed flights, hotels, and custom schedules.
          </p>
        </div>

        {/* List Grid */}
        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>
            <div style={{ width: '30px', height: '30px', border: '3px solid rgba(245, 52, 3, 0.1)', borderTop: '3px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
          </div>
        ) : error ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#EF4444' }}>{error}</div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '30px'
          }}>
            {destinations.map((dest, idx) => (
              <motion.div
                key={dest._id || idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => handleCardClick(dest)}
                style={{
                  position: 'relative',
                  height: '350px',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                }}
              >
                {/* Background Image */}
                <img
                  src={dest.image}
                  alt={dest.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                />

                {/* Dark Gradient Overlay */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(to top, rgba(11, 15, 25, 0.95) 0%, rgba(11, 15, 25, 0.25) 60%, transparent 100%)',
                  pointerEvents: 'none',
                  zIndex: 1
                }} />

                {/* Content Overlay */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: '24px',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px'
                }}>
                  {/* Stats Badge */}
                  <span style={{
                    alignSelf: 'flex-start',
                    background: 'var(--color-primary)',
                    color: '#FFF',
                    fontSize: '10px',
                    fontWeight: '700',
                    padding: '3px 8px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    <FaCompass size={8} />
                    {dest.toursCount}+ Active Tours
                  </span>
                  
                  <h3 style={{ color: '#FFF', fontSize: '22px', fontWeight: '700' }}>{dest.name}</h3>
                  <p style={{ color: '#E2E8F0', opacity: 0.85, fontSize: '12px', lineHeight: '1.4' }}>
                    {dest.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Immersive Details Modal Overlay */}
      <AnimatePresence>
        {selectedDest && details && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(5, 7, 12, 0.85)',
              backdropFilter: 'blur(10px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1000,
              padding: '20px'
            }}
            onClick={() => setSelectedDest(null)}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.93, opacity: 0, y: 20 }}
              className="glass-panel modal-content-grid"
              style={{
                width: '100%',
                maxWidth: '900px',
                background: 'rgba(255, 255, 255, 0.99)',
                border: '1.5px solid var(--color-border)',
                padding: 0,
                borderRadius: '24px',
                overflow: 'hidden',
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: '1fr',
                boxShadow: '0 20px 50px rgba(15, 23, 42, 0.15)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedDest(null)}
                style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  background: 'rgba(15, 23, 42, 0.6)',
                  backdropFilter: 'blur(4px)',
                  border: 'none',
                  color: '#FFF',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 20,
                  transition: 'var(--transition-smooth)'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(255, 111, 63, 0.9)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(15, 23, 42, 0.6)'}
              >
                <FaTimes size={16} />
              </button>

              {/* Grid Wrapper */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr' }} className="modal-inner-columns">
                
                {/* Left Side: Dynamic Gallery Column */}
                <div style={{ position: 'relative', height: '320px', background: '#0F172A' }} className="modal-gallery-pane">
                  
                  {/* Active Photo */}
                  {/* Carousel Track */}
                  <div style={{
                    display: 'flex',
                    width: '100%',
                    height: '100%',
                    transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    transform: `translateX(-${activePhotoIndex * 100}%)`
                  }}>
                    {details.photos.map((ph, pi) => (
                      <img
                        key={pi}
                        src={ph}
                        alt={`${selectedDest.name} Scenic ${pi + 1}`}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          flexShrink: 0
                        }}
                      />
                    ))}
                  </div>
                  
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '20px',
                    background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, transparent 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    zIndex: 10
                  }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => setActivePhotoIndex((prev) => (prev > 0 ? prev - 1 : details.photos.length - 1))}
                        style={{ background: 'rgba(255, 255, 255, 0.2)', border: 'none', color: '#FFF', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <FaChevronLeft size={10} />
                      </button>
                      <button
                        onClick={() => setActivePhotoIndex((prev) => (prev < details.photos.length - 1 ? prev + 1 : 0))}
                        style={{ background: 'rgba(255, 255, 255, 0.2)', border: 'none', color: '#FFF', width: '28px', height: '28px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <FaChevronRight size={10} />
                      </button>
                    </div>
                    <span style={{ fontSize: '11px', color: '#E2E8F0', fontWeight: '600' }}>
                      Photo {activePhotoIndex + 1} of {details.photos.length}
                    </span>
                  </div>

                  {/* Thumbnail Row overlay */}
                  <div style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    display: 'flex',
                    gap: '6px',
                    zIndex: 10
                  }}>
                    {details.photos.map((ph, pi) => (
                      <img
                        key={pi}
                        src={ph}
                        alt="thumbnail"
                        onClick={() => setActivePhotoIndex(pi)}
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '8px',
                          objectFit: 'cover',
                          border: activePhotoIndex === pi ? '2px solid var(--color-primary)' : '2px solid rgba(255, 255, 255, 0.6)',
                          cursor: 'pointer',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
                          transition: 'var(--transition-smooth)'
                        }}
                      />
                    ))}
                  </div>

                </div>

                {/* Right Side: Informative Text Column */}
                <div style={{ padding: '36px 30px', display: 'flex', flexDirection: 'column', gap: '20px', maxHeight: '520px', overflowY: 'auto' }} className="modal-text-pane">
                  
                  {/* Title */}
                  <div>
                    <span style={{ color: 'var(--color-primary)', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>Destination Spotlight</span>
                    <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--color-text-main)', marginTop: '4px' }}>{selectedDest.name}</h2>
                    <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '4px' }}>{selectedDest.toursCount} Available Vacation Packages</p>
                  </div>

                  {/* Main Description */}
                  <p style={{ fontSize: '14px', color: 'var(--color-text-main)', lineHeight: '1.6', margin: 0 }}>
                    {details.fullDescription}
                  </p>

                  {/* Feature Badges Grid */}
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '12px',
                    background: 'rgba(15, 23, 42, 0.02)',
                    padding: '16px',
                    borderRadius: '16px',
                    border: '1px solid rgba(15, 23, 42, 0.05)'
                  }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <FaCalendarAlt color="var(--color-primary)" size={16} style={{ marginTop: '2px' }} />
                      <div>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '700' }}>BEST TIME TO VISIT:</span>
                        <span style={{ fontSize: '12px', color: 'var(--color-text-main)', fontWeight: '500' }}>{details.bestTime}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <FaPassport color="var(--color-primary)" size={16} style={{ marginTop: '2px' }} />
                      <div>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '700' }}>VISA REGULATION:</span>
                        <span style={{ fontSize: '12px', color: 'var(--color-text-main)', fontWeight: '500' }}>{details.visaInfo}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <FaMoneyBillWave color="var(--color-primary)" size={16} style={{ marginTop: '2px' }} />
                      <div>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '700' }}>DAILY BUDGET GUIDE:</span>
                        <span style={{ fontSize: '12px', color: 'var(--color-text-main)', fontWeight: '500' }}>{details.budget}</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                      <FaCompass color="var(--color-primary)" size={16} style={{ marginTop: '2px' }} />
                      <div>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block', fontWeight: '700' }}>HOTEL & SCHEDULING:</span>
                        <span style={{ fontSize: '12px', color: 'var(--color-text-main)', fontWeight: '500' }}>Fully Managed Support</span>
                      </div>
                    </div>
                  </div>

                  {/* Key Attractions */}
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-main)', marginBottom: '10px' }}>Top Key Attractions</h4>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {details.attractions.map((att, index) => (
                        <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--color-text-main)' }}>
                          <FaCheckCircle color="#10B981" size={12} />
                          {att}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                    <button
                      onClick={() => setSelectedDest(null)}
                      className="btn btn-secondary"
                      style={{ flex: 1, padding: '12px' }}
                    >
                      Close Details
                    </button>
                    <button
                      onClick={() => handleBrowsePackages(selectedDest.name)}
                      className="btn btn-primary"
                      style={{ flex: 1.5, padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      <FaCompass size={14} />
                      Browse Tours in {selectedDest.name}
                    </button>
                  </div>

                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (min-width: 768px) {
          .modal-inner-columns {
            grid-template-columns: 1fr 1.25fr !important;
            height: 520px;
          }
          .modal-gallery-pane {
            height: 100% !important;
          }
          .modal-text-pane {
            max-height: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}

export default Destinations;
