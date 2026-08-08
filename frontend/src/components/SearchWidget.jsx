import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlane, FaHotel, FaMap, FaIdCard, FaSearch, FaCloudSun, FaCheckCircle } from 'react-icons/fa';

const DESTINATION_COORDS = {
  france: { name: 'France (Paris)', lat: 48.8566, lon: 2.3522 },
  japan: { name: 'Japan (Tokyo)', lat: 35.6762, lon: 139.6503 },
  jamaica: { name: 'Jamaica (Kingston)', lat: 18.0179, lon: -76.8099 },
  canada: { name: 'Canada (Banff)', lat: 51.1784, lon: -115.5708 },
  jordan: { name: 'Jordan (Petra)', lat: 30.3285, lon: 35.4444 },
  usa: { name: 'United States (NYC)', lat: 40.7128, lon: -74.0060 },
};

function SearchWidget({ user }) {
  const [activeTab, setActiveTab] = useState('flights');
  const [selectedDestination, setSelectedDestination] = useState('france');
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(false);

  // Custom Itinerary Form State
  const [itineraryForm, setItineraryForm] = useState({
    name: user?.displayName || '',
    email: user?.email || '',
    phone: '',
    from: '',
    to: 'France',
    date: '',
    class: 'Economy',
    message: ''
  });
  const [itineraryStatus, setItineraryStatus] = useState('');
  const [itineraryLoading, setItineraryLoading] = useState(false);

  // Sync user state
  useEffect(() => {
    if (user) {
      setItineraryForm(prev => ({
        ...prev,
        name: user.displayName || prev.name,
        email: user.email || prev.email
      }));
    }
  }, [user]);

  // Fetch Weather API on Destination Change
  useEffect(() => {
    const fetchWeather = async () => {
      const coords = DESTINATION_COORDS[selectedDestination];
      if (!coords) return;
      
      setWeatherLoading(true);
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`);
        const data = await res.json();
        if (data.current_weather) {
          setWeather({
            temp: data.current_weather.temperature,
            wind: data.current_weather.windspeed,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            code: data.current_weather.weathercode
          });
        }
      } catch (err) {
        console.error('Weather fetch error:', err);
      } finally {
        setWeatherLoading(false);
      }
    };

    fetchWeather();
  }, [selectedDestination]);

  // Submit Itinerary Request
  const handleItinerarySubmit = async (e) => {
    e.preventDefault();
    setItineraryLoading(true);
    setItineraryStatus('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.uid || 'guest',
          userName: itineraryForm.name,
          userEmail: itineraryForm.email,
          phone: itineraryForm.phone,
          fromDestination: itineraryForm.from,
          toDestination: itineraryForm.to,
          departureDate: itineraryForm.date,
          travelClass: itineraryForm.class,
          message: itineraryForm.message,
          type: 'Custom Itinerary'
        })
      });

      const data = await response.json();
      if (response.ok) {
        setItineraryStatus('success');
        setItineraryForm({
          name: user?.displayName || '',
          email: user?.email || '',
          phone: '',
          from: '',
          to: 'France',
          date: '',
          class: 'Economy',
          message: ''
        });
      } else {
        setItineraryStatus('error');
      }
    } catch (error) {
      console.error(error);
      setItineraryStatus('error');
    } finally {
      setItineraryLoading(false);
    }
  };

  const getOverlayWeatherDesc = (code) => {
    if (code === 0) return 'Clear Sky';
    if (code <= 3) return 'Partly Cloudy';
    if (code <= 48) return 'Foggy';
    if (code <= 67) return 'Rainy';
    if (code <= 77) return 'Snowy';
    return 'Stormy';
  };

  return (
    <div style={{ marginTop: '-40px', position: 'relative', zIndex: 30 }} className="container">
      <div className="glass-panel" style={{
        background: 'rgba(15, 23, 42, 0.9)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        padding: '30px',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
      }}>
        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '12px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          paddingBottom: '15px',
          marginBottom: '25px',
          overflowX: 'auto'
        }}>
          {[
            { id: 'flights', label: 'Flight Search', icon: <FaPlane /> },
            { id: 'hotels', label: 'Hotel Booking', icon: <FaHotel /> },
            { id: 'custom', label: 'Plan Itinerary', icon: <FaMap /> },
            { id: 'visa', label: 'Visa Support', icon: <FaIdCard /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`widget-tab-button ${activeTab === tab.id ? 'active-tab' : ''}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: activeTab === tab.id ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.05)',
                border: activeTab === tab.id ? 'none' : '1px solid rgba(255, 255, 255, 0.1)',
                color: activeTab === tab.id ? '#FFF' : 'rgba(255, 255, 255, 0.6)',
                padding: '10px 20px',
                borderRadius: '30px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'var(--transition-smooth)'
              }}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Tabs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '30px',
          alignItems: 'start'
        }} className="widget-grid">
          
          {/* Main search form column */}
          <div style={{ flexGrow: 1 }}>
            <AnimatePresence mode="wait">
              {activeTab === 'flights' && (
                <motion.form
                  key="flights"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Flying From</label>
                    <input type="text" placeholder="City or Airport" defaultValue="New York (JFK)" style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Flying To</label>
                    <select
                      value={selectedDestination}
                      onChange={(e) => setSelectedDestination(e.target.value)}
                      style={selectStyle}
                    >
                      <option value="france">France (Paris)</option>
                      <option value="japan">Japan (Tokyo)</option>
                      <option value="jamaica">Jamaica (Kingston)</option>
                      <option value="canada">Canada (Banff)</option>
                      <option value="jordan">Jordan (Petra)</option>
                      <option value="usa">United States (NYC)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Departure Date</label>
                    <input type="date" style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Travel Class</label>
                    <select style={selectStyle}>
                      <option>Economy</option>
                      <option>Premium Economy</option>
                      <option>Business</option>
                      <option>First Class</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button type="button" onClick={() => alert('Search matches are being retrieved...')} className="btn btn-primary" style={{ width: '100%', padding: '14px', borderRadius: '10px' }}>
                      <FaSearch /> Search Flights
                    </button>
                  </div>
                </motion.form>
              )}

              {activeTab === 'hotels' && (
                <motion.form
                  key="hotels"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Destination City</label>
                    <select
                      value={selectedDestination}
                      onChange={(e) => setSelectedDestination(e.target.value)}
                      style={selectStyle}
                    >
                      <option value="france">France (Paris)</option>
                      <option value="japan">Japan (Tokyo)</option>
                      <option value="jamaica">Jamaica (Kingston)</option>
                      <option value="canada">Canada (Banff)</option>
                      <option value="jordan">Jordan (Petra)</option>
                      <option value="usa">United States (NYC)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Check-In</label>
                    <input type="date" style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Check-Out</label>
                    <input type="date" style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Guests & Rooms</label>
                    <select style={selectStyle}>
                      <option>1 Room, 2 Guests</option>
                      <option>1 Room, 1 Guest</option>
                      <option>2 Rooms, 4 Guests</option>
                      <option>Custom Group</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                    <button type="button" onClick={() => alert('Finding hotel rooms at destination...')} className="btn btn-primary" style={{ width: '100%', padding: '14px', borderRadius: '10px' }}>
                      <FaSearch /> Search Hotels
                    </button>
                  </div>
                </motion.form>
              )}

              {activeTab === 'custom' && (
                <motion.div
                  key="custom"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  {itineraryStatus === 'success' ? (
                    <div style={{ textAlign: 'center', padding: '20px 0', color: '#10B981' }}>
                      <FaCheckCircle size={44} style={{ marginBottom: '10px' }} />
                      <h4 style={{ color: '#FFF', fontSize: '18px', marginBottom: '4px' }}>Itinerary Request Logged!</h4>
                      <p style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Our travel specialists will contact you at {itineraryForm.email || user?.email} in 24 hours.</p>
                      <button onClick={() => setItineraryStatus('')} className="btn btn-secondary-glass" style={{ marginTop: '16px', padding: '6px 16px', fontSize: '12px' }}>Request Another</button>
                    </div>
                  ) : (
                    <form onSubmit={handleItinerarySubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Full Name</label>
                        <input type="text" required placeholder="John Doe" value={itineraryForm.name} onChange={(e) => setItineraryForm({ ...itineraryForm, name: e.target.value })} style={inputStyle} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Email Address</label>
                        <input type="email" required placeholder="john@example.com" value={itineraryForm.email} onChange={(e) => setItineraryForm({ ...itineraryForm, email: e.target.value })} style={inputStyle} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Destinations of Interest</label>
                        <input type="text" placeholder="e.g. France, Japan" value={itineraryForm.to} onChange={(e) => setItineraryForm({ ...itineraryForm, to: e.target.value })} style={inputStyle} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Departure</label>
                        <input type="date" required value={itineraryForm.date} onChange={(e) => setItineraryForm({ ...itineraryForm, date: e.target.value })} style={inputStyle} />
                      </div>
                      <div style={{ gridColumn: 'span 1' }}>
                        <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Special Requests / Message</label>
                        <input type="text" placeholder="Describe your dream trip..." value={itineraryForm.message} onChange={(e) => setItineraryForm({ ...itineraryForm, message: e.target.value })} style={inputStyle} />
                      </div>
                      <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                        <button type="submit" disabled={itineraryLoading} className="btn btn-primary" style={{ width: '100%', padding: '14px', borderRadius: '10px' }}>
                          {itineraryLoading ? 'Logging...' : 'Request Custom Itinerary'}
                        </button>
                      </div>
                    </form>
                  )}
                </motion.div>
              )}

              {activeTab === 'visa' && (
                <motion.form
                  key="visa"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}
                >
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Passport Country</label>
                    <input type="text" placeholder="Enter Citizenship" defaultValue="United States" style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '8px', fontWeight: '600' }}>Destination Country</label>
                    <select
                      value={selectedDestination}
                      onChange={(e) => setSelectedDestination(e.target.value)}
                      style={selectStyle}
                    >
                      <option value="france">France (Schengen Visa)</option>
                      <option value="japan">Japan (Tourist Visa)</option>
                      <option value="jamaica">Jamaica (Entry Visa)</option>
                      <option value="canada">Canada (TRV / eTA)</option>
                      <option value="jordan">Jordan (Visa on Arrival)</option>
                      <option value="usa">United States (ESTA / B1/B2)</option>
                    </select>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gridColumn: 'span 1' }}>
                    <button type="button" onClick={() => alert('Visa application requirements emailed!')} className="btn btn-primary" style={{ width: '100%', padding: '14px', borderRadius: '10px' }}>
                      Get Requirements & Rates
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Right sidebar Column - Live Weather Widget */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '12px',
            padding: '20px',
            minWidth: '220px'
          }} className="weather-container">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', fontWeight: '600', fontSize: '14px', marginBottom: '12px' }}>
              <FaCloudSun />
              <span>Smart Travel Forecast</span>
            </div>
            
            {weatherLoading ? (
              <div style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '13px' }}>Querying forecast...</div>
            ) : weather ? (
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF' }}>
                  {DESTINATION_COORDS[selectedDestination]?.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', margin: '8px 0' }}>
                  <span style={{ fontSize: '36px', fontWeight: '800', color: '#FFFFFF' }}>
                    {weather.temp}°C
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: '600' }}>
                    {getOverlayWeatherDesc(weather.code)}
                  </span>
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.6)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span>Windspeed: {weather.wind} km/h</span>
                  <span>Local updates at {weather.time}</span>
                </div>
              </div>
            ) : (
              <div style={{ color: 'var(--color-text-muted)', fontSize: '13px' }}>Select destination to view weather.</div>
            )}
          </div>
          
        </div>
      </div>
      
      <style>{`
        .widget-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .widget-grid {
            grid-template-columns: 1fr 280px !important;
          }
        }
        .widget-grid select option {
          color: #0F172A;
          background-color: #FFFFFF;
        }
        .widget-tab-button:hover:not(.active-tab) {
          background: rgba(255, 255, 255, 0.08) !important;
          border-color: rgba(255, 255, 255, 0.15) !important;
          color: #FFFFFF !important;
        }
      `}</style>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  borderRadius: '10px',
  padding: '12px 16px',
  color: '#FFFFFF',
  outline: 'none',
  fontSize: '14px',
  transition: 'var(--transition-smooth)'
};

const selectStyle = {
  ...inputStyle,
  cursor: 'pointer'
};

export default SearchWidget;
