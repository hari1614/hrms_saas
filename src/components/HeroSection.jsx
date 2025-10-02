import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { heroData, clientLogos } from '../mock';

export const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      <div className="hero-content max-w-4xl mx-auto px-6">
        <motion.h1 
          className="heading-1 mb-6"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {heroData.headline}
        </motion.h1>
        
        <motion.p 
          className="body-large mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {heroData.subheadline}
        </motion.p>
        
        <motion.div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              className="btn-primary px-8 py-4 text-lg"
              onClick={() => navigate('/pricing-details/2')}
            >
              {heroData.primaryCTA}
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              variant="outline" 
              className="btn-secondary px-8 py-4 text-lg"
              onClick={() => navigate('/demo-booking')}
            >
              {heroData.secondaryCTA}
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Trust Badge */}
        <motion.div 
          className="trust-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <p className="body-small text-center mb-8">
            {heroData.trustBadge}
          </p>
          
          {/* Client Logos */}
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {clientLogos.slice(0, 5).map((logo, index) => (
              <motion.div 
                key={index} 
                className="client-logo"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                whileHover={{ scale: 1.1, opacity: 1 }}
              >
                <img 
                  src={logo} 
                  alt={`Client ${index + 1}`}
                  className="h-8 w-auto grayscale hover:grayscale-0 transition-all duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/120x40/E5E7EB/6B7280?text=Client+${index + 1}`;
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Dashboard Preview Placeholder */}
        <motion.div 
          className="dashboard-preview mt-16"
          initial={{ opacity: 0, y: 60, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
        >
          <div className="relative max-w-4xl mx-auto">
            <motion.div 
              className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden"
              whileHover={{ scale: 1.02, rotateY: 2 }}
              transition={{ duration: 0.3 }}
            >
              <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-6 py-4 border-b">
                <div className="flex items-center space-x-2">
                  <motion.div 
                    className="w-3 h-3 bg-red-400 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  ></motion.div>
                  <motion.div 
                    className="w-3 h-3 bg-yellow-400 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, delay: 0.2, repeat: Infinity }}
                  ></motion.div>
                  <motion.div 
                    className="w-3 h-3 bg-green-400 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, delay: 0.4, repeat: Infinity }}
                  ></motion.div>
                  <div className="ml-4 text-sm font-medium" style={{color: 'var(--text-secondary)'}}>
                    HRPro Dashboard
                  </div>
                </div>
              </div>
              <div className="aspect-video bg-gradient-to-br from-gray-50 to-white flex items-center justify-center">
                <motion.div 
                  className="text-center p-8"
                  whileHover={{ scale: 1.05 }}
                >
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mb-4 mx-auto"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                  >
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </motion.div>
                  <h3 className="text-xl font-semibold mb-2" style={{color: 'var(--text-primary)'}}>
                    Interactive Dashboard
                  </h3>
                  <p className="body-small max-w-md">
                    Real-time HR analytics, employee insights, and comprehensive reporting
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;