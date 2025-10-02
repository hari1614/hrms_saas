import React from 'react';
import { 
  Cloud, 
  Shield, 
  TrendingUp, 
  Headphones
} from 'lucide-react';
import { differentiators } from '../mock';

const iconMap = {
  Cloud,
  Shield,
  TrendingUp,
  Headphones
};

export const WhyChooseUsSection = () => {
  return (
   <section className="py-20 px-6" style={{ backgroundColor: '#ffffff' }}>

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6">
            Why Leading Companies Choose HRPro
          </h2>
          <p className="body-large max-w-3xl mx-auto" style={{color: 'var(--text-secondary)'}}>
            Built for the future of work with enterprise-grade security and scalability.
          </p>
        </div>
        
        {/* Differentiators Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {differentiators.map((item) => {
            const IconComponent = iconMap[item.icon];
            
            return (
              <div 
                key={item.id} 
                className="bg-white border-gray-100 rounded-lg p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gradient-to-r from-green-400 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      {IconComponent && <IconComponent className="w-7 h-7 text-white" />}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="heading-3 mb-3">
                      {item.title}
                    </h3>
                    <p className="body-medium" style={{color: 'var(--text-secondary)'}}>
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: '99.9%', label: 'Uptime Guarantee' },
            { number: '1000+', label: 'Happy Customers' },
            { number: '24/7', label: 'Expert Support' },
            { number: '10M+', label: 'Payslips Processed' }
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="text-3xl font-bold mb-2" style={{color: 'var(--accent-text)'}}>
                {stat.number}
              </div>
              <div className="body-small font-medium" style={{color: 'var(--text-secondary)'}}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        
        {/* Security Badges */}
        <div className="mt-16 text-center">
          <h3 className="heading-3 mb-8">
            Enterprise-Grade Security & Compliance
          </h3>
          
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
            {[
              'SOC 2 Type II',
              'ISO 27001',
              'GDPR Compliant',
              'HIPAA Ready',
              'PCI DSS'
            ].map((badge, index) => (
              <div key={index} className="bg-white px-6 py-3 rounded-lg border border-gray-200 shadow-sm">
                <span className="body-small font-semibold" style={{color: 'var(--text-primary)'}}>
                  {badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;