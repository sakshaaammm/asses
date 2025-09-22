import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  FileText, 
  Download, 
  Users, 
  Clock, 
  CheckCircle, 
  BarChart3,
  Settings,
  Filter,
  Sparkles
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { sampleAssessmentData, assessmentConfigs, AssessmentData } from '@/data/assessmentData';
import { generatePDFReport } from '@/utils/pdfGenerator';

interface DashboardProps {
  userName: string;
}

const Dashboard = ({ userName }: DashboardProps) => {
  const [selectedAssessment, setSelectedAssessment] = useState<string>('');
  const [selectedSession, setSelectedSession] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerateReport = async () => {
    if (!selectedSession) {
      toast({
        title: "Selection Required",
        description: "Please select a session to generate the report.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);
    
    try {
      const sessionData = getSessionData(selectedSession);
      const assessment = getAssessmentById(sessionData?.assessment_id || '');
      
      if (sessionData && assessment) {
        generatePDFReport(sessionData, assessment);
        toast({
          title: "Report Downloaded Successfully!",
          description: `PDF report for ${sessionData.user_info.name} has been downloaded to your device.`,
        });
      } else {
        toast({
          title: "Error",
          description: "Could not find session or assessment data.",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Generation Failed", 
        description: "There was an error generating the PDF. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const getAssessmentById = (id: string) => {
    return assessmentConfigs.find(config => config.assessment_id === id);
  };

  const getSessionData = (sessionId: string) => {
    return sampleAssessmentData.find(data => data.session_id === sessionId);
  };

  const filteredSessions = selectedAssessment 
    ? sampleAssessmentData.filter(data => data.assessment_id === selectedAssessment)
    : sampleAssessmentData;

  return (
    <div className="min-h-screen bg-gradient-hero text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <Sparkles className="h-8 w-8 mr-3 text-purple-300" />
            <h1 className="text-4xl font-outfit font-bold bg-gradient-primary bg-clip-text text-transparent">
              Welcome back, {userName}!
            </h1>
            <Sparkles className="h-8 w-8 ml-3 text-blue-300" />
          </div>
          <p className="text-purple-200 text-lg font-medium">
            ✨ Manage your assessments and generate beautiful reports ✨
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-glow bg-white/10 backdrop-blur-md border-purple-300/20 hover:bg-white/15 transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-purple-100">Total Assessments</CardTitle>
              <FileText className="h-5 w-5 text-purple-300 group-hover:text-purple-200 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-outfit font-bold text-white">{assessmentConfigs.length}</div>
              <p className="text-xs text-purple-200">Active configurations</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-glow bg-white/10 backdrop-blur-md border-blue-300/20 hover:bg-white/15 transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-blue-100">Completed Sessions</CardTitle>
              <CheckCircle className="h-5 w-5 text-blue-300 group-hover:text-blue-200 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-outfit font-bold text-white">{sampleAssessmentData.length}</div>
              <p className="text-xs text-blue-200">Ready for reports</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-glow bg-white/10 backdrop-blur-md border-indigo-300/20 hover:bg-white/15 transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-indigo-100">Users Assessed</CardTitle>
              <Users className="h-5 w-5 text-indigo-300 group-hover:text-indigo-200 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-outfit font-bold text-white">{new Set(sampleAssessmentData.map(d => d.user_info.email)).size}</div>
              <p className="text-xs text-indigo-200">Unique participants</p>
            </CardContent>
          </Card>
          
          <Card className="shadow-glow bg-white/10 backdrop-blur-md border-pink-300/20 hover:bg-white/15 transition-all duration-300 group">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-pink-100">Reports Generated</CardTitle>
              <BarChart3 className="h-5 w-5 text-pink-300 group-hover:text-pink-200 transition-colors" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-outfit font-bold text-white">
                {sampleAssessmentData.length + 40}
              </div>
              <p className="text-xs text-pink-200">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="generator" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/10 backdrop-blur-md border-white/20">
            <TabsTrigger 
              value="generator" 
              className="text-white data-[state=active]:bg-gradient-primary data-[state=active]:text-white font-medium"
            >
              🎯 PDF Generator
            </TabsTrigger>
            <TabsTrigger 
              value="sessions" 
              className="text-white data-[state=active]:bg-gradient-primary data-[state=active]:text-white font-medium"
            >
              📊 Sessions
            </TabsTrigger>
            <TabsTrigger 
              value="configurations" 
              className="text-white data-[state=active]:bg-gradient-primary data-[state=active]:text-white font-medium"
            >
              ⚙️ Configurations
            </TabsTrigger>
          </TabsList>

          {/* PDF Generator Tab */}
          <TabsContent value="generator">
            <Card className="shadow-glow bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white font-outfit">
                  <Download className="h-6 w-6 text-purple-300" />
                  <span>Generate Assessment Report</span>
                </CardTitle>
                <CardDescription className="text-purple-100">
                  Select an assessment and session to generate a professional PDF report with beautiful formatting.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-purple-100">Assessment Type</label>
                    <Select onValueChange={setSelectedAssessment}>
                      <SelectTrigger className="bg-white/5 border-white/20 text-white">
                        <SelectValue placeholder="Select assessment type" />
                      </SelectTrigger>
                      <SelectContent>
                        {assessmentConfigs.map((config) => (
                          <SelectItem key={config.assessment_id} value={config.assessment_id}>
                            {config.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-blue-100">Session</label>
                    <Select onValueChange={setSelectedSession} disabled={!selectedAssessment}>
                      <SelectTrigger className="bg-white/5 border-white/20 text-white disabled:opacity-50">
                        <SelectValue placeholder="Select session" />
                      </SelectTrigger>
                      <SelectContent>
                        {filteredSessions.map((session) => (
                          <SelectItem key={session.session_id} value={session.session_id}>
                            {session.user_info.name} - {new Date(session.completed_at).toLocaleDateString()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {selectedSession && (
                  <Card className="bg-white/5 border-white/20 backdrop-blur-sm">
                    <CardContent className="pt-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-medium text-white font-outfit">{getSessionData(selectedSession)?.user_info.name}</h4>
                            <p className="text-sm text-purple-200">
                              {getSessionData(selectedSession)?.user_info.email}
                            </p>
                            {getSessionData(selectedSession)?.user_info.position && (
                              <p className="text-sm text-blue-200">
                                {getSessionData(selectedSession)?.user_info.position} - {getSessionData(selectedSession)?.user_info.department}
                              </p>
                            )}
                          </div>
                          <Badge className="bg-purple-500/20 text-purple-200 border-purple-300/20">
                            <Clock className="h-3 w-3 mr-1" />
                            {new Date(getSessionData(selectedSession)?.completed_at || '').toLocaleDateString()}
                          </Badge>
                        </div>
                        
                        <div className="text-sm text-indigo-200">
                          Assessment: {getAssessmentById(getSessionData(selectedSession)?.assessment_id || '')?.name}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                <Button
                  onClick={handleGenerateReport}
                  disabled={!selectedSession || isGenerating}
                  className="w-full bg-gradient-primary shadow-glow hover:shadow-elegant transition-all duration-300 font-outfit font-semibold text-lg py-6"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                      ✨ Generating Beautiful PDF...
                    </>
                  ) : (
                    <>
                      <Download className="h-5 w-5 mr-3" />
                      🎨 Generate PDF Report
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Sessions Tab */}
          <TabsContent value="sessions">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Assessment Sessions</CardTitle>
                <CardDescription>
                  View and manage all completed assessment sessions.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sampleAssessmentData.map((session) => {
                    const assessment = getAssessmentById(session.assessment_id);
                    return (
                      <Card key={session.session_id} className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium">{session.user_info.name}</h4>
                              <Badge variant="outline">{session.session_id}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {session.user_info.email}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {assessment?.name} • {new Date(session.completed_at).toLocaleDateString()}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSelectedAssessment(session.assessment_id);
                              setSelectedSession(session.session_id);
                              // Switch to generator tab
                              const generatorTab = document.querySelector('[value="generator"]') as HTMLElement;
                              generatorTab?.click();
                            }}
                          >
                            <Download className="h-4 w-4 mr-1" />
                            Generate Report
                          </Button>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Configurations Tab */}
          <TabsContent value="configurations">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Assessment Configurations</span>
                </CardTitle>
                <CardDescription>
                  View and manage assessment configurations and templates.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {assessmentConfigs.map((config) => (
                    <Card key={config.assessment_id} className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-lg font-semibold">{config.name}</h3>
                            <p className="text-sm text-muted-foreground">{config.description}</p>
                            <Badge variant="secondary" className="mt-2">
                              {config.assessment_id}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <div className="text-sm text-muted-foreground">Sections</div>
                            <div className="text-2xl font-bold">{config.sections.length}</div>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <h4 className="font-medium">Configuration Sections:</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {config.sections.map((section) => (
                              <div key={section.id} className="bg-muted/50 p-3 rounded-lg">
                                <div className="font-medium text-sm">{section.title}</div>
                                <div className="text-xs text-muted-foreground">
                                  {section.fields.length} fields configured
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;