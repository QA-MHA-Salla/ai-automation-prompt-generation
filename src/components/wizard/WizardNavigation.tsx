import { usePrompt } from "@/contexts/PromptContext";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PromptData } from "@/types/prompt";
import { toast } from "@/hooks/use-toast";

// Only gate steps whose fields are structural (used verbatim in file paths, fixtures,
// or as the prompt's anchor) — everything else stays optional so the wizard never blocks.
const stepValidators: Record<number, (data: PromptData) => string | null> = {
  0: (data) => (data.featureName.trim() ? null : "Add a feature name before continuing."),
  1: (data) =>
    data.baseUrl.trim() && data.storeName.trim() && data.userName.trim()
      ? null
      : "Base URL, store, and user are required to continue.",
  4: (data) =>
    data.testCases.some((tc) => tc.title.trim() && tc.steps.trim())
      ? null
      : "Add at least one test case with a title and steps.",
  5: (data) =>
    data.specFilePath.trim() && data.specFileName.trim()
      ? null
      : "Add the spec file path and file name before continuing.",
};

export function WizardNavigation() {
  const { promptData, currentStep, setCurrentStep, totalSteps } = usePrompt();

  const handleNext = () => {
    const validate = stepValidators[currentStep];
    const error = validate?.(promptData);
    if (error) {
      toast({
        title: "A few required fields are missing",
        description: error,
        variant: "destructive",
      });
      return;
    }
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
      
      {currentStep < totalSteps - 1 && (
        <Button variant="gradient" onClick={handleNext} className="gap-2">
          Next
          <ChevronRight className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}
