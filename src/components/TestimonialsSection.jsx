import React from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonialsData } from '../mock';

export const TestimonialsSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6">
            Trusted by HR Leaders Worldwide
          </h2>
          <p className="body-large max-w-3xl mx-auto" style={{color: 'var(--text-secondary)'}}>
            See how companies like yours are transforming their HR operations with HRPro.
          </p>
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonialsData.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-white rounded-xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 group relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center">
                <Quote className="w-4 h-4 text-white" />
              </div>
              
              {/* Stars */}
              <div className="flex space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              {/* Testimonial Text */}
              <blockquote className="body-medium mb-6 italic" style={{color: 'var(--text-body)'}}>
                "{testimonial.quote}"
              </blockquote>
              
              {/* Author Info */}
              <div className="flex items-center space-x-3">
                <img 
                  src={testimonial.avatar}
                  alt={testimonial.author}
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.target.src = `https://ui-avatars.com/api/?name=${testimonial.author}&background=22c55e&color=fff`;
                  }}
                />
                <div>
                  <div className="font-semibold" style={{color: 'var(--text-primary)'}}>
                    {testimonial.author}
                  </div>
                  <div className="body-small" style={{color: 'var(--text-secondary)'}}>
                    {testimonial.position}, {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Case Study CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="heading-3 mb-4">
              Want to see detailed case studies?
            </h3>
            <p className="body-large mb-6" style={{color: 'var(--text-secondary)'}}>
              Discover how companies reduced HR processing time by 70% and improved employee satisfaction scores.
            </p>
            <button className="btn-secondary px-8 py-3">
              View Case Studies
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;