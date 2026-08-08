import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithGoogle, auth } from '../firebase';
import { FaTimes, FaEnvelope, FaLock, FaUser, FaGoogle } from 'react-icons/fa';

function AuthModal({ isOpen, onClose, activeTab, setActiveTab }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle(auth);
      setEmail('');
      setPassword('');
      setName('');
      onClose();
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred during Google authentication.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (activeTab === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        // If it's the real Firebase, we can update the profile display name
        if (cred.user && cred.user.updateProfile) {
          await cred.user.updateProfile({ displayName: name });
        }
      }
      setEmail('');
      setPassword('');
      setName('');
      onClose();
    } catch (err) {
      console.error(err);
      let errMsg = err.message || 'An error occurred during authentication.';
      if (err.code === 'auth/wrong-password') errMsg = 'Incorrect password.';
      if (err.code === 'auth/user-not-found') errMsg = 'No account found with this email.';
      if (err.code === 'auth/email-already-in-use') errMsg = 'This email is already in use.';
      if (err.code === 'auth/weak-password') errMsg = 'Password should be at least 6 characters.';
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { scale: 0.9, opacity: 0, y: 20 },
    visible: { scale: 1, opacity: 1, y: 0, transition: { type: 'spring', damping: 25, stiffness: 350 } }
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={overlayVariants}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(5, 7, 12, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 100,
          padding: '20px'
        }}
        onClick={onClose}
      >
        <motion.div
          className="glass-panel"
          variants={modalVariants}
          style={{
            width: '100%',
            maxWidth: '420px',
            background: 'rgba(255, 255, 255, 0.98)',
            border: '1px solid rgba(15, 23, 42, 0.08)',
            padding: '36px 30px',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'none',
              border: 'none',
              color: 'var(--color-text-muted)',
              cursor: 'pointer',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--color-text-main)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}
          >
            <FaTimes size={18} />
          </button>

          {/* Logo Title */}
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '24px',
              color: 'var(--color-text-main)',
              letterSpacing: '-0.5px'
            }}>
              Travel Agency<span style={{ color: 'var(--color-primary)' }}>.</span>
            </span>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '13px', marginTop: '4px' }}>
              Your key to smart and custom journeys
            </p>
          </div>

          {/* Tabs */}
          <div style={{
            display: 'flex',
            background: 'rgba(15, 23, 42, 0.03)',
            borderRadius: '10px',
            padding: '4px',
            marginBottom: '24px'
          }}>
            <button
              onClick={() => { setActiveTab('login'); setError(''); }}
              style={{
                flex: 1,
                background: activeTab === 'login' ? 'var(--color-primary)' : 'none',
                border: 'none',
                color: activeTab === 'login' ? '#FFF' : 'var(--color-text-muted)',
                padding: '10px',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              Log In
            </button>
            <button
              onClick={() => { setActiveTab('signup'); setError(''); }}
              style={{
                flex: 1,
                background: activeTab === 'signup' ? 'var(--color-primary)' : 'none',
                border: 'none',
                color: activeTab === 'signup' ? '#FFF' : 'var(--color-text-muted)',
                padding: '10px',
                borderRadius: '8px',
                fontWeight: '600',
                fontSize: '14px',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              color: '#EF4444',
              borderRadius: '8px',
              padding: '10px 14px',
              fontSize: '13px',
              marginBottom: '16px',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {activeTab === 'signup' && (
              <div style={{ position: 'relative' }}>
                <FaUser style={{
                  position: 'absolute',
                  left: '14px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-muted)'
                }} size={14} />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px 12px 40px',
                    borderRadius: '10px',
                    border: '1px solid rgba(15, 23, 42, 0.08)',
                    background: 'rgba(15, 23, 42, 0.03)',
                    color: 'var(--color-text-main)',
                    outline: 'none',
                    fontSize: '14px',
                    transition: 'var(--transition-smooth)'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(15, 23, 42, 0.08)'}
                />
              </div>
            )}

            <div style={{ position: 'relative' }}>
              <FaEnvelope style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-text-muted)'
              }} size={14} />
              <input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 40px',
                  borderRadius: '10px',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  background: 'rgba(15, 23, 42, 0.03)',
                  color: 'var(--color-text-main)',
                  outline: 'none',
                  fontSize: '14px',
                  transition: 'var(--transition-smooth)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(15, 23, 42, 0.08)'}
              />
            </div>

            <div style={{ position: 'relative' }}>
              <FaLock style={{
                position: 'absolute',
                left: '14px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--color-text-muted)'
              }} size={14} />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px 12px 40px',
                  borderRadius: '10px',
                  border: '1px solid rgba(15, 23, 42, 0.08)',
                  background: 'rgba(15, 23, 42, 0.03)',
                  color: 'var(--color-text-main)',
                  outline: 'none',
                  fontSize: '14px',
                  transition: 'var(--transition-smooth)'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--color-primary)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(15, 23, 42, 0.08)'}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary"
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '15px',
                marginTop: '10px',
                opacity: loading ? 0.7 : 1,
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'Processing...' : activeTab === 'login' ? 'Log In' : 'Sign Up'}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', margin: '16px 0', color: 'var(--color-text-muted)', fontSize: '13px' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(15, 23, 42, 0.08)' }} />
            <span style={{ padding: '0 10px' }}>or</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(15, 23, 42, 0.08)' }} />
          </div>

          {/* Google Sign In Button */}
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid rgba(15, 23, 42, 0.15)',
              borderRadius: '10px',
              background: '#FFF',
              color: 'var(--color-text-main)',
              fontWeight: '600',
              fontSize: '14px',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'var(--transition-smooth)'
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(15, 23, 42, 0.02)'}
            onMouseLeave={(e) => e.target.style.background = '#FFF'}
          >
            <FaGoogle color="#4285F4" size={16} />
            Continue with Google
          </button>

          <div style={{
            textAlign: 'center',
            marginTop: '20px',
            fontSize: '13px',
            color: 'var(--color-text-muted)'
          }}>
            {activeTab === 'login' ? (
              <>
                Don't have an account?{' '}
                <button
                  onClick={() => { setActiveTab('signup'); setError(''); }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-primary)',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Create one
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  onClick={() => { setActiveTab('login'); setError(''); }}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--color-primary)',
                    fontWeight: '600',
                    cursor: 'pointer'
                  }}
                >
                  Log In
                </button>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default AuthModal;
