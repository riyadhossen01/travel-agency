import React from 'react';
import Hero from '../components/Hero';
import SearchWidget from '../components/SearchWidget';
import Trustpoint from '../components/Trustpoint';
import Services from '../components/Services';
import Packages from '../components/Packages';
import Destinations from '../components/Destinations';
import Testimonials from '../components/Testimonials';

function Home({ user, openAuth }) {
  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh', paddingBottom: '40px' }}>
      {/* 1. Hero Section */}
      <Hero openAuth={openAuth} />

      {/* 2. Floating Search Widget */}
      <SearchWidget user={user} />

      {/* 3. About/Trust points Section */}
      <Trustpoint />

      {/* 4. Services Grid */}
      <Services />

      {/* 5. Tour Packages Carousel */}
      <Packages user={user} openAuth={openAuth} />

      {/* 6. Destinations Slider */}
      <Destinations />

      {/* 7. Testimonials Review Slider */}
      <Testimonials />
    </div>
  );
}

export default Home;
