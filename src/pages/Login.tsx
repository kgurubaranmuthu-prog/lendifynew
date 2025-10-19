import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Phone } from 'lucide-react';

export const Login: React.FC = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleContinue = () => {
    if (phoneNumber.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    navigate('/otp', { state: { phone: `+91${phoneNumber}` } });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853]/5 to-[#4285F4]/5 flex flex-col items-center justify-center px-6">
      <div className="w-16 h-16 bg-[#34A853] rounded-full flex items-center justify-center mb-6">
        <span className="text-2xl font-bold text-white">L</span>
      </div>

      <h1 className="text-3xl font-bold text-gray-900 mb-2">Let's get started</h1>
      <p className="text-gray-600 mb-8 text-center">
        Enter your mobile number to continue
      </p>

      <div className="w-full max-w-md space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country Code Selector
          </label>
          <div className="flex gap-2">
            <div className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
              <span className="text-2xl">🇮🇳</span>
              <span className="font-medium">+91</span>
            </div>
            <Input
              type="tel"
              placeholder="Enter your 10-digit mobile number"
              value={phoneNumber}
              onChange={(e) => {
                setError('');
                setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10));
              }}
              error={error}
              className="flex-1"
            />
          </div>
        </div>

        <Button onClick={handleContinue} fullWidth size="lg">
          Continue
        </Button>

        <p className="text-xs text-gray-500 text-center mt-6">
          By continuing, you agree to our{' '}
          <a href="#" className="text-[#4285F4] hover:underline">
            Terms of Service
          </a>{' '}
          and{' '}
          <a href="#" className="text-[#4285F4] hover:underline">
            Privacy Policy
          </a>
        </p>
      </div>
    </div>
  );
};
