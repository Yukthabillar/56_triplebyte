// Update this page (the content is just a fallback if you fail to update the page)

import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-bg">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
          WebAnalyzer
        </h1>
        <p className="text-xl text-muted-foreground mb-8">This page is no longer used. Please navigate to Home.</p>
        <Button 
          variant="premium" 
          onClick={() => window.location.href = "/"}
        >
          Go to Home
        </Button>
      </div>
    </div>
  );
};

export default Index;
