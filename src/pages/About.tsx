import { GlassCard } from "@/components/ui/glass-card";
import { Target, Eye, Zap, Globe, Users, TrendingUp } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Target,
      title: "Our Vision",
      description: "To democratize web performance analysis and make high-quality website optimization accessible to everyone, from startups to enterprises.",
    },
    {
      icon: Eye,
      title: "Our Mission", 
      description: "Empowering developers and businesses with actionable insights to build faster, more secure, and more accessible websites that deliver exceptional user experiences.",
    },
    {
      icon: Zap,
      title: "Future Scope",
      description: "Expanding into AI-powered recommendations, real-time monitoring, and automated optimization tools to revolutionize how we approach web performance.",
    },
  ];

  const stats = [
    { icon: Globe, value: "50K+", label: "Websites Analyzed" },
    { icon: Users, value: "10K+", label: "Happy Users" },
    { icon: TrendingUp, value: "25%", label: "Average Performance Boost" },
    { icon: Zap, value: "99.9%", label: "Uptime Guarantee" },
  ];

  return (
    <div className="min-h-screen bg-gradient-bg pt-24 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-2xl bg-gradient-primary/20 backdrop-blur-sm border border-primary/30">
              <Globe className="w-12 h-12 text-primary" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              About
            </span>
            <span className="text-foreground"> WebAnalyzer</span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We're on a mission to make the web faster, more secure, and more accessible. 
            Our cutting-edge analysis platform helps developers and businesses optimize 
            their websites for peak performance and user experience.
          </p>
        </div>

        {/* Vision, Mission, Future Scope */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <GlassCard 
              key={index} 
              className="p-8 text-center h-full animate-slide-in" 
              hover
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-2xl bg-gradient-primary/20 border border-primary/30">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>

        {/* Stats Section */}
        <GlassCard className="p-8 mb-16" hover>
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Platform
            </span>
            <span> Statistics</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-3">
                  <div className="p-3 rounded-xl bg-primary/20 border border-primary/30">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
                
                <div className="text-3xl font-bold text-foreground mb-1">
                  {stat.value}
                </div>
                
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Technology Section */}
        <GlassCard className="p-8 mb-16" hover>
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Powered by
            </span>
            <span> Advanced Technology</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">AI-Driven Analysis</h3>
              <p className="text-muted-foreground">
                Our machine learning algorithms analyze thousands of performance metrics 
                to provide accurate, actionable insights tailored to your specific website.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground">Real-time Monitoring</h3>
              <p className="text-muted-foreground">
                Continuous performance tracking ensures you stay ahead of issues before 
                they impact your users, with instant alerts and notifications.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground">Global Testing</h3>
              <p className="text-muted-foreground">
                Test your website from multiple geographic locations to understand 
                performance variations and optimize for global audiences.
              </p>
              
              <h3 className="text-xl font-semibold text-foreground">Comprehensive Reporting</h3>
              <p className="text-muted-foreground">
                Detailed reports with prioritized recommendations help you focus on 
                changes that will have the biggest impact on your website's performance.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Team Section */}
        <GlassCard className="p-8 text-center" hover>
          <h2 className="text-3xl font-bold text-foreground mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Built by
            </span>
            <span> Performance Experts</span>
          </h2>
          
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
            Our team combines decades of experience in web development, performance optimization, 
            and user experience design to deliver the most comprehensive analysis platform available.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "Performance Engineering",
              "Security Analysis", 
              "Accessibility Compliance"
            ].map((expertise, index) => (
              <div key={index} className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-primary font-semibold">{expertise}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default About;