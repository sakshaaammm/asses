import jsPDF from 'jspdf';
import { AssessmentData, AssessmentConfig } from '@/data/assessmentData';

export const generatePDFReport = (
  sessionData: AssessmentData,
  config: AssessmentConfig
): void => {
  const doc = new jsPDF();
  let yPosition = 20;
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  const contentWidth = pageWidth - (2 * margin);

  // Header
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text(config.template.header, pageWidth / 2, yPosition, { align: 'center' });
  yPosition += 20;

  // Draw header line
  doc.setDrawColor(114, 70, 252); // Purple color
  doc.setLineWidth(2);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  yPosition += 20;

  // User Information Section
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Assessment Information', margin, yPosition);
  yPosition += 15;

  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`Name: ${sessionData.user_info.name}`, margin, yPosition);
  yPosition += 8;
  doc.text(`Email: ${sessionData.user_info.email}`, margin, yPosition);
  yPosition += 8;
  
  if (sessionData.user_info.position) {
    doc.text(`Position: ${sessionData.user_info.position}`, margin, yPosition);
    yPosition += 8;
  }
  
  if (sessionData.user_info.department) {
    doc.text(`Department: ${sessionData.user_info.department}`, margin, yPosition);
    yPosition += 8;
  }

  doc.text(`Completed: ${new Date(sessionData.completed_at).toLocaleDateString()}`, margin, yPosition);
  yPosition += 8;
  doc.text(`Session ID: ${sessionData.session_id}`, margin, yPosition);
  yPosition += 20;

  // Assessment Results
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text('Assessment Results', margin, yPosition);
  yPosition += 15;

  config.sections.forEach((section) => {
    // Section Header
    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text(section.title, margin, yPosition);
    yPosition += 12;

    section.fields.forEach((field) => {
      // Get value from assessment results using path
      const value = getValueByPath(sessionData.assessment_results, field.path);
      
      doc.setFontSize(11);
      doc.setFont('helvetica', 'normal');
      
      let displayValue = '';
      let classification = '';
      
      if (field.type === 'percentage') {
        displayValue = `${value}%`;
      } else if (field.type === 'classification' && field.classification) {
        displayValue = `${value}%`;
        const range = field.classification.ranges.find(r => value >= r.min && value <= r.max);
        if (range) {
          classification = ` (${range.label})`;
        }
      } else {
        displayValue = String(value);
      }

      doc.text(`${field.label}: ${displayValue}${classification}`, margin + 10, yPosition);
      
      // Add progress bar for percentage values
      if (field.type === 'percentage' || field.type === 'classification') {
        const barWidth = 80;
        const barHeight = 4;
        const barX = margin + 140;
        const barY = yPosition - 3;
        
        // Background bar
        doc.setFillColor(230, 230, 230);
        doc.rect(barX, barY, barWidth, barHeight, 'F');
        
        // Progress bar
        const progressWidth = (value / 100) * barWidth;
        doc.setFillColor(114, 70, 252); // Purple
        doc.rect(barX, barY, progressWidth, barHeight, 'F');
      }
      
      yPosition += 12;
    });
    
    yPosition += 10;
  });

  // Footer
  yPosition = doc.internal.pageSize.height - 30;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'italic');
  doc.text(config.template.footer, pageWidth / 2, yPosition, { align: 'center' });
  
  // Generate timestamp
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const fileName = `assessment-report-${sessionData.session_id}-${timestamp}.pdf`;
  
  // Save the PDF
  doc.save(fileName);
};

// Helper function to get nested object values by path
const getValueByPath = (obj: any, path: string): any => {
  return path.split('.').reduce((current, key) => current?.[key], obj);
};