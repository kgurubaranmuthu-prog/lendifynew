import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '../components/Button';
import { useStore } from '../store/useStore';

export const OTPVerification: React.FC = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const navigate = useNavigate();
  const location = useLocation();
  const phone = location.state?.phone || '+919876543210';
  const login = useStore(state => state.login);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const otpString = otp.join('');
    if (otpString.length === 6) {
      login(phone);
      navigate('/verification-hub');
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setCountdown(30);
    setCanResend(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853]/5 to-[#4285F4]/5 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify your number</h1>
        <p className="text-gray-600 mb-8">
          Enter the 6-digit code sent to{' '}
          <span className="font-medium text-[#34A853]">{phone}</span>
        </p>

        <div className="flex gap-3 mb-6 justify-center">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={el => inputRefs.current[index] = el}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={e => handleChange(index, e.target.value)}
              onKeyDown={e => handleKeyDown(index, e)}
              className="w-12 h-14 text-center text-2xl font-semibold border-2 border-gray-300 rounded-lg focus:border-[#34A853] focus:ring-2 focus:ring-[#34A853]/20 outline-none transition-all"
            />
          ))}
        </div>

        <Button
          onClick={handleVerify}
          fullWidth
          size="lg"
          disabled={otp.join('').length !== 6}
        >
          Verify & Proceed
        </Button>

        <div className="text-center mt-6">
          {canResend ? (
            <button
              onClick={handleResend}
              className="text-[#4285F4] font-medium hover:underline"
            >
              Resend OTP
            </button>
          ) : (
            <p className="text-gray-500">
              Resend OTP in <span className="font-medium text-[#34A853]">{countdown}s</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
