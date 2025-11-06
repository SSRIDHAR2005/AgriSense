import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import LandingPage from './components/LandingPage';
import LoginForm from './components/auth/LoginForm';
import SignupForm from './components/auth/SignupForm';
import Header from './components/layout/Header';
import Navigation from './components/layout/Navigation';
import FarmerDashboard from './components/dashboard/FarmerDashboard';
import BuyerDashboard from './components/dashboard/BuyerDashboard';
import Marketplace from './components/marketplace/Marketplace';
import CropManagement from './components/crops/CropManagement';
import PoolManagement from './components/pools/PoolsManagement';
import Analytics from './components/analytics/Analytics';
import Messages from './components/messaging/messages';
import Notifications from './components/notifications/Notifications';
import LoadingSpinner from './components/common/LoadingSpinner';

function AppContent() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [currentView, setCurrentView] = useState('dashboard');
  const [showLanding, setShowLanding] = useState(true);

  if (isLoading) {
    return <LoadingSpinner text="Loading AgriSense Connect..." />;
  }

  // Show landing page if not authenticated and haven't clicked get started
  if (!isAuthenticated && showLanding) {
    return <LandingPage onGetStarted={() => setShowLanding(false)} />;
  }

  // Show auth forms if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          {authView === 'login' ? (
            <LoginForm onSwitchToSignup={() => setAuthView('signup')} />
          ) : (
            <SignupForm onSwitchToLogin={() => setAuthView('login')} />
          )}
        </div>
      </div>
    );
  }

  // Main app layout for authenticated users
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      
      <div className="flex">
        <Navigation currentView={currentView} onViewChange={setCurrentView} />
        
        <main className="flex-1 p-8">
          {currentView === 'dashboard' && (
            user?.type === 'farmer' ? (
              <FarmerDashboard onViewChange={setCurrentView} />
            ) : (
              <BuyerDashboard onViewChange={setCurrentView} />
            )
          )}
          
          {currentView === 'marketplace' && (
            <Marketplace onViewChange={setCurrentView} />
          )}
          
          {currentView === 'crops' && user?.type === 'farmer' && (
            <CropManagement />
          )}
          
          {currentView === 'pools' && (
            <PoolManagement />
          )}
          
          {currentView === 'messages' && (
            <Messages />
          )}
          
          {currentView === 'notifications' && (
            <Notifications />
          )}
          
          {currentView === 'analytics' && (
            <Analytics />
          )}
          
          {currentView === 'profile' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-gray-900">Profile Settings</h1>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <p className="text-gray-600">Profile management coming soon...</p>
              </div>
            </div>
          )}
          
          {currentView === 'settings' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <p className="text-gray-600">Settings interface coming soon...</p>
              </div>
            </div>
          )}
          
          {/* Buyer-specific views */}
          {currentView === 'orders' && user?.type === 'buyer' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <p className="text-gray-600">Order management interface coming soon...</p>
              </div>
            </div>
          )}
          
          {currentView === 'suppliers' && user?.type === 'buyer' && (
            <div className="space-y-6">
              <h1 className="text-2xl font-bold text-gray-900">My Suppliers</h1>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <p className="text-gray-600">Supplier management interface coming soon...</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}

export default App;