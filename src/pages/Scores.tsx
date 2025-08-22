import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressCircle } from "@/components/ui/progress-circle";
import { Download, Shield, Zap, Search, Eye, ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import jsPDF from "jspdf";

interface ScoreData {
  performance: number;
  seo: number;
  security: number;
  accessibility: number;
}

const Scores = () => {
  const navigate = useNavigate();
  const [scores, setScores] = useState<ScoreData>({ performance: 0, seo: 0, security: 0, accessibility: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [analyzedUrl, setAnalyzedUrl] = useState("");

  useEffect(() => {
    const url = localStorage.getItem("analyzedUrl") || "example.com";
    setAnalyzedUrl(url);
    
    // Simulate realistic scoring with some randomization
    setTimeout(() => {
      const baseScores = {
        performance: 78 + Math.floor(Math.random() * 20),
        seo: 85 + Math.floor(Math.random() * 12),
        security: 82 + Math.floor(Math.random() * 15),
        accessibility: 76 + Math.floor(Math.random() * 18),
      };
      
      setScores(baseScores);
      setIsLoading(false);
    }, 2000);
  }, []);

  const handleDownloadReport = () => {
    const doc = new jsPDF();
    
    // Generate dynamic report data
    const reportData = {
      url: analyzedUrl,
      timestamp: new Date().toISOString(),
      scores: scores,
      overallScore: overallScore,
      issues: Math.floor(Math.random() * 15) + 5,
      criticalIssues: Math.floor(Math.random() * 3) + 1,
      recommendations: Math.floor(Math.random() * 10) + 8,
      technicalDetails: {
        pageSize: `${Math.floor(Math.random() * 500) + 1200}KB`,
        loadTime: `${(Math.random() * 2 + 1).toFixed(1)}s`,
        requests: Math.floor(Math.random() * 50) + 25,
        serverResponse: `${Math.floor(Math.random() * 200) + 100}ms`
      }
    };

    // PDF styling
    const primaryColor = [59, 130, 246]; // Blue
    const darkColor = [31, 41, 55]; // Dark gray
    const lightColor = [156, 163, 175]; // Light gray

    // Header
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('Fixify', 20, 25);
    
    doc.setFontSize(14);
    doc.setFont(undefined, 'normal');
    doc.text('Website Analysis Report', 20, 35);

    // Website URL and Date
    doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
    doc.setFontSize(12);
    doc.text(`Website: ${reportData.url}`, 20, 55);
    doc.text(`Analysis Date: ${new Date(reportData.timestamp).toLocaleDateString()}`, 20, 65);

    // Overall Score
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Overall Performance Score', 20, 85);
    
    doc.setFontSize(36);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.text(`${reportData.overallScore}/100`, 20, 105);
    
    doc.setFontSize(12);
    doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
    doc.setFont(undefined, 'normal');
    const scoreDescription = reportData.overallScore >= 90 ? "Excellent" : 
                           reportData.overallScore >= 75 ? "Good" : 
                           reportData.overallScore >= 60 ? "Fair" : "Needs Improvement";
    doc.text(`Performance Rating: ${scoreDescription}`, 20, 115);

    // Individual Scores Section
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Individual Scores', 20, 135);
    
    const scoreItems = [
      { label: 'Performance', score: reportData.scores.performance },
      { label: 'SEO', score: reportData.scores.seo },
      { label: 'Security', score: reportData.scores.security },
      { label: 'Accessibility', score: reportData.scores.accessibility }
    ];

    let yPosition = 150;
    scoreItems.forEach((item, index) => {
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
      doc.text(`${item.label}:`, 25, yPosition);
      
      doc.setFont(undefined, 'bold');
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text(`${item.score}/100`, 80, yPosition);
      
      yPosition += 15;
    });

    // Technical Details Section
    yPosition += 10;
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
    doc.text('Technical Metrics', 20, yPosition);
    
    yPosition += 15;
    const technicalMetrics = [
      { label: 'Page Size', value: reportData.technicalDetails.pageSize },
      { label: 'Load Time', value: reportData.technicalDetails.loadTime },
      { label: 'Total Requests', value: reportData.technicalDetails.requests.toString() },
      { label: 'Server Response', value: reportData.technicalDetails.serverResponse }
    ];

    technicalMetrics.forEach(metric => {
      doc.setFontSize(12);
      doc.setFont(undefined, 'normal');
      doc.text(`${metric.label}:`, 25, yPosition);
      doc.setFont(undefined, 'bold');
      doc.text(metric.value, 80, yPosition);
      yPosition += 12;
    });

    // Issues Summary
    yPosition += 10;
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Issues Summary', 20, yPosition);
    
    yPosition += 15;
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text(`Total Issues Found: ${reportData.issues}`, 25, yPosition);
    yPosition += 12;
    doc.text(`Critical Issues: ${reportData.criticalIssues}`, 25, yPosition);
    yPosition += 12;
    doc.text(`Recommendations: ${reportData.recommendations}`, 25, yPosition);

    // New page for detailed recommendations
    doc.addPage();
    
    // Page 2 Header
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, 210, 25, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Detailed Recommendations', 20, 18);

    // Priority Recommendations
    yPosition = 40;
    const recommendations = [
      {
        priority: "High",
        category: "Performance",
        issue: "Optimize image loading and compression",
        solution: "Implement lazy loading and convert images to WebP format",
        impact: "Can improve page load time by up to 40%"
      },
      {
        priority: "High",
        category: "SEO",
        issue: "Missing meta descriptions on multiple pages",
        solution: "Add unique, compelling meta descriptions (150-160 chars) for each page",
        impact: "Can increase organic click-through rates by 15-25%"
      },
      {
        priority: "Medium",
        category: "Security",
        issue: "Update SSL configuration and security headers",
        solution: "Implement latest TLS version and add security headers",
        impact: "Enhanced user trust and security compliance"
      },
      {
        priority: "Medium",
        category: "Accessibility",
        issue: "Improve color contrast and ARIA labels",
        solution: "Adjust color schemes to meet WCAG standards and add proper ARIA attributes",
        impact: "Makes content accessible to visually impaired users"
      }
    ];

    recommendations.forEach((rec, index) => {
      if (yPosition > 250) {
        doc.addPage();
        yPosition = 20;
      }

      // Priority badge
      doc.setFillColor(rec.priority === "High" ? 239 : 245, rec.priority === "High" ? 68 : 158, rec.priority === "High" ? 68 : 11);
      doc.roundedRect(20, yPosition - 8, 30, 12, 2, 2, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(8);
      doc.setFont(undefined, 'bold');
      doc.text(rec.priority.toUpperCase(), 22, yPosition - 2);

      // Category
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFontSize(10);
      doc.text(`[${rec.category}]`, 55, yPosition - 2);

      yPosition += 8;

      // Issue title
      doc.setTextColor(darkColor[0], darkColor[1], darkColor[2]);
      doc.setFontSize(12);
      doc.setFont(undefined, 'bold');
      const issueLines = doc.splitTextToSize(rec.issue, 170);
      doc.text(issueLines, 20, yPosition);
      yPosition += issueLines.length * 6;

      // Solution
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.setTextColor(lightColor[0], lightColor[1], lightColor[2]);
      doc.text('Solution:', 20, yPosition);
      yPosition += 8;
      const solutionLines = doc.splitTextToSize(rec.solution, 170);
      doc.text(solutionLines, 20, yPosition);
      yPosition += solutionLines.length * 5;

      // Impact
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.text('Expected Impact:', 20, yPosition);
      yPosition += 6;
      const impactLines = doc.splitTextToSize(rec.impact, 170);
      doc.text(impactLines, 20, yPosition);
      yPosition += impactLines.length * 5 + 15;
    });

    // Footer on last page
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(8);
      doc.setTextColor(lightColor[0], lightColor[1], lightColor[2]);
      doc.text(`Generated by Fixify | Page ${i} of ${pageCount}`, 20, 285);
      doc.text(`Report ID: ${Date.now()}`, 150, 285);
    }

    // Save the PDF
    const fileName = `fixify-analysis-${analyzedUrl.replace(/[^a-zA-Z0-9]/g, '-')}.pdf`;
    doc.save(fileName);
    
    toast({
      title: "PDF Report Downloaded",
      description: "Your comprehensive website analysis report has been downloaded as a PDF file.",
    });
  };

  const scoreItems = [
    { 
      key: "performance" as keyof ScoreData, 
      label: "Performance", 
      icon: Zap, 
      color: "primary" as const,
      description: "Page loading speed and optimization"
    },
    { 
      key: "seo" as keyof ScoreData, 
      label: "SEO", 
      icon: Search, 
      color: "secondary" as const,
      description: "Search engine optimization quality"
    },
    { 
      key: "security" as keyof ScoreData, 
      label: "Security", 
      icon: Shield, 
      color: "accent" as const,
      description: "Website security and vulnerabilities"
    },
    { 
      key: "accessibility" as keyof ScoreData, 
      label: "Accessibility", 
      icon: Eye, 
      color: "primary" as const,
      description: "User experience and accessibility standards"
    },
  ];

  const overallScore = Math.round(
    Object.values(scores).reduce((sum, score) => sum + score, 0) / 4
  );

  return (
    <div className="min-h-screen bg-gradient-bg pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ExternalLink className="w-5 h-5 text-primary" />
            <span className="text-muted-foreground">{analyzedUrl}</span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Analysis
            </span>
            <span className="text-foreground"> Results</span>
          </h1>
          
          <p className="text-muted-foreground text-lg">
            Complete performance analysis for your website
          </p>
        </div>

        {/* Overall Score */}
        <GlassCard className="p-8 mb-8 text-center" hover>
          <div className="flex flex-col items-center">
            <h2 className="text-2xl font-semibold mb-6 text-foreground">Overall Score</h2>
            <ProgressCircle
              value={isLoading ? 0 : overallScore}
              size="lg"
              color="primary"
              className="mb-4"
            />
            <p className="text-muted-foreground">
              {overallScore >= 90 ? "Excellent" : overallScore >= 75 ? "Good" : overallScore >= 60 ? "Fair" : "Needs Improvement"}
            </p>
          </div>
        </GlassCard>

        {/* Individual Scores */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {scoreItems.map(({ key, label, icon: Icon, color, description }) => (
            <GlassCard key={key} className="p-6 text-center" hover>
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              
              <h3 className="text-lg font-semibold mb-2 text-foreground">{label}</h3>
              
              <ProgressCircle
                value={isLoading ? 0 : scores[key]}
                size="md"
                color={color}
                className="mb-4 mx-auto"
              />
              
              <p className="text-xs text-muted-foreground">{description}</p>
            </GlassCard>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={handleDownloadReport}
            variant="premium" 
            size="lg" 
            className="text-lg"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Full Report
          </Button>
          
          <Button 
            variant="glass" 
            size="lg"
            onClick={() => navigate("/report")}
            className="text-lg"
          >
            View Detailed Analysis
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <GlassCard className="p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {Math.floor(Math.random() * 15) + 5}
            </div>
            <div className="text-sm text-muted-foreground">Issues Found</div>
          </GlassCard>
          
          <GlassCard className="p-4 text-center">
            <div className="text-2xl font-bold text-secondary mb-1">
              {Math.floor(Math.random() * 10) + 8}
            </div>
            <div className="text-sm text-muted-foreground">Recommendations</div>
          </GlassCard>
          
          <GlassCard className="p-4 text-center">
            <div className="text-2xl font-bold text-accent mb-1">
              {(Math.random() * 2 + 1).toFixed(1)}s
            </div>
            <div className="text-sm text-muted-foreground">Load Time</div>
          </GlassCard>
          
          <GlassCard className="p-4 text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {Math.floor(Math.random() * 500) + 1200}
            </div>
            <div className="text-sm text-muted-foreground">Page Size (KB)</div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Scores;