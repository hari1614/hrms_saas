import React from 'react';
import { X, CheckCircle } from 'lucide-react';
import { problemsData, solutionData } from '../mock';
// <section className="py-20 px-6" style={{backgroundColor: 'var(--bg-section)'}}>
export const ProblemSolutionSection = () => {
  return (
      <section className="py-20 px-6" style={{backgroundColor: 'white'}}>
 
      <div className="max-w-6xl mx-auto">
        {/* Problems */}
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-6">
            The HR Challenges You Face Daily
          </h2>
          <p className="body-large max-w-3xl mx-auto mb-12" style={{color: 'var(--text-secondary)'}}>
            Sound familiar? You're not alone in these struggles.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {problemsData.map((problem) => (
              <div key={problem.id} className="problem-card bg-white rounded-xl p-6 border border-red-100 hover:border-red-200 transition-all duration-300">
                <div className="flex items-start space-x-3">
                  <X className="w-6 h-6 text-red-500 mt-1 flex-shrink-0" />
                  <div className="text-left">
                    <h3 className="font-semibold text-lg mb-2" style={{color: 'var(--text-primary)'}}>
                      {problem.title}
                    </h3>
                    <p className="body-small">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Solution */}
        <div className="text-center">
          <div className="relative">
            {/* Solution Card */}
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-green-100 max-w-4xl mx-auto relative z-10">
              <div className="flex items-center justify-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
              
              <h2 className="heading-2 mb-4">
                {solutionData.title}
              </h2>
              
              <p className="body-large max-w-2xl mx-auto">
                {solutionData.description}
              </p>
              
              {/* Visual Elements */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: '💰', label: 'Payroll' },
                  { icon: '⏰', label: 'Attendance' },
                  { icon: '👤', label: 'Self-Service' },
                  { icon: '📊', label: 'Analytics' }
                ].map((item, index) => (
                  <div key={index} className="text-center p-3">
                    <div className="text-2xl mb-2">{item.icon}</div>
                    <p className="body-small font-medium">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl transform rotate-1 -z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-l from-yellow-50 to-green-50 rounded-2xl transform -rotate-1 -z-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolutionSection;