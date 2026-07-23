import React, { useState } from 'react';
import { Course } from '../types';
import { ArrowLeft, CreditCard, Lock, Smartphone, Mail, Phone, User } from 'lucide-react';

interface Props {
  course: Course;
  onBack: () => void;
  onPurchaseComplete: () => void;
}

export function CheckoutScreen({ course, onBack, onPurchaseComplete }: Props) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'upi'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [email, setEmail] = useState('vikasgudarad09@gmail.com');
  const [whatsapp, setWhatsapp] = useState('');
  const [name, setName] = useState('');

  const handlePurchase = () => {
    setIsProcessing(true);
    // Mock processing delay and automation triggers
    setTimeout(() => {
      setIsProcessing(false);
      onPurchaseComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12 px-6">
      <div className="max-w-3xl mx-auto w-full">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Course Info
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
          {/* Order Summary */}
          <div className="bg-slate-900 text-white p-8 md:w-1/3">
            <h2 className="text-xl font-bold mb-6">Order Summary</h2>
            <div className="mb-4">
              <h3 className="font-medium text-slate-300">Course</h3>
              <p className="font-semibold">{course.title}</p>
            </div>
            <div className="border-t border-slate-700 pt-4 mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-slate-300">Subtotal</span>
                <span>${course.price}</span>
              </div>
              <div className="flex justify-between items-center text-xl font-bold mt-4">
                <span>Total</span>
                <span>${course.price}</span>
              </div>
            </div>
          </div>

          {/* Payment Details */}
          <div className="p-8 md:w-2/3">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h2>
            
            <div className="space-y-4 mb-8">
              <h3 className="text-lg font-bold text-gray-800">Your Information</h3>
              <div className="space-y-3">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-3"
                    placeholder="Full Name"
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-3"
                    placeholder="Email Address"
                  />
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-3"
                    placeholder="WhatsApp Number (for instant access)"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">We will use this email and WhatsApp number to send your login credentials and course updates.</p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-4">Payment Method</h3>
            <div className="space-y-4 mb-8">
              <label className={`block border rounded-xl p-4 cursor-pointer transition-colors ${paymentMethod === 'card' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    name="payment" 
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-600 border-gray-300"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                  />
                  <CreditCard className="w-6 h-6 ml-4 text-gray-700" />
                  <span className="ml-3 font-medium text-gray-900">Credit / Debit Card</span>
                </div>
              </label>

              <label className={`block border rounded-xl p-4 cursor-pointer transition-colors ${paymentMethod === 'upi' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    name="payment" 
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-600 border-gray-300"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                  />
                  <Smartphone className="w-6 h-6 ml-4 text-green-600" />
                  <span className="ml-3 font-medium text-gray-900">UPI (Google Pay, PhonePe, Paytm)</span>
                </div>
              </label>
              
              <label className={`block border rounded-xl p-4 cursor-pointer transition-colors ${paymentMethod === 'paypal' ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    name="payment" 
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-600 border-gray-300"
                    checked={paymentMethod === 'paypal'}
                    onChange={() => setPaymentMethod('paypal')}
                  />
                  <svg className="w-6 h-6 ml-4 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7.076 21.337H2.47a.641.641 0 0 1-.633-.74L4.944 3.72a.641.641 0 0 1 .633-.537h8.868c1.373 0 2.455.244 3.208.715 1.108.694 1.632 1.83 1.558 3.374-.153 3.16-1.846 5.282-4.909 6.162-1.047.3-2.31.428-3.693.428h-1.39l-1.428 6.742a.641.641 0 0 1-.615.733h-.001zm14.364-10.74c-.053 1.096-.454 2.115-1.127 2.946a4.846 4.846 0 0 1-2.923 1.688c-.99.19-2.146.26-3.375.26h-1.63l-1.01 4.774a.641.641 0 0 1-.615.534h-3.327a.641.641 0 0 1-.633-.74L7.854 14.5a.641.641 0 0 1 .633-.537h3.195c1.233 0 2.215-.17 2.875-.495.845-.417 1.408-1.09 1.633-1.956.242-.93.18-1.905-.18-2.833-.08-.204-.176-.407-.286-.607a3.003 3.003 0 0 1 1.77.785 3.31 3.31 0 0 1 1.07 2.106l.004.004z" />
                  </svg>
                  <span className="ml-3 font-medium text-gray-900">PayPal</span>
                </div>
              </label>
            </div>

            <button 
              onClick={handlePurchase}
              disabled={isProcessing}
              className={`w-full flex items-center justify-center py-4 px-8 rounded-xl text-xl font-bold text-white transition-colors shadow-lg ${
                isProcessing ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              <Lock className="w-5 h-5 mr-2" />
              {isProcessing ? 'Processing Payment & Sending Access...' : `Pay $${course.price}`}
            </button>
            <p className="text-center text-sm text-gray-500 mt-4">
              Secure, 256-bit encrypted checkout.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

