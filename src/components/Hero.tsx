import { Sparkles, ArrowDown } from "lucide-react";
import { Button } from "./ui/button";

interface HeroProps {
  onGetStarted: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  return (
    <section className="relative overflow-hidden gradient-hero py-20 md:py-32">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary-foreground/80 text-sm mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4" />
          AI-Powered Test Automation
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6 leading-tight animate-fade-in">
          Generate Playwright Tests
          <br />
          <span className="text-gradient">With AI Assistance</span>
        </h1>
        
        <p className="text-lg md:text-xl text-primary-foreground/70 mb-10 max-w-2xl mx-auto animate-fade-in">
          Transform your test requirements into comprehensive Playwright automation scripts. 
          No coding expertise required – just answer simple questions and get production-ready tests.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
          <Button variant="hero" size="xl" onClick={onGetStarted} className="gap-2">
            Start Building Tests
            <ArrowDown className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
          >
            Watch Tutorial
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto animate-fade-in">
          {[
            { value: "90%", label: "Less Manual Work" },
            { value: "11+", label: "Test Cases Ready" },
            { value: "10min", label: "Average Time" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary-foreground">
                {stat.value}
              </div>
              <div className="text-sm text-primary-foreground/60">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
