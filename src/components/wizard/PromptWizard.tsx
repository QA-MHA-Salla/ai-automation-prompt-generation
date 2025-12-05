import { usePrompt } from "@/contexts/PromptContext";
import { WizardProgress } from "./WizardProgress";
import { WizardNavigation } from "./WizardNavigation";
import { ContextStep } from "./steps/ContextStep";
import { EnvironmentStep } from "./steps/EnvironmentStep";
import { ProductsStep } from "./steps/ProductsStep";
import { ApisStep } from "./steps/ApisStep";
import { TestCasesStep } from "./steps/TestCasesStep";
import { LocationStep } from "./steps/LocationStep";
import { AssertionsStep } from "./steps/AssertionsStep";
import { ResourcesStep } from "./steps/ResourcesStep";
import { LocatorsStep } from "./steps/LocatorsStep";
import { ReviewStep } from "./steps/ReviewStep";

const steps = [
  ContextStep,
  EnvironmentStep,
  ProductsStep,
  ApisStep,
  TestCasesStep,
  LocationStep,
  AssertionsStep,
  ResourcesStep,
  LocatorsStep,
  ReviewStep,
];

export function PromptWizard() {
  const { currentStep } = usePrompt();
  const CurrentStepComponent = steps[currentStep];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-card rounded-2xl shadow-card border border-border overflow-hidden">
        <div className="px-6 py-4 border-b border-border bg-muted/30">
          <WizardProgress />
        </div>
        
        <div className="p-6 md:p-8 min-h-[500px]">
          <CurrentStepComponent />
        </div>
        
        <div className="px-6 pb-6 md:px-8 md:pb-8">
          <WizardNavigation />
        </div>
      </div>
    </div>
  );
}
