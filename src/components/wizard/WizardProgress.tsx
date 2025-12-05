import { usePrompt } from "@/contexts/PromptContext";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const steps = [
  { id: 0, name: "Context", shortName: "Context" },
  { id: 1, name: "Environment", shortName: "Env" },
  { id: 2, name: "Products", shortName: "Products" },
  { id: 3, name: "APIs", shortName: "APIs" },
  { id: 4, name: "Test Cases", shortName: "Tests" },
  { id: 5, name: "Location", shortName: "Location" },
  { id: 6, name: "Assertions", shortName: "Assert" },
  { id: 7, name: "Resources", shortName: "Resources" },
  { id: 8, name: "Locators", shortName: "Locators" },
  { id: 9, name: "Review", shortName: "Review" },
];

export function WizardProgress() {
  const { currentStep, setCurrentStep } = usePrompt();

  return (
    <div className="w-full py-4">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <button
              onClick={() => setCurrentStep(step.id)}
              className={cn(
                "flex flex-col items-center gap-1 transition-all duration-200",
                currentStep >= step.id ? "cursor-pointer" : "cursor-not-allowed opacity-50"
              )}
              disabled={currentStep < step.id}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all duration-300",
                  currentStep === step.id
                    ? "gradient-primary text-primary-foreground shadow-glow scale-110"
                    : currentStep > step.id
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {currentStep > step.id ? (
                  <Check className="w-4 h-4" />
                ) : (
                  step.id + 1
                )}
              </div>
              <span
                className={cn(
                  "text-xs font-medium hidden md:block transition-colors",
                  currentStep === step.id
                    ? "text-primary"
                    : currentStep > step.id
                    ? "text-accent"
                    : "text-muted-foreground"
                )}
              >
                {step.shortName}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "flex-1 h-0.5 mx-2 transition-colors duration-300",
                  currentStep > step.id ? "bg-accent" : "bg-border"
                )}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
