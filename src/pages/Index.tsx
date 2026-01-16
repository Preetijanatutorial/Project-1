
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileText, BookText, FileQuestion, Sparkles, Zap, Shield, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Index = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  useEffect(() => {
    // If already logged in, redirect to dashboard
    if (isLoggedIn) {
      navigate("/dashboard");
    }
  }, [isLoggedIn, navigate]);

  const features = [
    {
      icon: FileText,
      title: "Text Summarizer",
      description: "Instantly summarize any text with our advanced AI technology."
    },
    {
      icon: BookText,
      title: "PDF Summarizer",
      description: "Extract key information from PDFs, saving you hours of reading."
    },
    {
      icon: FileQuestion,
      title: "FlashModes",
      description: "Generate insightful questions from your content for better learning."
    }
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Save Time",
      description: "Process lengthy documents in seconds rather than hours."
    },
    {
      icon: Shield,
      title: "Comprehensive Analysis",
      description: "Get complete understanding without missing key details."
    },
    {
      icon: Check,
      title: "Enhanced Learning",
      description: "Improve retention through our question generation system."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-accent/80 to-background py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-black/[0.02] bg-[length:20px_20px]" />
        
        {/* Abstract shapes for visual interest */}
        <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-gradient-to-r from-primary/20 to-blue-400/20 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-72 h-72 rounded-full bg-gradient-to-r from-blue-400/20 to-primary/20 blur-3xl" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="inline-block animate-fade-in opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
              <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                Intelligent Content Processing
              </span>
            </div>
            
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance animate-fade-in opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
              <span className="gradient-text">
                Summarize and Learn
              </span>{" "}
              with Advanced AI
            </h1>
            
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl animate-fade-in opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              Transform how you process information with our suite of AI-powered tools. 
              Summarize text, extract insights from PDFs, and generate learning materials instantly.
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in opacity-0" style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}>
              <Button 
                size="lg" 
                className="group btn-shine relative overflow-hidden bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-600 transition-all duration-300 shadow-md"
                onClick={() => navigate("/login")}
              >
                <span className="relative z-10 flex items-center">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="group button-hover bg-white/80 backdrop-blur-sm"
                onClick={() => window.scrollTo({ top: document.getElementById('features')?.offsetTop, behavior: 'smooth' })}
              >
                Learn More
              </Button>
            </div>
            
            <div className="mt-12 animate-fade-in opacity-0 w-full max-w-lg mx-auto" style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}>
              <div className="frost-panel p-1 overflow-hidden">
                <div className="rounded-lg overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2340&q=80" 
                    alt="AI summarizing content" 
                    className="w-full h-auto rounded-lg transform transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute -bottom-px left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Features Section */}
      <div id="features" className="py-20 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-r from-accent/30 to-primary/10 blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-gradient-to-r from-primary/10 to-accent/30 blur-3xl -z-10" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title-center gradient-text text-3xl font-bold mb-4">Powerful AI Tools</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our suite of tools helps you digest information efficiently and create learning materials in seconds.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={cn(
                  "glass card-3d p-6 rounded-xl relative overflow-hidden",
                  "border border-border/50 shadow-sm"
                )}
                style={{ animationDelay: `${0.2 + index * 0.2}s`, animationFillMode: "forwards" }}
              >
                <div className="absolute top-0 right-0 -mt-8 -mr-8 w-24 h-24 rounded-full bg-gradient-to-br from-primary/10 to-blue-400/10 blur-2xl" />
                
                <div className="relative">
                  <div className="feature-icon-container h-12 w-12 mb-5">
                    <feature.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Benefits Section */}
      <div className="py-20 bg-accent/10 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title-center gradient-text text-3xl font-bold mb-4">Why Choose Summarize It</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform is designed to make information processing efficient, accurate, and accessible.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="enhanced-card"
              >
                <div className="p-6">
                  <div className="feature-icon-container h-12 w-12 mb-5">
                    <benefit.icon size={24} className="text-primary" />
                  </div>
                  <h3 className="font-semibold text-xl mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Button 
              size="lg" 
              className="group btn-shine relative overflow-hidden bg-gradient-to-r from-primary to-blue-500 hover:from-primary/90 hover:to-blue-600 transition-all duration-300 shadow-md"
              onClick={() => navigate("/login")}
            >
              <span className="relative z-10 flex items-center">
                Start Summarizing Now
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2023 Summarize It. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
