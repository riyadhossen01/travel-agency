import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FaBookmark,
  FaCalendarAlt,
  FaUserFriends,
  FaGlobe,
  FaInbox,
  FaPlaneDeparture,
  FaEdit,
  FaTimes,
  FaCoins,
  FaArrowRight
} from 'react-icons/fa';

function Dashboard({ user, openAuth }) {
  const [bookings, setBookings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSubTab, setActiveSubTab] = useState('bookings');
  
  // Modals for Editing
  const [editBooking, setEditBooking] = useState(null); // Booking object currently being edited
  const [editTravelers, setEditTravelers] = useState(1);
  const [updatingBooking, setUpdatingBooking] = useState(false);

  const [editInquiry, setEditInquiry] = useState(null); // Inquiry object currently being edited
  const [editInqForm, setEditInqForm] = useState({
    fromDestination: '',
    toDestination: '',
    departureDate: '',
    travelClass: '',
    message: ''
  });
  const [updatingInquiry, setUpdatingInquiry] = useState(false);

  // Live Currency Converter API State
  const [exchangeRates, setExchangeRates] = useState({});
  const [baseCurrency, setBaseCurrency] = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('EUR');
  const [currencyAmount, setCurrencyAmount] = useState('100');
  const [conversionResult, setConversionResult] = useState('');
  const [currencyLoading, setCurrencyLoading] = useState(true);

  const navigate = useNavigate();

  const supportedCurrencies = ['USD', 'EUR', 'JPY', 'GBP', 'CAD', 'JOD', 'BDT', 'AUD', 'AED', 'SGD', 'CHF', 'CNY'];

  useEffect(() => {
    if (!user) {
      navigate('/');
      openAuth('login');
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        // 1. Fetch bookings
        const bookRes = await fetch(`/api/bookings/user/${user.email}`);
        const bookData = await bookRes.json();
        if (bookRes.ok) setBookings(bookData);

        // 2. Fetch custom itinerary requests
        const inqRes = await fetch(`/api/inquiries/user/${user.email}`);
        const inqData = await inqRes.json();
        if (inqRes.ok) setInquiries(inqData);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, navigate, openAuth]);

  // Fetch Live Currency Rates
  useEffect(() => {
    const fetchRates = async () => {
      try {
        setCurrencyLoading(true);
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await res.json();
        if (res.ok && data.rates) {
          setExchangeRates(data.rates);
        }
      } catch (err) {
        console.error('Error fetching exchange rates API:', err);
      } finally {
        setCurrencyLoading(false);
      }
    };
    fetchRates();
  }, []);

  // Recalculate Currency Conversion
  useEffect(() => {
    if (exchangeRates[baseCurrency] && exchangeRates[targetCurrency]) {
      const amt = parseFloat(currencyAmount);
      if (isNaN(amt) || amt <= 0) {
        setConversionResult('');
        return;
      }
      const amtInUSD = amt / exchangeRates[baseCurrency];
      const converted = amtInUSD * exchangeRates[targetCurrency];
      setConversionResult(converted.toFixed(2));
    }
  }, [baseCurrency, targetCurrency, currencyAmount, exchangeRates]);

  // Open Edit Booking Modal
  const handleOpenEditBooking = (booking) => {
    setEditBooking(booking);
    setEditTravelers(booking.travelers);
  };

  // Submit Booking Update
  const handleUpdateBooking = async (e) => {
    e.preventDefault();
    if (!editBooking) return;
    setUpdatingBooking(true);

    const unitPrice = editBooking.packageId?.price || (editBooking.totalPrice / (editBooking.travelers || 1));
    const newTotalPrice = Math.round(editTravelers * unitPrice);

    try {
      const res = await fetch(`/api/bookings/${editBooking._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          travelers: editTravelers,
          totalPrice: newTotalPrice
        })
      });
      const data = await res.json();
      if (res.ok) {
        setBookings(prev => prev.map(b => b._id === editBooking._id ? data : b));
        setEditBooking(null);
      } else {
        alert(data.message || 'Failed to update booking.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to server.');
    } finally {
      setUpdatingBooking(false);
    }
  };

  // Open Edit Inquiry Modal
  const handleOpenEditInquiry = (inq) => {
    setEditInquiry(inq);
    setEditInqForm({
      fromDestination: inq.fromDestination || '',
      toDestination: inq.toDestination || '',
      departureDate: inq.departureDate ? inq.departureDate.substring(0, 10) : '',
      travelClass: inq.travelClass || 'Economy',
      message: inq.message || ''
    });
  };

  // Submit Inquiry Update
  const handleUpdateInquiry = async (e) => {
    e.preventDefault();
    if (!editInquiry) return;
    setUpdatingInquiry(true);

    try {
      const res = await fetch(`/api/inquiries/${editInquiry._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editInqForm)
      });
      const data = await res.json();
      if (res.ok) {
        setInquiries(prev => prev.map(i => i._id === editInquiry._id ? data : i));
        setEditInquiry(null);
      } else {
        alert(data.message || 'Failed to update itinerary request.');
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to server.');
    } finally {
      setUpdatingInquiry(false);
    }
  };

  if (!user) return null;

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '80vh', padding: '60px 0' }}>
      <div className="container">
        
        {/* Welcome Banner */}
        <div className="glass-panel" style={{
          padding: '30px',
          background: 'linear-gradient(135deg, rgba(233, 96, 62, 0.1) 0%, rgba(255, 255, 255, 0.9) 100%)',
          border: '1px solid rgba(15, 23, 42, 0.08)',
          marginBottom: '40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{ fontSize: '28px', color: 'var(--color-text-main)', fontWeight: '800' }}>
              Welcome back, <span className="text-gradient">{user.displayName || user.email.split('@')[0]}</span>
            </h1>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', marginTop: '4px' }}>
              Manage your upcoming travel itineraries, bookings, and visa inquiries.
            </p>
          </div>
          <div style={{
            background: 'rgba(15, 23, 42, 0.03)',
            border: '1px solid rgba(15, 23, 42, 0.06)',
            padding: '10px 20px',
            borderRadius: '12px',
            fontSize: '13px',
            color: 'var(--color-text-muted)'
          }}>
            Account Email: <strong style={{ color: 'var(--color-text-main)' }}>{user.email}</strong>
          </div>
        </div>

        {/* Responsive Dashboard Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }} className="dashboard-grid">
          
          {/* Left Column: Manage Bookings & Requests */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            
            {/* Tab Selection */}
            <div style={{
              display: 'flex',
              gap: '12px',
              borderBottom: '1px solid rgba(15, 23, 42, 0.08)',
              marginBottom: '30px',
              paddingBottom: '10px'
            }}>
              <button
                onClick={() => setActiveSubTab('bookings')}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: activeSubTab === 'bookings' ? '3px solid var(--color-primary)' : '3px solid transparent',
                  color: activeSubTab === 'bookings' ? 'var(--color-text-main)' : 'var(--color-text-muted)',
                  padding: '10px 16px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <FaBookmark style={{ marginRight: '8px' }} />
                Booked Tours ({bookings.length})
              </button>
              <button
                onClick={() => setActiveSubTab('inquiries')}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: activeSubTab === 'inquiries' ? '3px solid var(--color-primary)' : '3px solid transparent',
                  color: activeSubTab === 'inquiries' ? 'var(--color-text-main)' : 'var(--color-text-muted)',
                  padding: '10px 16px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)'
                }}
              >
                <FaInbox style={{ marginRight: '8px' }} />
                Itinerary Requests ({inquiries.length})
              </button>
            </div>

            {/* Tab Contents */}
            {loading ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
                Retrieving details from operations deck...
              </div>
            ) : activeSubTab === 'bookings' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {bookings.length === 0 ? (
                  <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px', background: 'rgba(255,255,255,0.6)', border: '1px solid rgba(15, 23, 42, 0.05)' }}>
                    <FaPlaneDeparture size={40} color="var(--color-text-muted)" style={{ marginBottom: '14px' }} />
                    <h3 style={{ color: 'var(--color-text-main)', fontSize: '18px', marginBottom: '8px' }}>No Active Bookings</h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '380px', margin: '0 auto', lineHeight: '1.5' }}>
                      You haven't reserved any travel packages yet. Explore our frontpage deals to book a tour.
                    </p>
                    <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '20px', padding: '10px 20px', fontSize: '13px' }}>
                      Browse Packages
                    </button>
                  </div>
                ) : (
                  bookings.map((booking) => (
                    <div
                      key={booking._id}
                      className="glass-panel"
                      style={{
                        padding: '24px 30px',
                        background: 'rgba(255, 255, 255, 0.65)',
                        border: '1px solid rgba(15, 23, 42, 0.05)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '20px'
                      }}
                    >
                      <div>
                        <div style={{
                          display: 'inline-block',
                          background: booking.status === 'Confirmed' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(251, 191, 36, 0.1)',
                          border: booking.status === 'Confirmed' ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(251, 191, 36, 0.2)',
                          color: booking.status === 'Confirmed' ? '#10B981' : 'var(--color-accent-yellow)',
                          fontSize: '11px',
                          fontWeight: '700',
                          padding: '3px 8px',
                          borderRadius: '20px',
                          marginBottom: '10px'
                        }}>
                          {booking.status}
                        </div>
                        <h3 style={{ color: 'var(--color-text-main)', fontSize: '20px', fontWeight: '700' }}>
                          {booking.packageId?.title || 'Custom Tour Booking'}
                        </h3>
                        
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <FaGlobe size={11} />
                            {booking.packageId?.location || 'International'}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <FaCalendarAlt size={11} />
                            Reserved: {new Date(booking.bookingDate).toLocaleDateString()}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <FaUserFriends size={11} />
                            {booking.travelers} {booking.travelers === 1 ? 'Traveler' : 'Travelers'}
                          </span>
                        </div>
                        {booking.paymentMethod && booking.paymentMethod !== 'None' && (
                          <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '16px',
                            fontSize: '12px',
                            marginTop: '10px',
                            padding: '8px 12px',
                            background: 'rgba(15, 23, 42, 0.02)',
                            borderRadius: '8px',
                            border: '1px solid rgba(15, 23, 42, 0.04)',
                            width: 'fit-content'
                          }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-text-main)', fontWeight: '600' }}>
                              Method: {booking.paymentMethod}
                            </span>
                            {booking.transactionId && (
                              <span style={{ color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
                                Txn ID: {booking.transactionId}
                              </span>
                            )}
                            <span style={{
                              color: booking.paymentStatus === 'Paid' ? '#10B981' : '#F59E0B',
                              fontWeight: '700'
                            }}>
                              • {booking.paymentStatus === 'Paid' ? 'Paid' : 'Unpaid'}
                            </span>
                          </div>
                        )}
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', display: 'block' }}>Total Paid</span>
                          <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--color-primary)' }}>
                            ${booking.totalPrice}
                          </span>
                        </div>
                        <button
                          onClick={() => handleOpenEditBooking(booking)}
                          className="btn btn-secondary"
                          style={{
                            padding: '6px 14px',
                            fontSize: '13px',
                            display: 'flex',
                            gap: '6px',
                            alignItems: 'center'
                          }}
                        >
                          <FaEdit size={12} />
                          Edit Booking
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {inquiries.length === 0 ? (
                  <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px', background: 'rgba(255,255,255,0.6)', border: '1px solid rgba(15, 23, 42, 0.05)' }}>
                    <FaInbox size={40} color="var(--color-text-muted)" style={{ marginBottom: '14px' }} />
                    <h3 style={{ color: 'var(--color-text-main)', fontSize: '18px', marginBottom: '8px' }}>No Itinerary Requests</h3>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', maxWidth: '380px', margin: '0 auto', lineHeight: '1.5' }}>
                      You haven't submitted any custom travel schedules or contact inquiries.
                    </p>
                  </div>
                ) : (
                  inquiries.map((inq) => (
                    <div
                      key={inq._id}
                      className="glass-panel"
                      style={{
                        padding: '24px 30px',
                        background: 'rgba(255, 255, 255, 0.65)',
                        border: '1px solid rgba(15, 23, 42, 0.05)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <span style={{
                            background: inq.type === 'Custom Itinerary' ? 'rgba(139, 92, 246, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                            border: inq.type === 'Custom Itinerary' ? '1px solid rgba(139, 92, 246, 0.2)' : '1px solid rgba(16, 185, 129, 0.2)',
                            color: inq.type === 'Custom Itinerary' ? '#8B5CF6' : '#10B981',
                            fontSize: '11px',
                            fontWeight: '700',
                            padding: '3px 8px',
                            borderRadius: '20px'
                          }}>
                            {inq.type}
                          </span>
                          <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
                            Submitted: {new Date(inq.createdAt || Date.now()).toLocaleDateString()}
                          </span>
                        </div>
                        <span style={{
                          background: 'rgba(233, 96, 62, 0.1)',
                          color: 'var(--color-primary)',
                          fontSize: '12px',
                          fontWeight: '600',
                          padding: '3px 10px',
                          borderRadius: '20px'
                        }}>
                          Status: {inq.status}
                        </span>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '14px' }}>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ color: 'var(--color-text-main)', fontSize: '18px', fontWeight: '700' }}>
                            Route: {inq.fromDestination || 'Origin'} ➔ {inq.toDestination || 'Destination'}
                          </h3>

                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                            {inq.departureDate && (
                              <span>Departure Date: <strong>{new Date(inq.departureDate).toLocaleDateString()}</strong></span>
                            )}
                            {inq.travelClass && (
                              <span>Travel Class: <strong>{inq.travelClass}</strong></span>
                            )}
                          </div>
                        </div>

                        {inq.type === 'Custom Itinerary' && (
                          <button
                            onClick={() => handleOpenEditInquiry(inq)}
                            className="btn btn-secondary"
                            style={{
                              padding: '6px 14px',
                              fontSize: '13px',
                              display: 'flex',
                              gap: '6px',
                              alignItems: 'center'
                            }}
                          >
                            <FaEdit size={12} />
                            Edit Request
                          </button>
                        )}
                      </div>

                      {inq.message && (
                        <div style={{
                          background: 'rgba(15, 23, 42, 0.01)',
                          border: '1px solid rgba(15, 23, 42, 0.04)',
                          borderRadius: '8px',
                          padding: '12px 16px',
                          fontSize: '14px',
                          color: 'var(--color-text-muted)',
                          lineHeight: '1.5'
                        }}>
                          "{inq.message}"
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Right Column: Live Currency Converter API Widget */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }} className="dashboard-sidebar">
            
            <div className="glass-panel" style={{
              padding: '24px',
              background: 'rgba(255, 255, 255, 0.8)',
              border: '1px solid rgba(15, 23, 42, 0.08)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-primary)', fontWeight: '800', fontSize: '18px', marginBottom: '18px' }}>
                <FaCoins />
                <span>Currency Exchange</span>
              </div>

              {currencyLoading ? (
                <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', textAlign: 'center', padding: '20px 0' }}>
                  Loading exchange rates...
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>Source Amount</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input
                        type="number"
                        min="1"
                        value={currencyAmount}
                        onChange={(e) => setCurrencyAmount(e.target.value)}
                        style={converterInputStyle}
                      />
                      <select
                        value={baseCurrency}
                        onChange={(e) => setBaseCurrency(e.target.value)}
                        style={converterSelectStyle}
                      >
                        {supportedCurrencies.map(cur => (
                          <option key={cur} value={cur}>{cur}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
                    <FaArrowRight style={{ transform: 'rotate(90deg)' }} />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>Target Currency</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <div style={converterResultContainer}>
                        {conversionResult ? conversionResult : '0.00'}
                      </div>
                      <select
                        value={targetCurrency}
                        onChange={(e) => setTargetCurrency(e.target.value)}
                        style={converterSelectStyle}
                      >
                        {supportedCurrencies.map(cur => (
                          <option key={cur} value={cur}>{cur}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', textAlign: 'center', marginTop: '8px', borderTop: '1px solid rgba(15,23,42,0.06)', paddingTop: '10px' }}>
                    Live rates fetched automatically.<br />No account required.
                  </div>

                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* EDIT BOOKING MODAL */}
      {editBooking && (
        <div style={modalOverlayStyle} onClick={() => setEditBooking(null)}>
          <div className="glass-panel" style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <button style={closeButtonStyle} onClick={() => setEditBooking(null)}>
              <FaTimes />
            </button>

            <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '10px', color: 'var(--color-text-main)' }}>
              Edit Booking Details
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '20px' }}>
              Updating booking for: <strong>{editBooking.packageId?.title || 'Custom Tour'}</strong>
            </p>

            <form onSubmit={handleUpdateBooking} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>
                  Number of Travelers
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  required
                  value={editTravelers}
                  onChange={(e) => setEditTravelers(parseInt(e.target.value) || 1)}
                  style={inputStyle}
                />
              </div>

              <div style={{ background: 'rgba(15, 23, 42, 0.02)', padding: '14px', borderRadius: '10px', border: '1px solid rgba(15, 23, 42, 0.05)', marginTop: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', display: 'block' }}>Recalculated Price Estimate:</span>
                <strong style={{ fontSize: '20px', color: 'var(--color-primary)' }}>
                  ${Math.round(editTravelers * (editBooking.packageId?.price || (editBooking.totalPrice / (editBooking.travelers || 1))))}
                </strong>
              </div>

              <button
                type="submit"
                disabled={updatingBooking}
                className="btn btn-primary"
                style={{ width: '100%', padding: '14px', marginTop: '10px' }}
              >
                {updatingBooking ? 'Saving Changes...' : 'Save Booking Changes'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* EDIT INQUIRY MODAL */}
      {editInquiry && (
        <div style={modalOverlayStyle} onClick={() => setEditInquiry(null)}>
          <div className="glass-panel" style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
            <button style={closeButtonStyle} onClick={() => setEditInquiry(null)}>
              <FaTimes />
            </button>

            <h2 style={{ fontSize: '20px', fontWeight: '800', marginBottom: '20px', color: 'var(--color-text-main)' }}>
              Edit Itinerary Request
            </h2>

            <form onSubmit={handleUpdateInquiry} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>Flying From (Origin)</label>
                <input
                  type="text"
                  required
                  value={editInqForm.fromDestination}
                  onChange={(e) => setEditInqForm({ ...editInqForm, fromDestination: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>Flying To (Destination)</label>
                <input
                  type="text"
                  required
                  value={editInqForm.toDestination}
                  onChange={(e) => setEditInqForm({ ...editInqForm, toDestination: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>Departure Date</label>
                <input
                  type="date"
                  required
                  value={editInqForm.departureDate}
                  onChange={(e) => setEditInqForm({ ...editInqForm, departureDate: e.target.value })}
                  style={inputStyle}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>Travel Class</label>
                <select
                  value={editInqForm.travelClass}
                  onChange={(e) => setEditInqForm({ ...editInqForm, travelClass: e.target.value })}
                  style={inputStyle}
                >
                  <option value="Economy">Economy</option>
                  <option value="Premium Economy">Premium Economy</option>
                  <option value="Business">Business</option>
                  <option value="First Class">First Class</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: 'var(--color-text-muted)', fontWeight: '600', marginBottom: '6px' }}>Additional Message / Notes</label>
                <textarea
                  rows={3}
                  value={editInqForm.message}
                  onChange={(e) => setEditInqForm({ ...editInqForm, message: e.target.value })}
                  style={{ ...inputStyle, resize: 'none' }}
                />
              </div>

              <button
                type="submit"
                disabled={updatingInquiry}
                className="btn btn-primary"
                style={{ width: '100%', padding: '14px', marginTop: '10px' }}
              >
                {updatingInquiry ? 'Saving Changes...' : 'Save Request Changes'}
              </button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .dashboard-grid {
          grid-template-columns: 1fr;
        }
        @media (min-width: 992px) {
          .dashboard-grid {
            grid-template-columns: 1fr 340px !important;
          }
          .dashboard-sidebar {
            max-width: 340px !important;
          }
        }
        select option {
          color: #0F172A;
          background-color: #FFFFFF;
        }
      `}</style>

    </div>
  );
}

// Modal Styles
const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(5, 7, 12, 0.75)',
  backdropFilter: 'blur(8px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 100,
  padding: '20px'
};

const modalContentStyle = {
  width: '100%',
  maxWidth: '450px',
  background: '#FFF',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  padding: '36px 30px',
  position: 'relative',
  maxHeight: '90vh',
  overflowY: 'auto'
};

const closeButtonStyle = {
  position: 'absolute',
  top: '20px',
  right: '20px',
  background: 'none',
  border: 'none',
  color: 'var(--color-text-muted)',
  cursor: 'pointer',
  padding: '4px',
  fontSize: '18px'
};

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  borderRadius: '10px',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background: 'rgba(15, 23, 42, 0.03)',
  color: 'var(--color-text-main)',
  outline: 'none',
  fontSize: '14px',
  transition: 'var(--transition-smooth)'
};

// Converter Widget Styles
const converterInputStyle = {
  flex: 1,
  padding: '10px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background: 'rgba(15, 23, 42, 0.03)',
  color: 'var(--color-text-main)',
  outline: 'none',
  fontSize: '14px'
};

const converterSelectStyle = {
  width: '80px',
  padding: '10px 8px',
  borderRadius: '10px',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background: 'rgba(15, 23, 42, 0.03)',
  color: 'var(--color-text-main)',
  outline: 'none',
  fontSize: '14px',
  cursor: 'pointer'
};

const converterResultContainer = {
  flex: 1,
  padding: '10px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(15, 23, 42, 0.08)',
  background: 'rgba(16, 185, 129, 0.05)',
  color: '#10B981',
  fontWeight: '700',
  fontSize: '15px',
  display: 'flex',
  alignItems: 'center'
};

export default Dashboard;
