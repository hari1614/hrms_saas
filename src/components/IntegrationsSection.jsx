import React from 'react';
import { integrations } from '../mock';

export const IntegrationsSection = () => {
  return (
    <section id="integrations" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6">
            Works with Your Favorite Tools
          </h2>
          <p className="body-large max-w-3xl mx-auto" style={{color: 'var(--text-secondary)'}}>
            Seamlessly integrate with the tools your team already uses. No disruption, just enhanced productivity.
          </p>
        </div>
        
        {/* Integration Logos */}
        <div className="mb-16">
          {/* Scrolling Animation Container */}
          <div className="overflow-hidden relative">
            <div className="flex space-x-12 animate-scroll">
              {/* First set of logos */}
              {integrations.concat(integrations).map((integration, index) => (
                <div 
                  key={`${integration.name}-${index}`}
                  className="flex-shrink-0 w-32 h-20 bg-white rounded-lg border border-gray-200 flex items-center justify-center hover:shadow-md transition-shadow duration-300 group"
                >
                  <img 
                    src={integration.logo}
                    alt={integration.name}
                    className="max-w-20 max-h-12 object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                    onError={(e) => {
                      e.target.src = `https://via.placeholder.com/80x48/E5E7EB/6B7280?text=${integration.name.replace(' ', '+')}`;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Integration Categories */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[
            {
              category: 'Communication',
              description: 'Keep everyone connected with Slack, Teams, and Zoom integrations',
              tools: ['Slack', 'Microsoft Teams', 'Zoom', 'Google Meet']
            },
            {
              category: 'Finance & Accounting', 
              description: 'Sync payroll data with QuickBooks, Xero, and other accounting tools',
              tools: ['QuickBooks', 'Xero', 'SAP', 'Oracle Financials']
            },
            {
              category: 'Productivity',
              description: 'Connect with Google Workspace, Office 365, and productivity suites',
              tools: ['Google Workspace', 'Office 365', 'Notion', 'Asana']
            }
          ].map((category, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <h3 className="heading-3 mb-3">
                {category.category}
              </h3>
              <p className="body-medium mb-4" style={{color: 'var(--text-secondary)'}}>
                {category.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.tools.map((tool, toolIndex) => (
                  <span 
                    key={toolIndex}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* API Integration CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="heading-3 mb-4">
              Need a Custom Integration?
            </h3>
            <p className="body-large mb-6" style={{color: 'var(--text-secondary)'}}>
              Our robust API and dedicated integration team can connect HRPro with any tool in your tech stack.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary px-6 py-3">
                Explore API Docs
              </button>
              <button className="btn-secondary px-6 py-3">
                Request Integration
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Add CSS for scrolling animation
const style = document.createElement('style');
style.textContent = `
  @keyframes scroll {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
  
  .animate-scroll {
    animation: scroll 30s linear infinite;
  }
  
  .animate-scroll:hover {
    animation-play-state: paused;
  }
`;
document.head.appendChild(style);

export default IntegrationsSection;