import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Features from './components/Features';
import ChoosePath from './components/ChoosePath';
import HowItWorks from './components/HowItWorks';
import About from './components/About';
import Footer from './components/Footer';
import HireSpecialist from './components/HireSpecialist';
import SpecialtyListing from './components/SpecialtyListing';
import SpecialistPortfolio from './components/SpecialistPortfolio';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import JoinRoundtable from './components/JoinRoundtable';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stone-950">
        <Navigation />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <Features />
              <ChoosePath />
              <About />
              <Footer />
            </>
          } />
          <Route path="/hire-specialist" element={<HireSpecialist />} />
          <Route path="/specialists/:specialty" element={<SpecialtyListing />} />
          <Route path="/specialists/:specialty/:specialistId" element={<SpecialistPortfolio />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/join-roundtable" element={<JoinRoundtable />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;