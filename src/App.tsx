import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';

import { Splash } from './pages/Splash';
import { Onboarding } from './pages/Onboarding';
import { Login } from './pages/Login';
import { OTPVerification } from './pages/OTPVerification';
import { VerificationHub } from './pages/VerificationHub';
import { AadhaarVerification } from './pages/AadhaarVerification';
import { CommunityVerification } from './pages/CommunityVerification';
import { CreateProfile } from './pages/CreateProfile';
import { Home } from './pages/Home';
import { Browse } from './pages/Browse';
import { ItemDetails } from './pages/ItemDetails';
import { BookingRequest } from './pages/BookingRequest';
import { PaymentSuccess } from './pages/PaymentSuccess';
import { PostItem } from './pages/PostItem';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { Inbox } from './pages/Inbox';

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = useStore(state => state.isAuthenticated);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<OTPVerification />} />

        <Route path="/verification-hub" element={<ProtectedRoute><VerificationHub /></ProtectedRoute>} />
        <Route path="/aadhaar-verification" element={<ProtectedRoute><AadhaarVerification /></ProtectedRoute>} />
        <Route path="/community-verification" element={<ProtectedRoute><CommunityVerification /></ProtectedRoute>} />
        <Route path="/create-profile" element={<ProtectedRoute><CreateProfile /></ProtectedRoute>} />

        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/browse" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
        <Route path="/search" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
        <Route path="/item/:id" element={<ProtectedRoute><ItemDetails /></ProtectedRoute>} />
        <Route path="/booking/:id" element={<ProtectedRoute><BookingRequest /></ProtectedRoute>} />
        <Route path="/payment-success" element={<ProtectedRoute><PaymentSuccess /></ProtectedRoute>} />

        <Route path="/post-item" element={<ProtectedRoute><PostItem /></ProtectedRoute>} />
        <Route path="/my-listings" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        <Route path="/inbox" element={<ProtectedRoute><Inbox /></ProtectedRoute>} />

        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/profile/:id" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
