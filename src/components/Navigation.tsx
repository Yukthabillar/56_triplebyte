import { Link, useLocation } from "react-router-dom";
import { Globe, BarChart3, FileText, GitCompare, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Analyze", icon: Globe },
    { path: "/scores", label: "Scores", icon: BarChart3 },
    { path: "/report", label: "Report", icon: FileText },
    { path: "/compare", label: "Compare", icon: GitCompare },
    { path: "/about", label: "About", icon: Info },
  ];

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-gradient-card backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-3 shadow-glass">
        <div className="flex items-center space-x-8">
          <Link
            to="/"
            className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent"
          >
            WebAnalyzer
          </Link>
          <div className="flex space-x-6">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={cn(
                  "flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 group relative",
                  location.pathname === path
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{label}</span>
                {location.pathname === path && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary rounded-full" />
                )}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-primary rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;