import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import Dashboard from '@/components/Dashboard';
import AuthModal from '@/components/AuthModal';
import { AuthProvider, useAuth } from '@/hooks/useAuth';

const IndexContent = () => {
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; mode: 'login' | 'signup' }>({
    isOpen: false,
    mode: 'login'
  });
  const { user, signOut, loading } = useAuth();

  const handleAuthClick = (mode: 'login' | 'signup') => {
    setAuthModal({ isOpen: true, mode });
  };

  const handleLogout = async () => {
    await signOut();
  };

  const handleGetStarted = () => {
    if (user) {
      // User is already logged in, scroll to dashboard or focus on it
      return;
    }
    handleAuthClick('signup');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-white text-xl font-outfit">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onAuthClick={handleAuthClick}
        isAuthenticated={!!user}
        userName={user?.user_metadata?.full_name || user?.email?.split('@')[0]}
        onLogout={handleLogout}
      />
      
      {user ? (
        <Dashboard userName={user.user_metadata?.full_name || user.email?.split('@')[0] || 'User'} />
      ) : (
        <HeroSection onGetStarted={handleGetStarted} />
      )}

      <AuthModal
        isOpen={authModal.isOpen}
        onClose={() => setAuthModal({ ...authModal, isOpen: false })}
        mode={authModal.mode}
      />
    </div>
  );
};

const Index = () => {
  return (
    <AuthProvider>
      <IndexContent />
    </AuthProvider>
  );
};

export default Index;