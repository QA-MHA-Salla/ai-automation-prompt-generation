import { usePrompt } from "@/contexts/PromptContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { TipCard } from "../TipCard";
import { storeDefaults } from "@/types/prompt";

const storeTypes = [
  { value: "classic", label: "Classic Store", description: "Standard store with pro subscription" },
  { value: "payment", label: "Payment Store", description: "Store with payment methods (Visa, Tamara, Tabby)" },
  { value: "special", label: "Special Plan Store", description: "Store with special subscription plan" },
  { value: "custom", label: "Custom Store", description: "Use your own manual testing store" },
];

export function EnvironmentStep() {
  const { promptData, updatePromptData } = usePrompt();

  const handleStoreTypeChange = (value: string) => {
    updatePromptData({ 
      storeType: value,
      storeName: storeDefaults[value] || ""
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Environment & Store</h2>
        <p className="text-muted-foreground">
          Configure the testing environment and select the appropriate store.
        </p>
      </div>

      <TipCard title="Recommendation">
        We recommend using the <strong>Beta environment</strong> and <strong>automation team stores</strong> for better maintainability and less flakiness. Avoid mixing manual and automated test environments.
      </TipCard>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="baseUrl">Base URL *</Label>
          <Input
            id="baseUrl"
            placeholder="https://web.beta.salla.group"
            value={promptData.baseUrl}
            onChange={(e) => updatePromptData({ baseUrl: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            Test data should be available on this environment for the test.
          </p>
        </div>

        <div className="space-y-3">
          <Label>Store Type</Label>
          <RadioGroup
            value={promptData.storeType}
            onValueChange={handleStoreTypeChange}
            className="grid grid-cols-1 md:grid-cols-2 gap-3"
          >
            {storeTypes.map((type) => (
              <div key={type.value} className="relative">
                <RadioGroupItem
                  value={type.value}
                  id={type.value}
                  className="peer sr-only"
                />
                <Label
                  htmlFor={type.value}
                  className="flex flex-col p-4 rounded-lg border-2 border-muted bg-card cursor-pointer transition-all hover:border-primary/50 peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5"
                >
                  <span className="font-medium">{type.label}</span>
                  <span className="text-xs text-muted-foreground">{type.description}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label htmlFor="storeName">Store Name *</Label>
          <Input
            id="storeName"
            placeholder="automationworld"
            value={promptData.storeName}
            onChange={(e) => updatePromptData({ storeName: e.target.value })}
          />
        </div>

        {promptData.storeType === "custom" && (
          <div className="space-y-2 p-4 rounded-lg bg-destructive/10 border border-destructive/20">
            <Label htmlFor="customStoreNotes" className="text-destructive">
              Important: Custom Store Notes
            </Label>
            <Textarea
              id="customStoreNotes"
              placeholder="Ensure that: 
1. Test data is available on this store
2. Automated tests won't impact manual testing
3. Manual tests won't affect automated test results"
              className="min-h-[100px]"
              value={promptData.customStoreNotes}
              onChange={(e) => updatePromptData({ customStoreNotes: e.target.value })}
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="fixturesCode">Fixtures & Test Arguments</Label>
          <Textarea
            id="fixturesCode"
            className="min-h-[120px] font-mono text-sm"
            value={promptData.fixturesCode}
            onChange={(e) => updatePromptData({ fixturesCode: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            Modify only if you need different fixtures than the default.
          </p>
        </div>
      </div>
    </div>
  );
}
