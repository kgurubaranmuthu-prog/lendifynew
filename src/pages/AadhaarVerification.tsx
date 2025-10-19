import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { useStore } from '../store/useStore';

export const AadhaarVerification: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const updateUser = useStore(state => state.updateUser);

  const handleVerify = () => {
    setIsLoading(true);
    setTimeout(() => {
      updateUser({ verifications: { phone: true, aadhaar: true, community: false } });
      setIsLoading(false);
      navigate('/verification-hub');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <div className="p-4 border-b flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-gray-600">
          ← Back
        </button>
        <h1 className="text-lg font-semibold">Lendify</h1>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          <div className="w-20 h-20 bg-[#34A853]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-[#34A853]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Aadhaar e-KYC Verification
          </h2>
          <p className="text-gray-600 mb-8">
            We'll securely verify your identity using India's official Aadhaar e-KYC system. Your data is encrypted and secure.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
            <h3 className="font-semibold text-blue-900 mb-2">What you'll need:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Your 12-digit Aadhaar number</li>
              <li>• Access to your registered mobile number</li>
              <li>• OTP sent to your Aadhaar-linked phone</li>
            </ul>
          </div>

          <Button onClick={handleVerify} fullWidth size="lg" disabled={isLoading}>
            {isLoading ? 'Verifying...' : 'Proceed to Aadhaar Verification'}
          </Button>

          <p className="text-xs text-gray-500 mt-4">
            This process is handled by authorized government agencies and is completely secure.
          </p>
        </div>
      </div>
    </div>
  );
};
