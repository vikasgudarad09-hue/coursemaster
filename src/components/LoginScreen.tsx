import React, { useState } from 'react';
import { ArrowLeft, Mail, Phone, Lock, CheckCircle2 } from 'lucide-react';

interface Props {
  onBack: () => void;
  onLoginSuccess: () => void;
}

export function LoginScreen({ onBack, onLoginSuccess }: Props) {
  const [method, setMethod] = useState<'email' | 'phone'>('email');
  const [step, setStep] = useState<'input' | 'verify'>('input');
  const [inputValue, setInputValue] = useState('');
  const [otp, setOtp] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    setIsProcessing(true);
    // Simulate API call for sending OTP
    setTimeout(() => {
      setIsProcessing(false);
      setStep('verify');
    }, 1500);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim()) return;

    setIsProcessing(true);
    // Simulate API call for verifying OTP
    setTimeout(() => {
      setIsProcessing(false);
      onLoginSuccess();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col py-12 px-6">
      <div className="max-w-md mx-auto w-full">
        <button 
          onClick={onBack}
          className="flex items-center text-gray-600 hover:text-gray-900 transition-colors font-medium mb-8"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Course Info
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-indigo-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Student Login</h1>
            <p className="text-gray-500 mt-2">
              {step === 'input' 
                ? 'Sign in to access your courses' 
                : 'Enter the verification code we sent you'}
            </p>
          </div>

          {step === 'input' ? (
            <form onSubmit={handleSendCode} className="space-y-6">
              <div className="flex p-1 bg-gray-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => { setMethod('email'); setInputValue(''); }}
                  className={`flex-1 flex items-center justify-center py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    method === 'email' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email
                </button>
                <button
                  type="button"
                  onClick={() => { setMethod('phone'); setInputValue(''); }}
                  className={`flex-1 flex items-center justify-center py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    method === 'phone' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Phone
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {method === 'email' ? 'Email Address' : 'Phone Number'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    {method === 'email' ? (
                      <Mail className="h-5 w-5 text-gray-400" />
                    ) : (
                      <Phone className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                  <input
                    type={method === 'email' ? 'email' : 'tel'}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    required
                    className="pl-10 block w-full rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border p-3"
                    placeholder={method === 'email' ? 'you@example.com' : '+1 (555) 000-0000'}
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={isProcessing || !inputValue.trim()}
                className={`w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-lg font-bold text-white transition-colors shadow-sm ${
                  isProcessing || !inputValue.trim() ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {isProcessing ? 'Sending Code...' : 'Send Verification Code'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerify} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  6-Digit Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  required
                  className="block w-full text-center tracking-widest text-2xl rounded-xl border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 border p-4"
                  placeholder="000000"
                />
              </div>

              <button 
                type="submit"
                disabled={isProcessing || otp.length < 6}
                className={`w-full flex items-center justify-center py-3.5 px-4 rounded-xl text-lg font-bold text-white transition-colors shadow-sm ${
                  isProcessing || otp.length < 6 ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {isProcessing ? 'Verifying...' : 'Verify & Login'}
              </button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => { setStep('input'); setOtp(''); }}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Use a different {method === 'email' ? 'email' : 'phone number'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
