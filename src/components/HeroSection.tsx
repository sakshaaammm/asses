import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Shield, 
  Zap, 
  Download, 
  Settings, 
  BarChart3, 
  FileText,
  CheckCircle,
  Users
} from 'lucide-react';
import heroImage from '@/assets/hero-assessment.jpg';

interface HeroSectionProps {
  onGetStarted: () => void;
}

const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-primary-light/20 text-primary hover:bg-primary-light/30">
                  <Zap className="h-3 w-3 mr-1" />
                  Enterprise Assessment Platform
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                  Professional
                  <span className="bg-gradient-primary bg-clip-text text-transparent block">
                    Assessment Reports
                  </span>
                  Made Simple
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  Generate stunning PDF reports from assessment data with our flexible, 
                  configuration-driven system. No code changes needed for new assessment types.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={onGetStarted}
                  size="lg"
                  className="bg-gradient-primary shadow-elegant hover:shadow-lg transition-all duration-300"
                >
                  <FileText className="h-5 w-5 mr-2" />
                  Start Building Reports
                </Button>
                <Button variant="outline" size="lg">
                  <Download className="h-5 w-5 mr-2" />
                  View Demo
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Shield className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Enterprise Security</span>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Configuration Driven</span>
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <img 
                  src={heroImage} 
                  alt="Assessment Management Dashboard"
                  className="rounded-2xl shadow-elegant w-full h-auto"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-2xl transform rotate-3 scale-105 -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Powerful Features for Modern Assessments
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Everything you need to create, manage, and generate professional assessment reports 
              with enterprise-grade flexibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <Card className="p-8 shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-0 space-y-4">
                <div className="p-3 bg-gradient-primary rounded-lg w-fit shadow-elegant">
                  <Settings className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Configuration Driven</h3>
                  <p className="text-muted-foreground">
                    Add new assessment types without code changes. Define sections, 
                    field mappings, and value classifications through simple configuration.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="p-8 shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-0 space-y-4">
                <div className="p-3 bg-gradient-primary rounded-lg w-fit shadow-elegant">
                  <Download className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">PDF Generation</h3>
                  <p className="text-muted-foreground">
                    Convert HTML templates to professional PDFs using Puppeteer. 
                    Save reports to local filesystem with custom styling.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="p-8 shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-0 space-y-4">
                <div className="p-3 bg-gradient-primary rounded-lg w-fit shadow-elegant">
                  <Shield className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Secure Authentication</h3>
                  <p className="text-muted-foreground">
                    Full authentication system with signup, login, and session management. 
                    Protect your assessment data with enterprise security.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="p-8 shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-0 space-y-4">
                <div className="p-3 bg-gradient-primary rounded-lg w-fit shadow-elegant">
                  <BarChart3 className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Dynamic Data Mapping</h3>
                  <p className="text-muted-foreground">
                    Flexible JSON path mapping for assessment data. Support for multiple 
                    data formats and classification ranges.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Feature 5 */}
            <Card className="p-8 shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-0 space-y-4">
                <div className="p-3 bg-gradient-primary rounded-lg w-fit shadow-elegant">
                  <FileText className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Template Flexibility</h3>
                  <p className="text-muted-foreground">
                    Customizable HTML templates for different assessment types. 
                    Brand your reports with custom styling and layouts.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Feature 6 */}
            <Card className="p-8 shadow-card hover:shadow-elegant transition-all duration-300">
              <CardContent className="p-0 space-y-4">
                <div className="p-3 bg-gradient-primary rounded-lg w-fit shadow-elegant">
                  <Users className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Multi-User Support</h3>
                  <p className="text-muted-foreground">
                    Support multiple users and assessment sessions. Track progress 
                    and generate reports for individuals or groups.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground">
              Ready to Transform Your Assessment Process?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of organizations using AssessmentPro to create 
              professional reports with ease.
            </p>
            <Button 
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-primary shadow-elegant hover:shadow-lg transition-all duration-300"
            >
              <FileText className="h-5 w-5 mr-2" />
              Get Started Today
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HeroSection;