import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Menu, X, FileText, Shield, Users } from 'lucide-react';

interface HeaderProps {
  onAuthClick: (type: 'login' | 'signup') => void;
  isAuthenticated?: boolean;
  userName?: string;
  onLogout?: () => void;
}

const Header = ({ onAuthClick, isAuthenticated, userName, onLogout }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b shadow-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-primary rounded-lg shadow-elegant">
              <FileText className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">AssessmentPro</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">
                Professional Assessment Management
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Shield className="h-4 w-4" />
                <span className="text-sm">Secure</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span className="text-sm">Enterprise</span>
              </div>
            </div>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-foreground">
                  Welcome, <span className="font-medium">{userName}</span>
                </span>
                <Button variant="outline" size="sm" onClick={onLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => onAuthClick('login')}
                >
                  Login
                </Button>
                <Button 
                  size="sm"
                  onClick={() => onAuthClick('signup')}
                  className="bg-gradient-primary shadow-elegant hover:shadow-lg transition-all duration-300"
                >
                  Get Started
                </Button>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <Card className="md:hidden mt-4 p-4 shadow-card">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span className="text-sm">Secure & Enterprise Ready</span>
                </div>
              </div>
              
              {isAuthenticated ? (
                <div className="space-y-3">
                  <div className="text-sm text-foreground">
                    Welcome, <span className="font-medium">{userName}</span>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={onLogout}
                    className="w-full"
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => {
                      onAuthClick('login');
                      setIsMenuOpen(false);
                    }}
                    className="w-full justify-start"
                  >
                    Login
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => {
                      onAuthClick('signup');
                      setIsMenuOpen(false);
                    }}
                    className="w-full bg-gradient-primary shadow-elegant"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </header>
  );
};

export default Header;