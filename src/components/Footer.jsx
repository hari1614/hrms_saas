import React from 'react';
import { Twitter, Linkedin, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { footerData } from '../mock';

const iconMap = {
  Twitter,
  Linkedin,
  Facebook
};

export const Footer = () => {
  return (
    <footer className="py-16 px-6" style={{backgroundColor: 'var(--text-primary)'}}>
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">HR</span>
              </div>
              <span className="text-2xl font-bold text-white">
                HRPro
              </span>
            </div>
            
            <p className="text-green-100 mb-6 max-w-md">
              Transform your HR operations with the most comprehensive, 
              user-friendly HRMS platform built for modern businesses.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-green-100">
                <Mail className="w-4 h-4" />
                <span className="text-sm">hello@hrpro.com</span>
              </div>
              <div className="flex items-center space-x-3 text-green-100">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3 text-green-100">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">San Francisco, CA</span>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {footerData.quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-green-100 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Documentation', href: '#docs' },
                { name: 'API Reference', href: '#api' },
                { name: 'Help Center', href: '#help' },
                { name: 'System Status', href: '#status' },
                { name: 'Release Notes', href: '#releases' }
              ].map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    className="text-green-100 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        {/* Newsletter Signup */}
        <div className="border-t border-green-700 pt-12 mb-8">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-semibold text-white mb-4">
              Stay Updated with HR Insights
            </h3>
            <p className="text-green-100 mb-6">
              Get the latest HR trends, best practices, and product updates delivered to your inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-green-600 bg-green-800/50 text-white placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button className="bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-500 hover:to-green-700 transition-all duration-300">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="border-t border-green-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-green-100 text-sm">
              © 2024 HRPro. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {footerData.socialLinks.map((social) => {
                const IconComponent = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-10 h-10 bg-green-800/50 rounded-lg flex items-center justify-center text-green-100 hover:bg-green-600 hover:text-white transition-all duration-300"
                    aria-label={social.name}
                  >
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                  </a>
                );
              })}
            </div>
            
            {/* Legal Links */}
            <div className="flex space-x-6">
              <a href="#privacy" className="text-green-100 hover:text-white text-sm transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#terms" className="text-green-100 hover:text-white text-sm transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;