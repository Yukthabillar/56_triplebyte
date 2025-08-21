import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/ui/glass-card";
import ParticleBackground from "@/components/ParticleBackground";
import { Search, Zap, Globe } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const Home = () => {
  const [url, setUrl] = useState("");
  const navigate = useNavigate();

  const handleAnalyze = () => {
    if (!url.trim()) {
      toast({
        title: "URL Required",
        description: "Please enter a website URL to analyze",
        variant: "destructive",
      });
      return;
    }

    // Store URL for analysis
    localStorage.setItem("analyzedUrl", url);
    navigate("/scores");
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <ParticleBackground />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex items-center justify-center mb-6">
            <div className="p-4 rounded-2xl bg-gradient-primary/20 backdrop-blur-sm border border-primary/30">
              <Globe className="w-12 h-12 text-primary" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Web
            </span>
            <span className="text-foreground">Analyzer</span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Analyze any website's performance, SEO, security, and accessibility 
            with our advanced AI-powered scanning technology.
          </p>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              <span>Lightning Fast</span>
            </div>
            <div className="flex items-center gap-2">
              <Search className="w-4 h-4 text-primary" />
              <span>Deep Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <span>Global Insights</span>
            </div>
          </div>
        </div>

        <GlassCard className="p-8 max-w-2xl w-full animate-slide-in" hover>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Website URL
              </label>
              <div className="relative">
                <Input
                  type="url"
                  placeholder="https://example.com"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="pl-12 h-14 bg-white/5 border-white/20 rounded-xl text-lg backdrop-blur-sm focus:border-primary/50 focus:bg-white/10"
                  onKeyDown={(e) => e.key === "Enter" && handleAnalyze()}
                />
                <Globe className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              </div>
            </div>
            
            <Button
              onClick={handleAnalyze}
              variant="premium"
              size="lg"
              className="w-full h-14 text-lg font-semibold animate-glow"
            >
              <Search className="w-5 h-5 mr-2" />
              Analyze Website
            </Button>
          </div>
        </GlassCard>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
          {[
            {
              title: "Performance",
              description: "Page speed, loading times, and optimization metrics",
              icon: Zap,
            },
            {
              title: "SEO Analysis",
              description: "Search engine optimization and visibility insights",
              icon: Search,
            },
            {
              title: "Security Scan",
              description: "Vulnerability detection and security recommendations",
              icon: Globe,
            },
          ].map((feature, index) => (
            <GlassCard key={index} className="p-6 text-center" hover>
              <div className="flex justify-center mb-4">
                <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;