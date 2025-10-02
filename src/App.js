import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import HeroSection from "./components/HeroSection";
import ProblemSolutionSection from "./components/ProblemSolutionSection";
import FeaturesSection from "./components/FeaturesSection";
import WhyChooseUsSection from "./components/WhyChooseUsSection";
import TestimonialsSection from "./components/TestimonialsSection";
import PricingSection from "./components/PricingSection";
import IntegrationsSection from "./components/IntegrationsSection";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import PricingDetails from "./pages/PricingDetails";
import DemoBooking from "./pages/DemoBooking";

const LandingPage = () => {
  return (
    <div className="landing-page" style={{ backgroundColor: 'var(--bg-page)' }}>
      <Navigation />
      <HeroSection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <PricingSection />
      <IntegrationsSection />
      <CTASection />
      <Footer />
      <Chatbot />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/pricing-details/:planId" element={<PricingDetails />} />
          <Route path="/demo-booking" element={<DemoBooking />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
