// Assessment data structure for the system
export interface AssessmentData {
  session_id: string;
  assessment_id: string;
  user_info: {
    name: string;
    email: string;
    position?: string;
    department?: string;
  };
  assessment_results: {
    [key: string]: any;
  };
  completed_at: string;
}

export interface AssessmentConfig {
  assessment_id: string;
  name: string;
  description: string;
  sections: {
    id: string;
    title: string;
    fields: {
      label: string;
      path: string;
      type: 'text' | 'number' | 'percentage' | 'classification';
      classification?: {
        ranges: { min: number; max: number; label: string; color: string }[];
      };
    }[];
  }[];
  template: {
    header: string;
    footer: string;
    styling: any;
  };
}

// Sample assessment configurations
export const assessmentConfigs: AssessmentConfig[] = [
  {
    assessment_id: "as_hr_02",
    name: "HR Skills Assessment",
    description: "Comprehensive evaluation of HR competencies and soft skills",
    sections: [
      {
        id: "communication",
        title: "Communication Skills",
        fields: [
          {
            label: "Verbal Communication",
            path: "skills.communication.verbal",
            type: "percentage"
          },
          {
            label: "Written Communication", 
            path: "skills.communication.written",
            type: "percentage"
          },
          {
            label: "Active Listening",
            path: "skills.communication.listening",
            type: "classification",
            classification: {
              ranges: [
                { min: 0, max: 40, label: "Needs Improvement", color: "#ef4444" },
                { min: 41, max: 70, label: "Good", color: "#f97316" },
                { min: 71, max: 100, label: "Excellent", color: "#22c55e" }
              ]
            }
          }
        ]
      },
      {
        id: "leadership",
        title: "Leadership & Management",
        fields: [
          {
            label: "Team Management",
            path: "skills.leadership.team_management",
            type: "percentage"
          },
          {
            label: "Decision Making",
            path: "skills.leadership.decision_making", 
            type: "percentage"
          }
        ]
      }
    ],
    template: {
      header: "HR Skills Assessment Report",
      footer: "Assessment Management System - Confidential",
      styling: {
        primaryColor: "#6366f1",
        accentColor: "#8b5cf6"
      }
    }
  },
  {
    assessment_id: "as_card_01", 
    name: "Career Development Assessment",
    description: "Personal and professional development evaluation",
    sections: [
      {
        id: "technical_skills",
        title: "Technical Competencies",
        fields: [
          {
            label: "Programming Skills",
            path: "technical.programming.overall",
            type: "classification",
            classification: {
              ranges: [
                { min: 0, max: 50, label: "Beginner", color: "#f59e0b" },
                { min: 51, max: 80, label: "Intermediate", color: "#10b981" },
                { min: 81, max: 100, label: "Advanced", color: "#6366f1" }
              ]
            }
          },
          {
            label: "Problem Solving",
            path: "technical.problem_solving",
            type: "percentage"
          }
        ]
      },
      {
        id: "soft_skills",
        title: "Soft Skills",
        fields: [
          {
            label: "Adaptability",
            path: "soft_skills.adaptability",
            type: "percentage"
          },
          {
            label: "Collaboration",
            path: "soft_skills.collaboration",
            type: "percentage"
          }
        ]
      }
    ],
    template: {
      header: "Career Development Assessment Report",
      footer: "Assessment Management System - Personal Development",
      styling: {
        primaryColor: "#8b5cf6",
        accentColor: "#ec4899"
      }
    }
  }
];

// Sample assessment data
export const sampleAssessmentData: AssessmentData[] = [
  {
    session_id: "sess_hr_001",
    assessment_id: "as_hr_02",
    user_info: {
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      position: "HR Manager",
      department: "Human Resources"
    },
    assessment_results: {
      skills: {
        communication: {
          verbal: 85,
          written: 78,
          listening: 92
        },
        leadership: {
          team_management: 88,
          decision_making: 82
        }
      }
    },
    completed_at: "2024-01-15T10:30:00Z"
  },
  {
    session_id: "sess_dev_001", 
    assessment_id: "as_card_01",
    user_info: {
      name: "Alex Chen",
      email: "alex.chen@company.com",
      position: "Software Developer",
      department: "Engineering"
    },
    assessment_results: {
      technical: {
        programming: {
          overall: 75
        },
        problem_solving: 82
      },
      soft_skills: {
        adaptability: 88,
        collaboration: 85
      }
    },
    completed_at: "2024-01-16T14:20:00Z"
  },
  {
    session_id: "sess_hr_002",
    assessment_id: "as_hr_02",
    user_info: {
      name: "Marcus Williams",
      email: "marcus.williams@company.com",
      position: "Senior HR Specialist",
      department: "Human Resources"
    },
    assessment_results: {
      skills: {
        communication: {
          verbal: 91,
          written: 85,
          listening: 88
        },
        leadership: {
          team_management: 79,
          decision_making: 86
        }
      }
    },
    completed_at: "2024-01-18T09:15:00Z"
  },
  {
    session_id: "sess_dev_002",
    assessment_id: "as_card_01",
    user_info: {
      name: "Emma Rodriguez",
      email: "emma.rodriguez@company.com",
      position: "Frontend Developer",
      department: "Engineering"
    },
    assessment_results: {
      technical: {
        programming: {
          overall: 88
        },
        problem_solving: 91
      },
      soft_skills: {
        adaptability: 92,
        collaboration: 89
      }
    },
    completed_at: "2024-01-19T16:45:00Z"
  },
  {
    session_id: "sess_hr_003",
    assessment_id: "as_hr_02",
    user_info: {
      name: "Priya Patel",
      email: "priya.patel@company.com",
      position: "HR Business Partner",
      department: "Human Resources"
    },
    assessment_results: {
      skills: {
        communication: {
          verbal: 94,
          written: 89,
          listening: 96
        },
        leadership: {
          team_management: 92,
          decision_making: 88
        }
      }
    },
    completed_at: "2024-01-20T11:30:00Z"
  },
  {
    session_id: "sess_dev_003",
    assessment_id: "as_card_01",
    user_info: {
      name: "David Kim",
      email: "david.kim@company.com",
      position: "Full Stack Developer",
      department: "Engineering"
    },
    assessment_results: {
      technical: {
        programming: {
          overall: 82
        },
        problem_solving: 87
      },
      soft_skills: {
        adaptability: 85,
        collaboration: 91
      }
    },
    completed_at: "2024-01-21T13:20:00Z"
  },
  {
    session_id: "sess_hr_004",
    assessment_id: "as_hr_02",
    user_info: {
      name: "Lisa Thompson",
      email: "lisa.thompson@company.com",
      position: "Talent Acquisition Manager",
      department: "Human Resources"
    },
    assessment_results: {
      skills: {
        communication: {
          verbal: 87,
          written: 92,
          listening: 85
        },
        leadership: {
          team_management: 84,
          decision_making: 89
        }
      }
    },
    completed_at: "2024-01-22T14:45:00Z"
  }
];