import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PromptWizard } from "@/components/wizard/PromptWizard";
import { PromptProvider, usePrompt } from "@/contexts/PromptContext";
import { toast } from "@/hooks/use-toast";

const IndexContent = () => {
  const { hasRestoredDraft } = usePrompt();
  const [showWizard, setShowWizard] = useState(hasRestoredDraft);
  const wizardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (hasRestoredDraft) {
      toast({
        title: "Draft restored",
        description: "Picked up where you left off. Use Reset on the last step to start fresh.",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetStarted = () => {
    setShowWizard(true);
    setTimeout(() => {
      wizardRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          <Hero onGetStarted={handleGetStarted} />
          
          {showWizard && (
            <section
              ref={wizardRef}
              className="py-16 px-6 bg-gradient-to-b from-muted/50 to-background"
            >
              <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Build Your Automation Prompt
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Follow the steps below to generate a comprehensive prompt for GitHub Copilot or Claude Code.
                    Each section guides you through the information needed for high-quality test generation.
                  </p>
                </div>
                
                <PromptWizard />
              </div>
            </section>
          )}
          
          {!showWizard && (
            <section className="py-20 px-6">
              <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold text-foreground text-center mb-12">
                  How It Works
                </h2>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      step: "01",
                      title: "Describe Your Feature",
                      description:
                        "Provide context about the feature, business rules, and test scenarios you want to automate.",
                    },
                    {
                      step: "02",
                      title: "Configure Details",
                      description:
                        "Set up environment, APIs, locators, and reference existing patterns from your codebase.",
                    },
                    {
                      step: "03",
                      title: "Generate & Use",
                      description:
                        "Copy the generated prompt into GitHub Copilot or Claude Code and let AI create your test scripts.",
                    },
                  ].map((item) => (
                    <div
                      key={item.step}
                      className="relative p-6 rounded-2xl bg-card border border-border shadow-soft hover:shadow-card transition-shadow"
                    >
                      <div className="text-5xl font-bold text-primary/10 absolute top-4 right-4">
                        {item.step}
                      </div>
                      <div className="relative">
                        <h3 className="text-xl font-semibold text-foreground mb-3">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
        
        <footer className="py-8 px-6 border-t border-border">
          <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
            <p>Salla SDET AI Mentor – Empowering teams to automate smarter</p>
          </div>
        </footer>
      </div>
  );
};

const Index = () => (
  <PromptProvider>
    <IndexContent />
  </PromptProvider>
);

export default Index;
