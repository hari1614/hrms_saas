import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { ctaData } from '../mock';

export const CTASection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main CTA */}
        <div className="relative overflow-hidden">
          {/* Background with gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-green-500 to-green-600 rounded-3xl"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-white/20 rounded-3xl"></div>
          
          <div className="relative z-10 text-center py-16 px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {ctaData.title}
            </h2>
            <p className="text-xl text-green-50 mb-2 max-w-2xl mx-auto">
              {ctaData.subtitle}
            </p>
            <p className="text-green-100 mb-8 max-w-xl mx-auto">
              No credit card required. Setup in minutes. Cancel anytime.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
              <Button 
                className="bg-white text-green-600 hover:bg-gray-50 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 flex items-center space-x-2"
                onClick={() => alert('Starting free trial! This will redirect to signup.')}
              >
                <span>{ctaData.buttonText}</span>
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg rounded-full transition-all duration-300"
              >
                Schedule Demo
              </Button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-6 text-green-50">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">14-day free trial</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">No setup fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">Cancel anytime</span>
              </div>
            </div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-16 h-16 bg-white/10 rounded-full"></div>
          <div className="absolute top-1/2 left-20 w-8 h-8 bg-white/10 rounded-full"></div>
        </div>
        
        {/* Secondary CTA Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <h3 className="heading-3 mb-4">
              Talk to Sales
            </h3>
            <p className="body-medium mb-6" style={{color: 'var(--text-secondary)'}}>
              Need a custom solution? Our sales team will work with you to design the perfect HR platform for your organization.
            </p>
            <Button variant="outline" className="btn-secondary">
              Contact Sales Team
            </Button>
          </div>
          
          <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="heading-3 mb-4">
              Migration Support
            </h3>
            <p className="body-medium mb-6" style={{color: 'var(--text-secondary)'}}>
              Switching from another HRMS? Our migration experts will help you transfer all your data seamlessly at no extra cost.
            </p>
            <Button variant="outline" className="btn-secondary">
              Learn About Migration
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;