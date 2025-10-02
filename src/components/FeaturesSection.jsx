import React from 'react';
import { 
  DollarSign, 
  Clock, 
  Users, 
  UserPlus, 
  Target, 
  BarChart3
} from 'lucide-react';
import { featuresData } from '../mock';

const iconMap = {
  DollarSign,
  Clock,
  Users,
  UserPlus,
  Target,
  BarChart3
};

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6">
            Everything You Need in One Platform
          </h2>
          <p className="body-large max-w-3xl mx-auto" style={{color: 'var(--text-secondary)'}}>
            From recruitment to retirement, manage your entire HR lifecycle with powerful, integrated tools.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature) => {
            const IconComponent = iconMap[feature.icon];
            
            return (
              <div 
                key={feature.id} 
                className="product-card group cursor-pointer hover:scale-105 transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {IconComponent && <IconComponent className="w-6 h-6 text-white" />}
                  </div>
                </div>
                
                {/* Content */}
                <h3 className="heading-3 mb-3">
                  {feature.title}
                </h3>
                
                <p className="body-medium" style={{color: 'var(--text-secondary)'}}>
                  {feature.description}
                </p>
                
                {/* Hover State Indicator */}
                <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-green-400 to-green-600 rounded-full"></div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Feature Highlight */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 max-w-4xl mx-auto">
            <h3 className="heading-3 mb-4">
              Integrated Workflow
            </h3>
            <p className="body-large mb-6" style={{color: 'var(--text-secondary)'}}>
              All features work together seamlessly. Employee data flows from recruitment through onboarding, 
              attendance tracking, payroll processing, and performance management.
            </p>
            
            {/* Process Flow */}
            <div className="flex flex-wrap justify-center items-center gap-4 mt-8">
              {[
                'Recruit',
                'Onboard', 
                'Track',
                'Pay',
                'Evaluate',
                'Grow'
              ].map((step, index, array) => (
                <React.Fragment key={step}>
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {index + 1}
                    </div>
                    <span className="body-small mt-2 font-medium">{step}</span>
                  </div>
                  {index < array.length - 1 && (
                    <div className="hidden sm:block w-8 h-0.5 bg-gradient-to-r from-green-400 to-green-600 rounded-full"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;