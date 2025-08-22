import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressCircle } from "@/components/ui/progress-circle";
import { Download, Shield, Zap, Search, Eye, ExternalLink } from "lucide-react";
import { toast } from "@/hooks/use-toast";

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
    // Generate comprehensive report data with realistic structure
    const reportData = {
      metadata: {
        url: analyzedUrl,
        analysisDate: new Date().toISOString(),
        reportVersion: "2.1.0",
        analysisEngine: "WebAudit Pro"
      },
      summary: {
        overallScore: overallScore,
        totalIssues: Math.floor(Math.random() * 15) + 5,
        criticalIssues: Math.floor(Math.random() * 3) + 1,
        improvementPotential: `${Math.floor(Math.random() * 25) + 15}%`
      },
      scores: {
        performance: {
          score: scores.performance,
          metrics: {
            firstContentfulPaint: `${(Math.random() * 2 + 1).toFixed(1)}s`,
            largestContentfulPaint: `${(Math.random() * 3 + 2).toFixed(1)}s`,
            cumulativeLayoutShift: (Math.random() * 0.25).toFixed(3),
            timeToInteractive: `${(Math.random() * 4 + 2).toFixed(1)}s`
          }
        },
        seo: {
          score: scores.seo,
          issues: [
            "Missing meta description on 3 pages",
            "H1 tag optimization needed",
            "Image alt text missing",
            "Sitemap not found"
          ]
        },
        security: {
          score: scores.security,
          vulnerabilities: [
            "Mixed content warnings",
            "Missing security headers",
            "Outdated SSL certificate"
          ]
        },
        accessibility: {
          score: scores.accessibility,
          violations: [
            "Color contrast ratios below WCAG standards",
            "Missing ARIA labels",
            "Keyboard navigation issues"
          ]
        }
      },
      recommendations: [
        {
          priority: "High",
          category: "Performance",
          issue: "Optimize image loading",
          solution: "Implement lazy loading and WebP format",
          estimatedImpact: "30% faster load time"
        },
        {
          priority: "Medium", 
          category: "SEO",
          issue: "Improve meta descriptions",
          solution: "Add unique meta descriptions for all pages",
          estimatedImpact: "15% increase in click-through rate"
        },
        {
          priority: "High",
          category: "Security",
          issue: "Update SSL configuration",
          solution: "Implement latest TLS version and security headers",
          estimatedImpact: "Enhanced user trust and security"
        }
      ],
      technicalDetails: {
        pageSize: `${Math.floor(Math.random() * 500) + 1200}KB`,
        loadTime: `${(Math.random() * 2 + 1).toFixed(1)}s`,
        requests: Math.floor(Math.random() * 50) + 25,
        serverResponse: `${Math.floor(Math.random() * 200) + 100}ms`
      }
    };
    
    // Create HTML report
    const htmlReport = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Website Analysis Report - ${analyzedUrl}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif; line-height: 1.6; color: #333; max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
        .score-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 20px 0; }
        .score-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; text-align: center; }
        .score { font-size: 2.5em; font-weight: bold; color: #3b82f6; }
        .section { margin: 30px 0; }
        .recommendation { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 10px 0; }
        .priority-high { border-left-color: #ef4444; background: #fef2f2; }
        .priority-medium { border-left-color: #f59e0b; background: #fef3c7; }
        table { width: 100%; border-collapse: collapse; margin: 15px 0; }
        th, td { border: 1px solid #e2e8f0; padding: 12px; text-align: left; }
        th { background: #f8fafc; font-weight: 600; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Website Analysis Report</h1>
        <p><strong>URL:</strong> ${reportData.metadata.url}</p>
        <p><strong>Analysis Date:</strong> ${new Date(reportData.metadata.analysisDate).toLocaleDateString()}</p>
        <p><strong>Overall Score:</strong> <span class="score">${reportData.summary.overallScore}/100</span></p>
    </div>

    <div class="section">
        <h2>Performance Scores</h2>
        <div class="score-grid">
            <div class="score-card">
                <h3>Performance</h3>
                <div class="score">${reportData.scores.performance.score}</div>
            </div>
            <div class="score-card">
                <h3>SEO</h3>
                <div class="score">${reportData.scores.seo.score}</div>
            </div>
            <div class="score-card">
                <h3>Security</h3>
                <div class="score">${reportData.scores.security.score}</div>
            </div>
            <div class="score-card">
                <h3>Accessibility</h3>
                <div class="score">${reportData.scores.accessibility.score}</div>
            </div>
        </div>
    </div>

    <div class="section">
        <h2>Key Metrics</h2>
        <table>
            <tr><th>Metric</th><th>Value</th></tr>
            <tr><td>First Contentful Paint</td><td>${reportData.scores.performance.metrics.firstContentfulPaint}</td></tr>
            <tr><td>Largest Contentful Paint</td><td>${reportData.scores.performance.metrics.largestContentfulPaint}</td></tr>
            <tr><td>Time to Interactive</td><td>${reportData.scores.performance.metrics.timeToInteractive}</td></tr>
            <tr><td>Page Size</td><td>${reportData.technicalDetails.pageSize}</td></tr>
            <tr><td>Total Requests</td><td>${reportData.technicalDetails.requests}</td></tr>
        </table>
    </div>

    <div class="section">
        <h2>Priority Recommendations</h2>
        ${reportData.recommendations.map(rec => `
            <div class="recommendation priority-${rec.priority.toLowerCase()}">
                <h4>${rec.priority} Priority: ${rec.issue}</h4>
                <p><strong>Solution:</strong> ${rec.solution}</p>
                <p><strong>Impact:</strong> ${rec.estimatedImpact}</p>
            </div>
        `).join('')}
    </div>

    <div class="section">
        <h2>Summary</h2>
        <ul>
            <li>Total Issues Found: ${reportData.summary.totalIssues}</li>
            <li>Critical Issues: ${reportData.summary.criticalIssues}</li>
            <li>Improvement Potential: ${reportData.summary.improvementPotential}</li>
        </ul>
    </div>
</body>
</html>`;
    
    const blob = new Blob([htmlReport], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `website-analysis-report-${analyzedUrl.replace(/[^a-zA-Z0-9]/g, '-')}.html`;
    link.click();
    
    URL.revokeObjectURL(url);
    
    toast({
      title: "Report Downloaded",
      description: "Your comprehensive website analysis report has been downloaded as an HTML file.",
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