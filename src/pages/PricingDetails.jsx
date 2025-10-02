import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, ArrowLeft, CreditCard, Shield, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import { pricingPlans } from '../mock';

export const PricingDetails = () => {
  const { planId } = useParams();
  const navigate = useNavigate();
  const [isYearly, setIsYearly] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const plan = pricingPlans.find(p => p.id === parseInt(planId)) || pricingPlans[1];
  
  const getPrice = () => {
    if (plan.price === 'Custom') return 'Custom';
    const price = isYearly ? Math.floor(plan.price * 0.8) : plan.price;
    return price;
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    
    try {
      // This will be replaced with actual Razorpay integration
      const response = await fetch(`/api/payment/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          plan_id: plan.id,
          billing_cycle: isYearly ? 'yearly' : 'monthly',
          amount: getPrice() * 100, // Convert to paise
          currency: 'INR'
        })
      });
      
      const orderData = await response.json();
      
      // Initialize Razorpay
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_key',
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'HRPro',
        description: `${plan.name} Plan Subscription`,
        order_id: orderData.id,
        handler: async function (response) {
          // Verify payment
          const verifyResponse = await fetch(`/api/payment/verify`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          });
          
          if (verifyResponse.ok) {
            alert('Payment successful! Redirecting to dashboard...');
            navigate('/dashboard');
          } else {
            alert('Payment verification failed. Please contact support.');
          }
        },
        prefill: {
          name: 'User Name',
          email: 'user@example.com',
          contact: '9999999999'
        },
        theme: {
          color: '#8FEC78'
        }
      };
      
      // For now, simulate payment success
      setTimeout(() => {
        alert('Payment simulation: Success! This will integrate with actual Razorpay.');
        setIsProcessing(false);
        navigate('/dashboard');
      }, 2000);
      
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please try again.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-page)' }}>
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-6">
          {/* Back Button */}
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Pricing</span>
          </motion.button>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Plan Details */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="heading-2 mb-4">
                {plan.name} Plan
              </h1>
              <p className="body-large mb-8" style={{ color: 'var(--text-secondary)' }}>
                {plan.description}
              </p>
              
              {/* Billing Toggle */}
              <div className="flex items-center space-x-4 mb-8">
                <span className={`body-medium ${!isYearly ? 'font-semibold' : ''}`}>
                  Monthly
                </span>
                <button
                  onClick={() => setIsYearly(!isYearly)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    isYearly ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-gray-300'
                  }`}
                >
                  <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isYearly ? 'translate-x-6' : 'translate-x-1'
                  }`} />
                </button>
                <span className={`body-medium ${isYearly ? 'font-semibold' : ''}`}>
                  Yearly
                  {isYearly && <span className="ml-2 text-green-600 text-sm">(Save 20%)</span>}
                </span>
              </div>
              
              {/* Price */}
              <div className="mb-8">
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {plan.price === 'Custom' ? 'Custom' : `$${getPrice()}`}
                  </span>
                  {plan.price !== 'Custom' && (
                    <span className="text-xl" style={{ color: 'var(--text-secondary)' }}>
                      /{isYearly ? 'month (billed yearly)' : 'month'}
                    </span>
                  )}
                </div>
                {isYearly && plan.price !== 'Custom' && (
                  <p className="text-green-600 text-sm mt-2">
                    Billed annually: ${getPrice() * 12} (Save ${plan.price * 12 * 0.2})
                  </p>
                )}
              </div>
              
              {/* Features */}
              <div className="space-y-4">
                <h3 className="heading-3">What's included:</h3>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start space-x-3"
                    >
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="body-medium">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Payment Form */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 h-fit"
            >
              <h3 className="heading-3 mb-6">Complete Your Subscription</h3>
              
              {/* Security Badges */}
              <div className="flex items-center space-x-4 mb-6 p-4 bg-green-50 rounded-lg">
                <Shield className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-green-800">Secure Payment</p>
                  <p className="text-sm text-green-600">256-bit SSL encrypted</p>
                </div>
              </div>
              
              {/* Payment Method */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Payment Method</label>
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center space-x-3">
                    <CreditCard className="w-5 h-5 text-gray-500" />
                    <span>Credit/Debit Card via Razorpay</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">
                    Supports UPI, Net Banking, Wallets & Cards
                  </p>
                </div>
              </div>
              
              {/* Trial Info */}
              <div className="mb-6 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="font-medium text-blue-800">14-Day Free Trial</span>
                </div>
                <p className="text-sm text-blue-600">
                  Start your free trial today. You won't be charged until the trial period ends.
                </p>
              </div>
              
              {/* Payment Button */}
              <Button
                onClick={handlePayment}
                disabled={isProcessing || plan.price === 'Custom'}
                className="w-full btn-primary py-4 text-lg font-semibold"
              >
                {isProcessing ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Processing...</span>
                  </div>
                ) : plan.price === 'Custom' ? (
                  'Contact Sales'
                ) : (
                  `Start Free Trial - $${getPrice()}/month`
                )}
              </Button>
              
              <p className="text-xs text-center text-gray-500 mt-4">
                By subscribing, you agree to our Terms of Service and Privacy Policy.
                Cancel anytime during your trial.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PricingDetails;