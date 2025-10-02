import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import { Button } from './ui/button';
import { pricingPlans } from '../mock';
import { AnimatedSection, StaggerContainer, StaggerItem } from './AnimatedSection';

export const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);
  const navigate = useNavigate();
  
  const getPrice = (plan) => {
    if (plan.price === 'Custom') return 'Custom';
    const price = isYearly ? Math.floor(plan.price * 0.8) : plan.price; // 20% discount for yearly
    return `$${price}`;
  };
  
  const getPeriod = (plan) => {
    if (plan.price === 'Custom') return plan.period;
    return isYearly ? 'month (billed yearly)' : plan.period;
  };

  return (
    <section id="pricing" className="py-20 px-6" style={{backgroundColor: 'white'}}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6">
            Choose Your Plan
          </h2>
          <p className="body-large max-w-3xl mx-auto mb-8" style={{color: 'var(--text-secondary)'}}>
            Start free, scale as you grow. No hidden fees, no long-term contracts.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-12">
            <span className={`body-medium ${!isYearly ? 'font-semibold' : ''}`} style={{color: isYearly ? 'var(--text-secondary)' : 'var(--text-primary)'}}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isYearly ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isYearly ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`body-medium ${isYearly ? 'font-semibold' : ''}`} style={{color: !isYearly ? 'var(--text-secondary)' : 'var(--text-primary)'}}>
              Yearly
              {isYearly && (
                <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                  Save 20%
                </span>
              )}
            </span>
          </div>
        </div>
        
        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative bg-white rounded-2xl p-8 shadow-lg border transition-all duration-300 hover:shadow-xl ${
                plan.popular 
                  ? 'border-green-500 ring-2 ring-green-100 transform scale-105' 
                  : 'border-gray-200 hover:border-green-300'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-white" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}
              
              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="heading-3 mb-2">
                  {plan.name}
                </h3>
                <p className="body-small mb-4" style={{color: 'var(--text-secondary)'}}>
                  {plan.description}
                </p>
                <div className="mb-4">
                  <span className="text-4xl font-bold" style={{color: 'var(--text-primary)'}}>
                    {getPrice(plan)}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="body-small ml-2" style={{color: 'var(--text-secondary)'}}>
                      /{getPeriod(plan)}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="body-small" style={{color: 'var(--text-body)'}}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              {/* CTA Button */}
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  className={`w-full py-3 ${
                    plan.popular 
                      ? 'btn-primary' 
                      : 'btn-secondary'
                  }`}
                  onClick={() => {
                    if (plan.price === 'Custom') {
                      navigate('/demo-booking');
                    } else {
                      navigate(`/pricing-details/${plan.id}`);
                    }
                  }}
                >
                  {plan.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                </Button>
              </motion.div>
            </div>
          ))}
        </div>
        
        {/* Additional Info */}
        <div className="text-center">
          <div className="bg-white rounded-xl p-6 max-w-4xl mx-auto shadow-md border border-gray-100">
            <h3 className="heading-3 mb-4">
              All plans include:
            </h3>
            <div className="grid md:grid-cols-4 gap-4">
              {[
                'Free Migration Support',
                '99.9% Uptime SLA',
                'SSL Security',
                '30-Day Money Back'
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-center space-x-2">
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="body-small font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;