import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { TipCard } from "../TipCard";
import { generatePrompt } from "@/utils/promptGenerator";
import { Copy, Check, Download, RotateCcw } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export function ReviewStep() {
  const { promptData, updatePromptData, resetPromptData } = usePrompt();
  const [copied, setCopied] = useState(false);
  
  const generatedPrompt = generatePrompt(promptData);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      toast({
        title: "Copied to clipboard!",
        description: "The prompt is ready to paste into GitHub Copilot.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again or manually select and copy the text.",
        variant: "destructive",
      });
    }
  };

  const downloadPrompt = () => {
    const blob = new Blob([generatedPrompt], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `automation-prompt-${promptData.featureName.replace(/\s+/g, "-").toLowerCase() || "test"}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({
      title: "Downloaded!",
      description: "The prompt has been saved as a markdown file.",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Review & Generate</h2>
        <p className="text-muted-foreground">
          Review your generated prompt and add any extra notes before copying.
        </p>
      </div>

      <TipCard title="Next Steps">
        <ol className="list-decimal list-inside space-y-1">
          <li>Copy the generated prompt below</li>
          <li>Open VS Code with your automation repo</li>
          <li>Open GitHub Copilot Chat</li>
          <li>Paste the prompt and wait for Copilot to generate tests</li>
          <li>Review, run locally, and create a PR for SDET review</li>
        </ol>
      </TipCard>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="extraNotes">Extra Notes (Optional)</Label>
          <Textarea
            id="extraNotes"
            placeholder="Any additional information or special instructions..."
            className="min-h-[80px]"
            value={promptData.extraNotes}
            onChange={(e) => updatePromptData({ extraNotes: e.target.value })}
          />
        </div>

        <div className="flex gap-3 flex-wrap">
          <Button
            variant="gradient"
            onClick={copyToClipboard}
            className="flex-1 gap-2 min-w-[140px]"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Prompt
              </>
            )}
          </Button>
          <Button variant="outline" onClick={downloadPrompt} className="gap-2">
            <Download className="w-4 h-4" />
            Download
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              if (confirm("Are you sure you want to start over?")) {
                resetPromptData();
              }
            }}
            className="gap-2 text-muted-foreground"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>

        <div className="space-y-2">
          <Label>Generated Prompt Preview</Label>
          <div className="relative">
            <Textarea
              readOnly
              value={generatedPrompt}
              className="min-h-[400px] font-mono text-xs bg-muted/50"
            />
            <div className="absolute top-2 right-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={copyToClipboard}
                className="gap-1"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                Copy
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
