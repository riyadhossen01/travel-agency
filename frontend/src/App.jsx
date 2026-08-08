import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { auth, onAuthStateChanged } from './firebase';
import Header from './components/Header';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import PackagesPage from './pages/PackagesPage';
import DestinationsPage from './pages/DestinationsPage';
import ServicesPage from './pages/ServicesPage';
import VisaPage from './pages/VisaPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState('login');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const openAuth = (tab = 'login') => {
    setAuthModalTab(tab);
    setAuthModalOpen(true);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        backgroundColor: '#0B0F19',
        color: '#FF6F3F',
        fontFamily: "'Outfit', sans-serif"
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          border: '4px solid rgba(255, 111, 63, 0.1)',
          borderTop: '4px solid #FF6F3F',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
          marginBottom: '20px'
        }} />
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
        <span style={{ fontSize: '18px', fontWeight: '500', color: '#F9FAFB' }}>Loading Travel Agency...</span>
      </div>
    );
  }

  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Header user={user} openAuth={openAuth} />
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home user={user} openAuth={openAuth} />} />
            <Route path="/packages" element={<PackagesPage user={user} openAuth={openAuth} />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/visa-support" element={<VisaPage user={user} />} />
            <Route path="/contact" element={<ContactPage user={user} />} />
            <Route path="/dashboard" element={<Dashboard user={user} openAuth={openAuth} />} />
            <Route path="/checkout/:packageId" element={<CheckoutPage user={user} openAuth={openAuth} />} />
          </Routes>
        </main>
        <Footer />
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          activeTab={authModalTab}
          setActiveTab={setAuthModalTab}
        />
      </div>
    </Router>
  );
}

export default App;
