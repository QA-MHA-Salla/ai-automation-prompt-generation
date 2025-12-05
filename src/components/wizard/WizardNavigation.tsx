import { usePrompt } from "@/contexts/PromptContext";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

export function WizardNavigation() {
  const { currentStep, setCurrentStep, totalSteps } = usePrompt();

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="flex justify-between items-center pt-6 border-t border-border">
      <Button
        variant="outline"
        onClick={handlePrevious}
        disabled={currentStep === 0}
        className="gap-2"
      >
        <ChevronLeft className="w-4 h-4" />
        Previous
      </Button>
      
      <div className="text-sm text-muted-foreground">
        Step {currentStep + 1} of {totalSteps}
      </div>
      
      {currentStep < totalSteps - 1 ? (
        <Button variant="gradient" onClick={handleNext} className="gap-2">
          Next
          <ChevronRight className="w-4 h-4" />
        </Button>
      ) : (
        <Button variant="hero" className="gap-2">
          <Sparkles className="w-4 h-4" />
          Generate Prompt
        </Button>
      )}
    </div>
  );
}
