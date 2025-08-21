import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/ui/glass-card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, XCircle, Search, Filter } from "lucide-react";

interface Issue {
  id: string;
  title: string;
  severity: "high" | "medium" | "low";
  category: "performance" | "seo" | "security" | "accessibility";
  description: string;
  solution: string;
  impact: string;
}

const Report = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  
  // Generate dynamic issues data
  const issues: Issue[] = [
    {
      id: "1",
      title: "Large image files reducing page speed",
      severity: "high",
      category: "performance",
      description: "Several images are not optimized and exceed 500KB in size, significantly impacting load times.",
      solution: "Compress images using WebP format and implement responsive image loading with proper size attributes.",
      impact: "Can improve page load time by up to 40%"
    },
    {
      id: "2", 
      title: "Missing meta description tags",
      severity: "medium",
      category: "seo",
      description: "Multiple pages lack meta descriptions, reducing search engine visibility and click-through rates.",
      solution: "Add unique, compelling meta descriptions (150-160 characters) for each page targeting relevant keywords.",
      impact: "Can increase organic click-through rates by 15-25%"
    },
    {
      id: "3",
      title: "Insecure HTTP connections detected",
      severity: "high", 
      category: "security",
      description: "Some resources are loaded over HTTP instead of HTTPS, creating security vulnerabilities.",
      solution: "Update all resource URLs to use HTTPS and implement Content Security Policy headers.",
      impact: "Eliminates security warnings and improves user trust"
    },
    {
      id: "4",
      title: "Poor color contrast for text elements",
      severity: "medium",
      category: "accessibility", 
      description: "Text elements don't meet WCAG contrast requirements, making content hard to read for visually impaired users.",
      solution: "Adjust color schemes to achieve minimum 4.5:1 contrast ratio for normal text and 3:1 for large text.",
      impact: "Improves accessibility for 15% of users with visual impairments"
    },
    {
      id: "5",
      title: "Unused CSS and JavaScript bloat",
      severity: "medium",
      category: "performance",
      description: "Large amounts of unused CSS and JavaScript are being loaded, slowing down the page.",
      solution: "Implement code splitting, tree shaking, and remove unused dependencies to reduce bundle size.",
      impact: "Can reduce initial load time by 25-30%"
    },
    {
      id: "6",
      title: "Missing alt attributes on images",
      severity: "high",
      category: "accessibility",
      description: "Images lack descriptive alt attributes, making content inaccessible to screen readers.",
      solution: "Add descriptive alt text to all images that convey meaning, use empty alt='' for decorative images.",
      impact: "Makes content accessible to visually impaired users"
    }
  ];

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         issue.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || issue.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <XCircle className="w-5 h-5 text-destructive" />;
      case "medium":
        return <AlertTriangle className="w-5 h-5 text-accent" />;
      case "low":
        return <CheckCircle className="w-5 h-5 text-primary" />;
      default:
        return <AlertTriangle className="w-5 h-5" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive";
      case "medium":
        return "secondary";
      case "low":
        return "outline";
      default:
        return "outline";
    }
  };

  const categories = [
    { value: "all", label: "All Issues" },
    { value: "performance", label: "Performance" },
    { value: "seo", label: "SEO" },
    { value: "security", label: "Security" },
    { value: "accessibility", label: "Accessibility" },
  ];

  return (
    <div className="min-h-screen bg-gradient-bg pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Detailed
            </span>
            <span className="text-foreground"> Report</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Comprehensive analysis with actionable recommendations
          </p>
        </div>

        {/* Filter Controls */}
        <GlassCard className="p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search issues..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white/5 border-white/20"
              />
            </div>
            
            <div className="flex gap-2">
              <Filter className="w-5 h-5 text-muted-foreground mt-2" />
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <Button
                    key={category.value}
                    variant={selectedCategory === category.value ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.value)}
                  >
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Issues List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-foreground">
              Issues Found ({filteredIssues.length})
            </h2>
            <div className="flex gap-2">
              <Badge variant="destructive" className="text-xs">
                {issues.filter(i => i.severity === "high").length} High
              </Badge>
              <Badge variant="secondary" className="text-xs">
                {issues.filter(i => i.severity === "medium").length} Medium
              </Badge>
              <Badge variant="outline" className="text-xs">
                {issues.filter(i => i.severity === "low").length} Low
              </Badge>
            </div>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {filteredIssues.map((issue) => (
              <AccordionItem key={issue.id} value={issue.id}>
                <GlassCard className="overflow-hidden" hover>
                  <AccordionTrigger className="px-6 py-4 hover:no-underline">
                    <div className="flex items-center gap-4 w-full text-left">
                      {getSeverityIcon(issue.severity)}
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{issue.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={getSeverityColor(issue.severity)} className="text-xs">
                            {issue.severity}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {issue.category}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  
                  <AccordionContent className="px-6 pb-6">
                    <div className="space-y-4 text-sm">
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Problem</h4>
                        <p className="text-muted-foreground">{issue.description}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Recommended Solution</h4>
                        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                          <p className="text-foreground">{issue.solution}</p>
                        </div>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-foreground mb-2">Expected Impact</h4>
                        <p className="text-primary font-medium">{issue.impact}</p>
                      </div>
                    </div>
                  </AccordionContent>
                </GlassCard>
              </AccordionItem>
            ))}
          </Accordion>

          {filteredIssues.length === 0 && (
            <GlassCard className="p-12 text-center">
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No Issues Found</h3>
              <p className="text-muted-foreground">
                {searchTerm || selectedCategory !== "all" 
                  ? "No issues match your current filters." 
                  : "Great job! Your website is performing well."}
              </p>
            </GlassCard>
          )}
        </div>
      </div>
    </div>
  );
};

export default Report;