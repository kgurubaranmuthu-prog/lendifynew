import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, FileText, Building, User } from 'lucide-react';
import { Button } from '../components/Button';
import { useStore } from '../store/useStore';

export const VerificationHub: React.FC = () => {
  const navigate = useNavigate();
  const currentUser = useStore(state => state.currentUser);

  const steps = [
    {
      id: 'identity',
      icon: FileText,
      title: 'Identity Verification',
      subtitle: '(Aadhaar e-KYC)',
      status: currentUser?.verifications.aadhaar ? 'completed' : 'pending',
      action: () => navigate('/aadhaar-verification')
    },
    {
      id: 'community',
      icon: Building,
      title: 'Gated Community Verification',
      status: currentUser?.verifications.community ? 'completed' : 'pending',
      action: () => navigate('/community-verification')
    },
    {
      id: 'profile',
      icon: User,
      title: 'Build Your Profile',
      status: currentUser?.name ? 'completed' : 'pending',
      action: () => navigate('/create-profile')
    }
  ];

  const allCompleted = steps.every(step => step.status === 'completed');

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853]/5 to-[#4285F4]/5 flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Building a Trusted Community</h1>
        <p className="text-gray-600 mb-8">
          Please complete these steps to unlock all features.
        </p>

        <div className="space-y-4 mb-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = step.status === 'completed';

            return (
              <div
                key={step.id}
                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-[#34A853]' : 'bg-gray-200'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle size={24} className="text-white" />
                    ) : (
                      <Icon size={24} className="text-gray-600" />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{step.title}</h3>
                    {step.subtitle && (
                      <p className="text-sm text-gray-500">{step.subtitle}</p>
                    )}
                    <p className={`text-sm font-medium mt-1 ${
                      isCompleted ? 'text-[#34A853]' : 'text-gray-500'
                    }`}>
                      {isCompleted ? 'Completed' : 'Pending'}
                    </p>
                  </div>

                  {!isCompleted && (
                    <Button onClick={step.action} size="sm">
                      {index === 0 ? 'Verify Identity' : index === 1 ? 'Manage Document' : 'Create Profile'}
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {allCompleted && (
          <Button onClick={() => navigate('/home')} fullWidth size="lg">
            Get Started
          </Button>
        )}
      </div>
    </div>
  );
};
