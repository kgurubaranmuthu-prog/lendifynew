import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, User, CreditCard, Bell, HelpCircle, FileText, LogOut } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const logout = useStore(state => state.logout);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { icon: User, label: 'Edit Profile', action: () => navigate('/edit-profile') },
    { icon: CreditCard, label: 'Payment Methods', action: () => {} },
    { icon: Bell, label: 'Notifications', action: () => {} },
    { icon: HelpCircle, label: 'Help & Support', action: () => {} },
    { icon: FileText, label: 'Terms of Service', action: () => {} },
    { icon: FileText, label: 'Privacy Policy', action: () => {} }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm px-4 py-4 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="text-gray-600">
          ← Back
        </button>
        <h1 className="text-lg font-semibold">Settings</h1>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} className="text-gray-600" />
                <span className="font-medium text-gray-900">{item.label}</span>
              </div>
              <ChevronRight size={20} className="text-gray-400" />
            </button>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full mt-6 bg-white rounded-lg shadow-md px-4 py-4 flex items-center gap-3 hover:bg-red-50 transition-colors"
        >
          <LogOut size={20} className="text-red-600" />
          <span className="font-medium text-red-600">Log Out</span>
        </button>
      </div>
    </div>
  );
};
