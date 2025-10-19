import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Upload } from 'lucide-react';
import { useStore } from '../store/useStore';

export const CommunityVerification: React.FC = () => {
  const [selectedCommunity, setSelectedCommunity] = useState('');
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const navigate = useNavigate();
  const communities = useStore(state => state.communities);
  const updateUser = useStore(state => state.updateUser);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
    }
  };

  const handleSubmit = () => {
    if (selectedCommunity && uploadedFile) {
      updateUser({
        communityId: selectedCommunity,
        verifications: { phone: true, aadhaar: true, community: true }
      });
      navigate('/verification-hub');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#34A853]/5 to-[#4285F4]/5">
      <div className="p-4 bg-white shadow-sm">
        <button onClick={() => navigate(-1)} className="text-gray-600">
          ← Back
        </button>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Confirm Your Community</h1>
        <p className="text-gray-600 mb-8">
          Select your gated community and upload proof of residence
        </p>

        <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select your Gated Community
            </label>
            <select
              value={selectedCommunity}
              onChange={e => setSelectedCommunity(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#34A853] focus:border-transparent outline-none"
            >
              <option value="">Choose your community</option>
              {communities.map(community => (
                <option key={community.id} value={community.id}>
                  {community.name} - {community.location}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Proof of Residence
            </label>
            <p className="text-sm text-gray-500 mb-4">
              Please upload a proof of residence (e.g., latest utility bill, rental agreement). You may upload up to 2 files.
            </p>

            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
              <Upload size={32} className="text-gray-400 mb-2" />
              <span className="text-sm text-gray-600">
                {uploadedFile || 'Click to upload document'}
              </span>
              <input
                type="file"
                className="hidden"
                accept="image/*,.pdf"
                onChange={handleFileUpload}
              />
            </label>

            {uploadedFile && (
              <div className="mt-2 flex items-center gap-2 text-sm text-[#34A853]">
                <CheckCircle size={16} />
                <span>{uploadedFile}</span>
              </div>
            )}
          </div>

          <Button
            onClick={handleSubmit}
            fullWidth
            size="lg"
            disabled={!selectedCommunity || !uploadedFile}
          >
            Submit for Verification
          </Button>

          <p className="text-xs text-gray-500 text-center">
            Verification is manual and may take up to 24 hours. We'll notify you.
          </p>
        </div>
      </div>
    </div>
  );
};

const CheckCircle: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);
