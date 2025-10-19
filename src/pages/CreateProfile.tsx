import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Input, TextArea } from '../components/Input';
import { Camera } from 'lucide-react';
import { useStore } from '../store/useStore';

export const CreateProfile: React.FC = () => {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [avatar, setAvatar] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const updateUser = useStore(state => state.updateUser);

  const handlePhotoUpload = () => {
    setAvatar('https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg?auto=compress&cs=tinysrgb&w=200');
  };

  const handleSubmit = () => {
    if (!name.trim()) {
      setError('Full name is required');
      return;
    }

    updateUser({ name, bio, avatar });
    navigate('/verification-hub');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853]/5 to-[#4285F4]/5">
      <div className="p-4 bg-white shadow-sm">
        <button onClick={() => navigate(-1)} className="text-gray-600">
          ← Back
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Build Your Profile</h1>
        <p className="text-gray-600 mb-8">
          Help your community get to know you better
        </p>

        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          <div className="flex flex-col items-center">
            <div className="relative">
              {avatar ? (
                <img src={avatar} alt="Profile" className="w-32 h-32 rounded-full object-cover" />
              ) : (
                <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center">
                  <Camera size={32} className="text-gray-400" />
                </div>
              )}
              <button
                onClick={handlePhotoUpload}
                className="absolute bottom-0 right-0 w-10 h-10 bg-[#34A853] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-[#2d8f46] transition-colors"
              >
                <Camera size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">Add Photo</p>
          </div>

          <Input
            label="Full Name *"
            placeholder="Enter your full name"
            value={name}
            onChange={e => {
              setError('');
              setName(e.target.value);
            }}
            error={error}
          />

          <TextArea
            label="Short Bio"
            placeholder='e.g., "Tech enthusiast, love to travel"'
            value={bio}
            onChange={e => setBio(e.target.value)}
            rows={3}
          />

          <Button onClick={handleSubmit} fullWidth size="lg">
            Complete Profile
          </Button>
        </div>
      </div>
    </div>
  );
};
