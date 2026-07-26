import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { PromptData, defaultPromptData } from "@/types/prompt";

interface PromptContextType {
  promptData: PromptData;
  updatePromptData: (updates: Partial<PromptData>) => void;
  resetPromptData: () => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  totalSteps: number;
  hasRestoredDraft: boolean;
}

const PromptContext = createContext<PromptContextType | undefined>(undefined);

const STORAGE_KEY = "salla-sdet-ai-mentor:draft";

function loadDraft(): { promptData: PromptData; currentStep: number } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      promptData: { ...defaultPromptData, ...parsed.promptData },
      currentStep: typeof parsed.currentStep === "number" ? parsed.currentStep : 0,
    };
  } catch {
    return null;
  }
}

export function PromptProvider({ children }: { children: ReactNode }) {
  const initialDraft = loadDraft();
  const [promptData, setPromptData] = useState<PromptData>(initialDraft?.promptData ?? defaultPromptData);
  const [currentStep, setCurrentStep] = useState(initialDraft?.currentStep ?? 0);
  const hasRestoredDraft = !!initialDraft && initialDraft.promptData.featureName.trim() !== "";
  const totalSteps = 10;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ promptData, currentStep }));
    } catch {
      // Storage unavailable (e.g. private browsing) — autosave is best-effort only.
    }
  }, [promptData, currentStep]);

  const updatePromptData = (updates: Partial<PromptData>) => {
    setPromptData((prev) => ({ ...prev, ...updates }));
  };

  const resetPromptData = () => {
    setPromptData(defaultPromptData);
    setCurrentStep(0);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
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
        hasRestoredDraft,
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
