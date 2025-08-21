import { useState, useEffect } from "react";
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
    // Generate dynamic report data
    const reportData = {
      url: analyzedUrl,
      timestamp: new Date().toISOString(),
      scores: scores,
      issues: Math.floor(Math.random() * 15) + 5,
      recommendations: Math.floor(Math.random() * 10) + 8,
    };
    
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `web-analysis-${analyzedUrl.replace(/[^a-zA-Z0-9]/g, '-')}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast({
      title: "Report Downloaded",
      description: "Your detailed analysis report has been downloaded successfully.",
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
            onClick={() => window.location.href = "/report"}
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