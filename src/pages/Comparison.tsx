import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/ui/glass-card";
import { ProgressCircle } from "@/components/ui/progress-circle";
import { GitCompare, Globe, TrendingUp, Zap, Search, Shield, Eye } from "lucide-react";

interface ComparisonData {
  url: string;
  performance: number;
  seo: number;
  security: number;
  accessibility: number;
  loadTime: number;
  pageSize: number;
}

const Comparison = () => {
  const [url1, setUrl1] = useState("");
  const [url2, setUrl2] = useState("");
  const [comparisonData, setComparisonData] = useState<{site1: ComparisonData | null, site2: ComparisonData | null}>({
    site1: null,
    site2: null
  });
  const [isComparing, setIsComparing] = useState(false);

  const generateMockData = (url: string): ComparisonData => ({
    url,
    performance: 70 + Math.floor(Math.random() * 25),
    seo: 75 + Math.floor(Math.random() * 20),
    security: 80 + Math.floor(Math.random() * 18),
    accessibility: 72 + Math.floor(Math.random() * 23),
    loadTime: Math.random() * 2 + 1,
    pageSize: Math.floor(Math.random() * 800) + 800,
  });

  const handleCompare = () => {
    if (!url1.trim() || !url2.trim()) return;
    
    setIsComparing(true);
    setTimeout(() => {
      setComparisonData({
        site1: generateMockData(url1),
        site2: generateMockData(url2)
      });
      setIsComparing(false);
    }, 2000);
  };

  const getWinner = (score1: number, score2: number) => {
    if (score1 > score2) return "site1";
    if (score2 > score1) return "site2";
    return "tie";
  };

  const metrics = [
    { key: "performance", label: "Performance", icon: Zap, unit: "%" },
    { key: "seo", label: "SEO", icon: Search, unit: "%" },
    { key: "security", label: "Security", icon: Shield, unit: "%" },
    { key: "accessibility", label: "Accessibility", icon: Eye, unit: "%" },
  ];

  return (
    <div className="min-h-screen bg-gradient-bg pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Website
            </span>
            <span className="text-foreground"> Comparison</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Compare two websites side by side to see which performs better
          </p>
        </div>

        {/* Input Section */}
        <GlassCard className="p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Website 1</label>
              <div className="relative">
                <Input
                  type="url"
                  placeholder="https://example1.com"
                  value={url1}
                  onChange={(e) => setUrl1(e.target.value)}
                  className="pl-10 bg-white/5 border-white/20"
                />
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Website 2</label>
              <div className="relative">
                <Input
                  type="url"
                  placeholder="https://example2.com"
                  value={url2}
                  onChange={(e) => setUrl2(e.target.value)}
                  className="pl-10 bg-white/5 border-white/20"
                />
                <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              </div>
            </div>
          </div>
          
          <div className="flex justify-center mt-6">
            <Button
              onClick={handleCompare}
              variant="premium"
              size="lg"
              disabled={!url1.trim() || !url2.trim() || isComparing}
              className="text-lg"
            >
              <GitCompare className="w-5 h-5 mr-2" />
              {isComparing ? "Analyzing..." : "Compare Websites"}
            </Button>
          </div>
        </GlassCard>

        {/* Comparison Results */}
        {comparisonData.site1 && comparisonData.site2 && (
          <div className="space-y-8">
            {/* Overall Scores */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[comparisonData.site1, comparisonData.site2].map((site, index) => {
                const overall = Math.round((site.performance + site.seo + site.security + site.accessibility) / 4);
                return (
                  <GlassCard key={index} className="p-6 text-center" hover>
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Globe className="w-5 h-5 text-primary" />
                      <span className="text-muted-foreground text-sm">{site.url}</span>
                    </div>
                    <h3 className="text-lg font-semibold mb-4 text-foreground">
                      Overall Score
                    </h3>
                    <ProgressCircle
                      value={overall}
                      size="lg"
                      color="primary"
                      className="mx-auto"
                    />
                  </GlassCard>
                );
              })}
            </div>

            {/* Detailed Metrics */}
            <GlassCard className="p-6">
              <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
                Detailed Comparison
              </h2>
              
              <div className="space-y-6">
                {metrics.map(({ key, label, icon: Icon }) => {
                  const score1 = comparisonData.site1![key as keyof ComparisonData] as number;
                  const score2 = comparisonData.site2![key as keyof ComparisonData] as number;
                  const winner = getWinner(score1, score2);
                  
                  return (
                    <div key={key} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                      <div className={`text-center p-4 rounded-xl ${winner === "site1" ? "bg-primary/20 border border-primary/30" : "bg-white/5"}`}>
                        <div className="flex justify-center mb-2">
                          <Icon className={`w-5 h-5 ${winner === "site1" ? "text-primary" : "text-muted-foreground"}`} />
                        </div>
                        <div className={`text-2xl font-bold ${winner === "site1" ? "text-primary" : "text-foreground"}`}>
                          {score1}%
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {comparisonData.site1!.url}
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-lg font-semibold text-foreground">{label}</div>
                        {winner !== "tie" && (
                          <div className="flex items-center justify-center gap-1 mt-1">
                            <TrendingUp className="w-4 h-4 text-primary" />
                            <span className="text-sm text-primary">
                              {winner === "site1" ? "Site 1 Wins" : "Site 2 Wins"}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <div className={`text-center p-4 rounded-xl ${winner === "site2" ? "bg-primary/20 border border-primary/30" : "bg-white/5"}`}>
                        <div className="flex justify-center mb-2">
                          <Icon className={`w-5 h-5 ${winner === "site2" ? "text-primary" : "text-muted-foreground"}`} />
                        </div>
                        <div className={`text-2xl font-bold ${winner === "site2" ? "text-primary" : "text-foreground"}`}>
                          {score2}%
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {comparisonData.site2!.url}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            {/* Additional Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Load Time</h3>
                <div className="flex justify-between items-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">
                      {comparisonData.site1.loadTime.toFixed(1)}s
                    </div>
                    <div className="text-xs text-muted-foreground">{comparisonData.site1.url}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">
                      {comparisonData.site2.loadTime.toFixed(1)}s
                    </div>
                    <div className="text-xs text-muted-foreground">{comparisonData.site2.url}</div>
                  </div>
                </div>
              </GlassCard>
              
              <GlassCard className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-4">Page Size</h3>
                <div className="flex justify-between items-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">
                      {comparisonData.site1.pageSize}KB
                    </div>
                    <div className="text-xs text-muted-foreground">{comparisonData.site1.url}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-foreground">
                      {comparisonData.site2.pageSize}KB
                    </div>
                    <div className="text-xs text-muted-foreground">{comparisonData.site2.url}</div>
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Call to Action */}
            <GlassCard className="p-8 text-center" hover>
              <h2 className="text-2xl font-bold text-foreground mb-4">
                Ready to Optimize Your Website?
              </h2>
              <p className="text-muted-foreground mb-6">
                Get detailed recommendations and improve your website's performance today.
              </p>
              <Button variant="premium" size="lg" className="text-lg">
                Optimize Your Site Now
              </Button>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
};

export default Comparison;