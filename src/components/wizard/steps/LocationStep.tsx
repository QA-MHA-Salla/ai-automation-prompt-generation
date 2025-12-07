import { usePrompt } from "@/contexts/PromptContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TipCard } from "../TipCard";

export function LocationStep() {
  const { promptData, updatePromptData } = usePrompt();

  const handleReferenceFilesChange = (value: string) => {
    const files = value.split("\n").filter((f) => f.trim());
    updatePromptData({ referenceFiles: files });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Test Location</h2>
        <p className="text-muted-foreground">
          Specify where the new test file should be created and which existing files to reference.
        </p>
      </div>

      <TipCard>
        Reference existing spec files that have similar patterns to what you need. The AI will use these as examples for coding style and structure.
      </TipCard>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="specFilePath">Spec File Path *</Label>
          <Input
            id="specFilePath"
            placeholder="tests\store-tests\authenticated-test-cases\auto1-auth01\"
            value={promptData.specFilePath}
            onChange={(e) => updatePromptData({ specFilePath: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            The folder path where the new spec file will be created.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="specFileName">Spec File Name *</Label>
          <Input
            id="specFileName"
            placeholder="003-auth1-conditional-offers-e2e.spec.ts"
            value={promptData.specFileName}
            onChange={(e) => updatePromptData({ specFileName: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            Follow the naming convention: [number]-[auth]-[feature]-e2e.spec.ts
          </p>
        </div>

        <div className="space-y-2 p-4 rounded-lg bg-muted/30 border border-border">
          <Label className="text-sm font-medium">Full Test Path Preview</Label>
          <p className="font-mono text-sm text-foreground">
            {promptData.specFilePath}{promptData.specFilePath && !promptData.specFilePath.endsWith('\\') ? '\\' : ''}{promptData.specFileName || '[filename]'}
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="referenceFiles">Reference Spec Files</Label>
          <Textarea
            id="referenceFiles"
            placeholder={`tests\\store-tests\\authenticated-test-cases\\auto1-auth01\\001-auth1-create-order-e2e.spec.ts
tests\\store-tests\\authenticated-test-cases\\auto1-auth01\\002-auth1-order-details-inCheckout.spec.ts`}
            className="min-h-[120px] font-mono text-sm"
            value={promptData.referenceFiles.join("\n")}
            onChange={(e) => handleReferenceFilesChange(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            One file path per line. These files will be used as reference for patterns and structure.
          </p>
        </div>
      </div>
    </div>
  );
}
