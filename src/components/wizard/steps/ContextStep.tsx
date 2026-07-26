import { usePrompt } from "@/contexts/PromptContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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

      <div className="space-y-4 pt-2 border-t border-border">
        <div className="space-y-1 pt-4">
          <h3 className="text-lg font-medium text-foreground">Routing & Scope</h3>
          <p className="text-sm text-muted-foreground">
            Optional metadata that helps the target repo's pipeline (Jira scope, module tag, priority) route and tag this work. Leave anything blank if it doesn't apply.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="ticketKey">Ticket / Jira Key (Optional)</Label>
            <Input
              id="ticketKey"
              placeholder="e.g., QA-2140"
              value={promptData.ticketKey}
              onChange={(e) => updatePromptData({ ticketKey: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="moduleArea">Module / Area (Optional)</Label>
            <Input
              id="moduleArea"
              placeholder="e.g., Checkout, Payments, Marketing, Shipping"
              value={promptData.moduleArea}
              onChange={(e) => updatePromptData({ moduleArea: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">
              Closest matching area — no need for an exact tag name.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="targetSurface">Target Surface</Label>
            <Select
              value={promptData.targetSurface || undefined}
              onValueChange={(value) => updatePromptData({ targetSurface: value as "storefront" | "dashboard" })}
            >
              <SelectTrigger id="targetSurface">
                <SelectValue placeholder="Not specified" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="storefront">Storefront</SelectItem>
                <SelectItem value="dashboard">Dashboard</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select
              value={promptData.priority}
              onValueChange={(value) => updatePromptData({ priority: value as "smoke" | "regression" })}
            >
              <SelectTrigger id="priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="smoke">Smoke-gate test</SelectItem>
                <SelectItem value="regression">Full regression</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-3 p-4 rounded-lg bg-muted/30 border border-border">
          <div className="flex items-center justify-between">
            <Label htmlFor="isMultiMarket" className="cursor-pointer">
              Covers non-KSA market(s)?
            </Label>
            <Switch
              id="isMultiMarket"
              checked={promptData.isMultiMarket}
              onCheckedChange={(checked) => updatePromptData({ isMultiMarket: checked })}
            />
          </div>
          {promptData.isMultiMarket && (
            <Input
              placeholder="e.g., UAE, Bahrain"
              value={promptData.multiMarketNotes}
              onChange={(e) => updatePromptData({ multiMarketNotes: e.target.value })}
            />
          )}
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border">
          <div>
            <Label htmlFor="fullSuiteVerification" className="cursor-pointer">
              Run full-suite verification
            </Label>
            <p className="text-xs text-muted-foreground">
              Off by default (only the changed spec(s) are verified).
            </p>
          </div>
          <Switch
            id="fullSuiteVerification"
            checked={promptData.fullSuiteVerification}
            onCheckedChange={(checked) => updatePromptData({ fullSuiteVerification: checked })}
          />
        </div>
      </div>
    </div>
  );
}
