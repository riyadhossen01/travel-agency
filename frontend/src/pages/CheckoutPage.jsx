import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaMapMarkerAlt,
  FaClock,
  FaArrowLeft,
  FaCreditCard,
  FaPaypal,
  FaLock,
  FaCheckCircle,
  FaExclamationTriangle,
  FaPlane,
  FaHotel,
  FaUtensils,
  FaAddressCard
} from 'react-icons/fa';

function CheckoutPage({ user, openAuth }) {
  const { packageId } = useParams();
  const navigate = useNavigate();

  const [pkg, setPkg] = useState(null);
  const [loadingPkg, setLoadingPkg] = useState(true);
  const [errorPkg, setErrorPkg] = useState('');

  // Checkout Steps: 1 = Booking/Buy Details, 2 = Payment Details, 3 = Processing, 4 = Result
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [bookingStatus, setBookingStatus] = useState(''); // 'success' or 'error'
  const [createdBooking, setCreatedBooking] = useState(null);

  // Step 1: Buy Details State
  const [travelers, setTravelers] = useState(1);
  const [passengerName, setPassengerName] = useState(user?.displayName || '');
  const [passengerEmail, setPassengerEmail] = useState(user?.email || '');
  const [passengerPhone, setPassengerPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  // Step 2: Payment State
  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card', 'paypal'
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');
  const [paypalPassword, setPaypalPassword] = useState('');

  // Status & Validation
  const [errors, setErrors] = useState({});
  const [processingStatus, setProcessingStatus] = useState('');

  // Force login check
  useEffect(() => {
    if (!user) {
      navigate('/packages');
      openAuth('login');
    }
  }, [user, navigate, openAuth]);

  // Fetch package details
  useEffect(() => {
    const fetchPackageDetails = async () => {
      try {
        const response = await fetch(`/api/packages/${packageId}`);
        if (!response.ok) throw new Error('Failed to retrieve package information.');
        const data = await response.json();
        setPkg(data);
      } catch (err) {
        console.error(err);
        setErrorPkg('Unable to load package details. Please return to packages list.');
      } finally {
        setLoadingPkg(false);
      }
    };
    if (packageId) {
      fetchPackageDetails();
    }
  }, [packageId]);

  // Sync user details if they load dynamically
  useEffect(() => {
    if (user) {
      if (!passengerName) setPassengerName(user.displayName || '');
      if (!passengerEmail) setPassengerEmail(user.email || '');
    }
  }, [user, passengerName, passengerEmail]);

  const getInclusionIcon = (inc) => {
    const lower = inc.toLowerCase();
    if (lower.includes('flight')) return <FaPlane />;
    if (lower.includes('hotel')) return <FaHotel />;
    if (lower.includes('meal')) return <FaUtensils />;
    return <FaAddressCard />;
  };

  const validateStep1 = () => {
    const errs = {};
    if (!passengerName.trim()) errs.passengerName = 'Passenger name is required';
    if (!passengerEmail.trim() || !/\S+@\S+\.\S+/.test(passengerEmail)) {
      errs.passengerEmail = 'A valid email address is required';
    }
    if (!passengerPhone.trim()) {
      errs.passengerPhone = 'Phone number is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs = {};
    if (paymentMethod === 'card') {
      if (!cardName.trim()) errs.cardName = 'Cardholder name is required';
      const cleanCard = cardNumber.replace(/\s+/g, '');
      if (!/^\d{16}$/.test(cleanCard)) errs.cardNumber = 'Card number must be 16 digits';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
        errs.cardExpiry = 'Expiration date must be MM/YY';
      }
      if (!/^\d{3}$/.test(cardCvv)) errs.cardCvv = 'CVV must be 3 digits';
    } else if (paymentMethod === 'paypal') {
      if (!paypalEmail.trim() || !/\S+@\S+\.\S+/.test(paypalEmail)) {
        errs.paypalEmail = 'Valid PayPal email is required';
      }
      if (!paypalPassword) errs.paypalPassword = 'Password is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleProceedToPayment = () => {
    if (validateStep1()) {
      setCheckoutStep(2);
    }
  };

  const handleConfirmBooking = async () => {
    if (!validateStep2()) return;

    setCheckoutStep(3); // Start Processing

    const steps = [
      'Establishing secure SSL payment tunnel...',
      `Authorizing transaction via ${paymentMethod === 'card' ? 'Visa/Mastercard Gateway' : 'PayPal Vault'}...`,
      'Registering reservation details with flight & hotel partners...',
      'Generating digital e-ticket invoices...'
    ];

    for (let i = 0; i < steps.length; i++) {
      setProcessingStatus(steps[i]);
      await new Promise(resolve => setTimeout(resolve, 600));
    }

    const randomHex = Math.random().toString(36).substring(2, 8).toUpperCase();
    const txnPrefix = paymentMethod === 'card' ? 'TXN-CARD' : 'TXN-PAY';
    const transactionId = `${txnPrefix}-${randomHex}`;
    const paymentMethodLabel = paymentMethod === 'card' ? 'Credit Card' : 'PayPal';

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.uid,
          userEmail: passengerEmail,
          userName: passengerName,
          packageId: pkg._id,
          travelers: travelers,
          totalPrice: pkg.price * travelers,
          paymentMethod: paymentMethodLabel,
          transactionId: transactionId,
          paymentStatus: 'Paid'
        })
      });

      if (response.ok) {
        const resultData = await response.json();
        setCreatedBooking(resultData);
        setBookingStatus('success');
      } else {
        setBookingStatus('error');
      }
    } catch (err) {
      console.error(err);
      setBookingStatus('error');
    } finally {
      setCheckoutStep(4); // Final screen
    }
  };

  if (loadingPkg) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', background: 'var(--color-bg)', color: 'var(--color-primary)' }}>
        <div className="spinner" style={{ width: '40px', height: '40px', border: '3px solid rgba(245, 52, 3, 0.1)', borderTop: '3px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ marginTop: '16px', fontSize: '15px', fontWeight: '500', color: 'var(--color-text-muted)' }}>Retrieving tour information...</p>
      </div>
    );
  }

  if (errorPkg || !pkg) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <FaExclamationTriangle size={48} color="#EF4444" style={{ marginBottom: '16px' }} />
        <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>Package Error</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '24px' }}>{errorPkg || 'Selected package could not be loaded.'}</p>
        <button onClick={() => navigate('/packages')} className="btn btn-primary">Return to Packages</button>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '90vh', padding: '60px 0' }}>
      <div className="container">
        
        {/* Navigation Indicator / Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px' }}>
          <button 
            onClick={() => checkoutStep > 1 ? setCheckoutStep(checkoutStep - 1) : navigate('/packages')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', fontWeight: '600', fontSize: '14px', transition: 'var(--transition-smooth)' }}
            onMouseEnter={(e) => e.target.style.color = 'var(--color-primary)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}
          >
            <FaArrowLeft size={12} />
            Back to {checkoutStep === 2 ? 'Details' : 'Tours'}
          </button>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <span style={{ fontSize: '13px', fontWeight: '700', color: checkoutStep === 1 ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>1. Buy Info</span>
            <div style={{ width: '30px', height: '1.5px', background: 'rgba(15, 23, 42, 0.1)' }} />
            <span style={{ fontSize: '13px', fontWeight: '700', color: checkoutStep === 2 ? 'var(--color-primary)' : 'var(--color-text-muted)' }}>2. Payment</span>
          </div>
        </div>

        {/* Content Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px', alignItems: 'start' }} className="checkout-grid">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: BUY SECTION (RESERVATION DETAILS) */}
            {checkoutStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}
                className="checkout-columns"
              >
                {/* Left Form Column */}
                <div className="glass-panel" style={{ padding: '36px 30px', background: 'var(--color-bg-card)', border: '1.5px solid var(--color-border)', boxShadow: '0 8px 30px rgba(15, 23, 42, 0.03)' }}>
                  <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-text-main)', marginBottom: '6px' }}>Passenger & Reservation Info</h2>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginBottom: '28px' }}>Please complete the booking form with accurate details.</p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    {/* Traveler count */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(15, 23, 42, 0.02)', padding: '16px 20px', borderRadius: '12px', border: '1px solid rgba(15, 23, 42, 0.05)' }}>
                      <div>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-main)', display: 'block' }}>Number of Travelers</span>
                        <span style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>Price dynamically updates</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <button
                          onClick={() => setTravelers(Math.max(1, travelers - 1))}
                          style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(15, 23, 42, 0.1)', background: '#FFF', cursor: 'pointer', fontSize: '16px', fontWeight: '700', transition: 'var(--transition-smooth)' }}
                        >-</button>
                        <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--color-text-main)', width: '20px', textAlign: 'center' }}>{travelers}</span>
                        <button
                          onClick={() => setTravelers(travelers + 1)}
                          style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid rgba(15, 23, 42, 0.1)', background: '#FFF', cursor: 'pointer', fontSize: '16px', fontWeight: '700', transition: 'var(--transition-smooth)' }}
                        >+</button>
                      </div>
                    </div>

                    {/* Passenger Name */}
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Lead Passenger Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={passengerName}
                        onChange={(e) => setPassengerName(e.target.value)}
                        style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.passengerName ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px' }}
                      />
                      {errors.passengerName && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.passengerName}</span>}
                    </div>

                    {/* Passenger Email */}
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Contact Email Address</label>
                      <input
                        type="email"
                        placeholder="johndoe@example.com"
                        value={passengerEmail}
                        onChange={(e) => setPassengerEmail(e.target.value)}
                        style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.passengerEmail ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px' }}
                      />
                      {errors.passengerEmail && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.passengerEmail}</span>}
                    </div>

                    {/* Passenger Phone */}
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Contact Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 019-2834"
                        value={passengerPhone}
                        onChange={(e) => setPassengerPhone(e.target.value)}
                        style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.passengerPhone ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px' }}
                      />
                      {errors.passengerPhone && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.passengerPhone}</span>}
                    </div>

                    {/* Special Requests */}
                    <div>
                      <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Special Requests / Custom Dietary Needs (Optional)</label>
                      <textarea
                        rows="3"
                        placeholder="Example: Vegetarian meals, wheelchair assistance, hotel room preference, etc."
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px', resize: 'vertical' }}
                      />
                    </div>

                    <button
                      onClick={handleProceedToPayment}
                      className="btn btn-primary"
                      style={{ width: '100%', padding: '14px', marginTop: '10px', fontSize: '15px' }}
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </div>

                {/* Right Info Sidebar (Package Details) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {/* Summary Card */}
                  <div className="glass-panel" style={{ padding: '24px', background: 'var(--color-bg-card)', border: '1.5px solid var(--color-border)', borderRadius: '12px' }}>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-primary)', fontWeight: '700', letterSpacing: '1px' }}>Selected Tour</span>
                    <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text-main)', marginTop: '4px' }}>{pkg.title}</h3>
                    
                    <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaClock size={12} color="var(--color-primary)" />
                        {pkg.duration}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FaMapMarkerAlt size={12} color="var(--color-primary)" />
                        {pkg.location}
                      </span>
                    </div>

                    <div style={{ borderTop: '1px solid rgba(15, 23, 42, 0.06)', margin: '18px 0' }} />

                    {/* Inclusions */}
                    <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--color-text-main)', marginBottom: '8px' }}>Tour Inclusions:</h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                      {pkg.inclusions?.map((inc, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(15, 23, 42, 0.02)', padding: '6px 12px', borderRadius: '20px', fontSize: '12px', border: '1px solid rgba(15,23,42,0.05)', color: 'var(--color-text-main)' }}>
                          <span style={{ display: 'flex', color: 'var(--color-primary)' }}>{getInclusionIcon(inc)}</span>
                          {inc}
                        </div>
                      ))}
                    </div>

                    {/* Experience Info */}
                    <p style={{ background: 'linear-gradient(135deg, rgba(255, 111, 63, 0.05) 0%, rgba(255, 143, 107, 0.05) 100%)', border: '1px solid rgba(255,111,63,0.1)', padding: '12px 16px', borderRadius: '10px', fontSize: '12px', color: 'var(--color-text-main)', lineHeight: '1.5' }}>
                      <strong>Experience Highlights:</strong> {pkg.experience}
                    </p>
                  </div>

                  {/* Pricing Summary Card */}
                  <div className="glass-panel" style={{ padding: '24px', background: 'var(--color-bg-card)', border: '1.5px solid var(--color-border)', borderRadius: '12px' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-main)', marginBottom: '14px' }}>Checkout Receipt</h4>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Tour Price ({travelers} × ${pkg.price})</span>
                        <span style={{ color: 'var(--color-text-main)' }}>${pkg.price * travelers}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Booking Processing Fee</span>
                        <span style={{ color: 'var(--color-text-main)' }}>$0.00</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Taxes & VAT (0%)</span>
                        <span style={{ color: 'var(--color-text-main)' }}>$0.00</span>
                      </div>
                      
                      <div style={{ borderTop: '1px solid rgba(15, 23, 42, 0.08)', margin: '8px 0' }} />
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-main)' }}>Total Amount</span>
                        <span style={{ fontSize: '26px', fontWeight: '800', color: 'var(--color-primary)' }}>${pkg.price * travelers}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: PAYMENT SECTION */}
            {checkoutStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3 }}
                style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '30px' }}
                className="checkout-columns"
              >
                {/* Left Form Column (Payment Details) */}
                <div className="glass-panel" style={{ padding: '36px 30px', background: 'var(--color-bg-card)', border: '1.5px solid var(--color-border)', boxShadow: '0 8px 30px rgba(15, 23, 42, 0.03)' }}>
                  <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--color-text-main)', marginBottom: '6px' }}>Secure Payment Information</h2>
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginBottom: '28px' }}>Select a secure channel to process your booking ticket fee.</p>

                  {/* Payment Method Selector */}
                  <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                    <button
                      onClick={() => { setPaymentMethod('card'); setErrors({}); }}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        padding: '14px',
                        borderRadius: '10px',
                        border: paymentMethod === 'card' ? '2.5px solid var(--color-primary)' : '1px solid var(--color-border)',
                        background: paymentMethod === 'card' ? 'rgba(245, 52, 3, 0.03)' : 'var(--color-bg)',
                        color: paymentMethod === 'card' ? 'var(--color-primary)' : 'var(--color-text-muted)',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <FaCreditCard size={16} />
                      Credit / Debit Card
                    </button>
                    <button
                      onClick={() => { setPaymentMethod('paypal'); setErrors({}); }}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '10px',
                        padding: '14px',
                        borderRadius: '10px',
                        border: paymentMethod === 'paypal' ? '2.5px solid #003087' : '1px solid var(--color-border)',
                        background: paymentMethod === 'paypal' ? 'rgba(0, 48, 135, 0.03)' : 'var(--color-bg)',
                        color: paymentMethod === 'paypal' ? '#003087' : 'var(--color-text-muted)',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)'
                      }}
                    >
                      <FaPaypal size={16} />
                      PayPal
                    </button>
                  </div>

                  {/* Forms */}
                  <div style={{ marginBottom: '28px' }}>
                    
                    {/* Card Form */}
                    {paymentMethod === 'card' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Cardholder Name</label>
                          <input
                            type="text"
                            placeholder="John Doe"
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.cardName ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px' }}
                          />
                          {errors.cardName && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.cardName}</span>}
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Card Number</label>
                          <div style={{ position: 'relative' }}>
                            <input
                              type="text"
                              placeholder="4111 2222 3333 4444"
                              maxLength="19"
                              value={cardNumber}
                              onChange={(e) => {
                                const v = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
                                const matches = v.match(/\d{4,16}/g);
                                const match = (matches && matches[0]) || '';
                                const parts = [];
                                for (let i=0, len=match.length; i<len; i+=4) {
                                  parts.push(match.substring(i, i+4));
                                }
                                setCardNumber(parts.length > 0 ? parts.join(' ') : v);
                              }}
                              style={{ width: '100%', padding: '12px 16px 12px 42px', borderRadius: '8px', border: errors.cardNumber ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px' }}
                            />
                            <FaCreditCard style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                          </div>
                          {errors.cardNumber && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.cardNumber}</span>}
                        </div>

                        <div style={{ display: 'flex', gap: '16px' }}>
                          <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Expiration Date</label>
                            <input
                              type="text"
                              placeholder="MM/YY"
                              maxLength="5"
                              value={cardExpiry}
                              onChange={(e) => {
                                let val = e.target.value.replace(/[^0-9]/g, '');
                                if (val.length >= 2) {
                                  val = val.slice(0, 2) + '/' + val.slice(2, 4);
                                }
                                setCardExpiry(val);
                              }}
                              style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.cardExpiry ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px', textAlign: 'center' }}
                            />
                            {errors.cardExpiry && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.cardExpiry}</span>}
                          </div>

                          <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>CVV</label>
                            <input
                              type="password"
                              placeholder="123"
                              maxLength="3"
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                              style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.cardCvv ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px', textAlign: 'center' }}
                            />
                            {errors.cardCvv && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.cardCvv}</span>}
                          </div>
                        </div>

                        <button
                          onClick={handleConfirmBooking}
                          className="btn btn-primary"
                          style={{ width: '100%', padding: '14px', marginTop: '10px', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                          <FaLock size={12} />
                          Authorize Payment of ${pkg.price * travelers}
                        </button>
                      </div>
                    )}

                    {/* PayPal Form */}
                    {paymentMethod === 'paypal' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>PayPal Email Address</label>
                          <input
                            type="email"
                            placeholder="paypal-member@example.com"
                            value={paypalEmail}
                            onChange={(e) => setPaypalEmail(e.target.value)}
                            style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.paypalEmail ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px' }}
                          />
                          {errors.paypalEmail && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.paypalEmail}</span>}
                        </div>

                        <div>
                          <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--color-text-main)', marginBottom: '6px' }}>Password</label>
                          <input
                            type="password"
                            placeholder="••••••••"
                            value={paypalPassword}
                            onChange={(e) => setPaypalPassword(e.target.value)}
                            style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: errors.paypalPassword ? '1.5px solid #EF4444' : '1.5px solid var(--color-border)', outline: 'none', background: 'var(--color-bg)', fontSize: '14px' }}
                          />
                          {errors.paypalPassword && <span style={{ color: '#EF4444', fontSize: '11px', marginTop: '4px', display: 'block' }}>{errors.paypalPassword}</span>}
                        </div>

                        <button
                          onClick={handleConfirmBooking}
                          className="btn"
                          style={{
                            width: '100%',
                            padding: '14px',
                            marginTop: '10px',
                            background: '#FFC439',
                            color: '#111',
                            border: 'none',
                            borderRadius: '8px',
                            fontWeight: '750',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            fontSize: '15px'
                          }}
                        >
                          <FaPaypal size={14} />
                          Pay with PayPal (${pkg.price * travelers})
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Order Confirmation Receipt */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="glass-panel" style={{ padding: '24px', background: 'var(--color-bg-card)', border: '1.5px solid var(--color-border)', borderRadius: '12px' }}>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--color-primary)', fontWeight: '700', letterSpacing: '1px' }}>Order Receipt</span>
                    
                    <div style={{ borderBottom: '1px dashed rgba(15, 23, 42, 0.1)', margin: '14px 0', paddingBottom: '12px' }}>
                      <span style={{ display: 'block', fontSize: '15px', fontWeight: '800', color: 'var(--color-text-main)' }}>{pkg.title}</span>
                      <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>Location: {pkg.location} | {pkg.duration}</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: 'var(--color-text-muted)', marginBottom: '14px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Lead Passenger:</span>
                        <strong style={{ color: 'var(--color-text-main)' }}>{passengerName}</strong>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Contact Info:</span>
                        <span style={{ color: 'var(--color-text-main)' }}>{passengerPhone}</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Total Travelers:</span>
                        <span style={{ color: 'var(--color-text-main)' }}>{travelers} {travelers === 1 ? 'Person' : 'People'}</span>
                      </div>
                      {specialRequests && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', background: 'rgba(15, 23, 42, 0.02)', padding: '10px', borderRadius: '6px' }}>
                          <span style={{ fontSize: '11px', fontWeight: '700' }}>Special Instructions:</span>
                          <span style={{ fontSize: '11px', color: 'var(--color-text-main)', fontStyle: 'italic' }}>"{specialRequests}"</span>
                        </div>
                      )}
                    </div>

                    <div style={{ borderTop: '1.5px solid rgba(15, 23, 42, 0.08)', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--color-text-main)' }}>Grand Total:</span>
                      <span style={{ fontSize: '26px', fontWeight: '800', color: 'var(--color-primary)' }}>${pkg.price * travelers}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 3: PAYMENT PROCESSING ANIMATION */}
            {checkoutStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ maxWidth: '500px', margin: '40px auto', textAlign: 'center', padding: '40px 30px' }}
                className="glass-panel"
              >
                <div style={{ width: '60px', height: '60px', border: '5px solid rgba(255, 111, 63, 0.1)', borderTop: '5px solid var(--color-primary)', borderRadius: '50%', animation: 'spin 1s linear infinite', margin: '0 auto 24px auto' }} />
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--color-text-main)', marginBottom: '8px' }}>Processing Your Secure Order</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', height: '40px', lineHeight: '1.5' }}>{processingStatus}</p>
                <span style={{ display: 'block', fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '20px', fontStyle: 'italic' }}>Encrypting credentials. Please do not close or back key this tab.</span>
              </motion.div>
            )}

            {/* STEP 4: CHECKOUT RESULT PAGE */}
            {checkoutStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                style={{ maxWidth: '600px', margin: '20px auto' }}
              >
                {bookingStatus === 'success' ? (
                  <div className="glass-panel" style={{ padding: '40px 30px', textAlign: 'center', border: '1.5px solid var(--color-border)', background: 'var(--color-bg-card)', boxShadow: '0 8px 35px rgba(16, 185, 129, 0.05)' }}>
                    <FaCheckCircle size={56} color="#10B981" style={{ marginBottom: '20px' }} />
                    <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--color-text-main)', marginBottom: '6px' }}>Booking & Payment Successful!</h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', lineHeight: '1.6', maxWidth: '440px', margin: '0 auto 30px auto' }}>
                      Your reservation for <strong>{pkg.title}</strong> has been finalized. A secure receipt voucher has been dispatched to <strong>{passengerEmail}</strong>.
                    </p>

                    {/* Receipt breakdown */}
                    <div style={{ background: 'rgba(15, 23, 42, 0.02)', border: '1px solid rgba(15, 23, 42, 0.06)', borderRadius: '12px', padding: '20px', textAlign: 'left', marginBottom: '32px' }}>
                      <h4 style={{ fontSize: '13px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px', color: 'var(--color-text-muted)' }}>Ticket Receipt Details</h4>
                      
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px 20px', fontSize: '13px' }}>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '11px' }}>TRANSACTION CODE:</span>
                          <strong style={{ color: 'var(--color-text-main)' }}>{createdBooking?.transactionId}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '11px' }}>BOOKING STATUS:</span>
                          <span style={{ color: '#10B981', fontWeight: '700' }}>{createdBooking?.status || 'Confirmed'}</span>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '11px' }}>PASSENGER NAME:</span>
                          <strong style={{ color: 'var(--color-text-main)' }}>{passengerName}</strong>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '11px' }}>TOTAL TRAVELERS:</span>
                          <span style={{ color: 'var(--color-text-main)' }}>{travelers} {travelers === 1 ? 'Adult' : 'Adults'}</span>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '11px' }}>TOUR PACKAGE:</span>
                          <span style={{ color: 'var(--color-text-main)' }}>{pkg.title}</span>
                        </div>
                        <div>
                          <span style={{ color: 'var(--color-text-muted)', display: 'block', fontSize: '11px' }}>PAID VIA:</span>
                          <span style={{ color: 'var(--color-text-main)' }}>{createdBooking?.paymentMethod}</span>
                        </div>
                      </div>
                      
                      <div style={{ borderTop: '1px dashed rgba(15, 23, 42, 0.1)', marginTop: '16px', paddingTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--color-text-muted)' }}>TOTAL PAID:</span>
                        <strong style={{ fontSize: '20px', color: 'var(--color-primary)' }}>${pkg.price * travelers}</strong>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                      <button onClick={() => navigate('/dashboard')} className="btn btn-secondary" style={{ padding: '12px 24px' }}>
                        View in Dashboard
                      </button>
                      <button onClick={() => navigate('/packages')} className="btn btn-primary" style={{ padding: '12px 24px' }}>
                        Browse More Tours
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="glass-panel" style={{ padding: '40px 30px', textAlign: 'center', border: '1.5px solid var(--color-border)', background: 'var(--color-bg-card)', boxShadow: '0 8px 35px rgba(239, 68, 68, 0.05)' }}>
                    <FaExclamationTriangle size={56} color="#EF4444" style={{ marginBottom: '20px' }} />
                    <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--color-text-main)', marginBottom: '6px' }}>Booking Registration Failed</h2>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '14px', lineHeight: '1.6', maxWidth: '440px', margin: '0 auto 30px auto' }}>
                      We encountered an issue registering your reservation with our server logs. Your payment was not processed. Please try again.
                    </p>
                    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                      <button onClick={() => setCheckoutStep(2)} className="btn btn-secondary" style={{ padding: '12px 24px' }}>
                        Return to Payment
                      </button>
                      <button onClick={() => setCheckoutStep(1)} className="btn btn-primary" style={{ padding: '12px 24px' }}>
                        Modify Booking Info
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>

        </div>
      </div>
      
      {/* Page styling additions */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .checkout-grid {
          max-width: 1000px;
          margin: 0 auto;
        }
        @media (min-width: 992px) {
          .checkout-columns {
            display: grid;
            grid-template-columns: 1.4fr 1fr !important;
            align-items: start;
            gap: 30px;
          }
        }
      `}</style>
    </div>
  );
}

export default CheckoutPage;
