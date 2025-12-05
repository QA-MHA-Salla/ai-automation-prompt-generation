import { usePrompt } from "@/contexts/PromptContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TipCard } from "../TipCard";

export function ContextStep() {
  const { promptData, updatePromptData } = usePrompt();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Feature Context</h2>
        <p className="text-muted-foreground">
          Describe the feature you want to automate. Be as detailed as possible about the business logic.
        </p>
      </div>

      <TipCard>
        The more context you provide, the better the AI will understand what to automate. Include business rules, edge cases, and how this feature relates to existing functionality.
      </TipCard>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="featureName">Feature Name *</Label>
          <Input
            id="featureName"
            placeholder="e.g., Conditional Offer, Dynamic Pricing"
            value={promptData.featureName}
            onChange={(e) => updatePromptData({ featureName: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="featureDescription">Feature Description *</Label>
          <Textarea
            id="featureDescription"
            placeholder="Describe what this feature does, how it works, and what conditions apply..."
            className="min-h-[120px]"
            value={promptData.featureDescription}
            onChange={(e) => updatePromptData({ featureDescription: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessContext">Business Context & Rules</Label>
          <Textarea
            id="businessContext"
            placeholder="Explain the business rules, calculations, conditions, and any special cases..."
            className="min-h-[150px]"
            value={promptData.businessContext}
            onChange={(e) => updatePromptData({ businessContext: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="relatedFeatures">Related Features & Dependencies</Label>
          <Textarea
            id="relatedFeatures"
            placeholder="Mention any related features that interact with this one (e.g., coupons, special offers) and how they should work together..."
            className="min-h-[100px]"
            value={promptData.relatedFeatures}
            onChange={(e) => updatePromptData({ relatedFeatures: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
