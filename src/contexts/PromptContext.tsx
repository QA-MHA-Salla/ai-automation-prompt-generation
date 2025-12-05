import React, { createContext, useContext, useState, ReactNode } from "react";
import { PromptData, defaultPromptData } from "@/types/prompt";

interface PromptContextType {
  promptData: PromptData;
  updatePromptData: (updates: Partial<PromptData>) => void;
  resetPromptData: () => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  totalSteps: number;
}

const PromptContext = createContext<PromptContextType | undefined>(undefined);

export function PromptProvider({ children }: { children: ReactNode }) {
  const [promptData, setPromptData] = useState<PromptData>(defaultPromptData);
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 10;

  const updatePromptData = (updates: Partial<PromptData>) => {
    setPromptData((prev) => ({ ...prev, ...updates }));
  };

  const resetPromptData = () => {
    setPromptData(defaultPromptData);
    setCurrentStep(0);
  };

  return (
    <PromptContext.Provider
      value={{
        promptData,
        updatePromptData,
        resetPromptData,
        currentStep,
        setCurrentStep,
        totalSteps,
      }}
    >
      {children}
    </PromptContext.Provider>
  );
}

export function usePrompt() {
  const context = useContext(PromptContext);
  if (context === undefined) {
    throw new Error("usePrompt must be used within a PromptProvider");
  }
  return context;
}
