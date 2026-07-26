import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { TipCard } from "../TipCard";
import { generatePrompt } from "@/utils/promptGenerator";
import { Copy, Check, Download, RotateCcw, Sparkles, Terminal } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import skillMarkdown from "@/skills/salla-playwright-test-automation/SKILL.md?raw";

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ReviewStep() {
  const { promptData, updatePromptData, resetPromptData } = usePrompt();
  const [copied, setCopied] = useState(false);
  const [skillCopied, setSkillCopied] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState<"bash" | "powershell" | null>(null);

  const generatedPrompt = generatePrompt(promptData);
  const promptFileName = `automation-prompt-${promptData.featureName.replace(/\s+/g, "-").toLowerCase() || "test"}.md`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopied(true);
      toast({
        title: "Copied to clipboard!",
        description: "The prompt is ready to paste into GitHub Copilot or Claude Code.",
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
    downloadFile(generatedPrompt, promptFileName, "text/markdown");
    toast({
      title: "Downloaded!",
      description: "The prompt has been saved as a markdown file.",
    });
  };

  const copySkillToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(skillMarkdown);
      setSkillCopied(true);
      toast({
        title: "Skill copied!",
        description: "Paste it into .claude/skills/salla-playwright-test-automation/SKILL.md in your automation repo.",
      });
      setTimeout(() => setSkillCopied(false), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again or use the download button instead.",
        variant: "destructive",
      });
    }
  };

  const downloadSkill = () => {
    downloadFile(skillMarkdown, "SKILL.md", "text/markdown");
    toast({
      title: "Downloaded!",
      description: "Place this file at .claude/skills/salla-playwright-test-automation/SKILL.md in your repo (one-time setup).",
    });
  };

  const bashCommand = `claude "$(cat ${promptFileName})"`;
  const powershellCommand = `claude (Get-Content ".\\${promptFileName}" -Raw)`;

  const copyCommand = async (command: string, kind: "bash" | "powershell") => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedCommand(kind);
      toast({ title: "Command copied!", description: "Paste it into your terminal, opened at the repo root." });
      setTimeout(() => setCopiedCommand(null), 2000);
    } catch (err) {
      toast({
        title: "Failed to copy",
        description: "Please try again or manually select and copy the command.",
        variant: "destructive",
      });
    }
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
          <li>Open GitHub Copilot Chat or Claude Code</li>
          <li>Paste the prompt and wait for the AI to generate tests</li>
          <li>Review, run locally, and create a PR for SDET review</li>
        </ol>
      </TipCard>

      <div className="p-4 rounded-lg border border-border bg-card space-y-4">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="flex items-start gap-2">
            <Sparkles className="w-5 h-5 text-accent mt-0.5 shrink-0" />
            <div>
              <h3 className="font-medium text-foreground">Claude Skill (one-time repo setup)</h3>
              <p className="text-sm text-muted-foreground">
                This bundles the "acting as", "don't do", and reuse rules into a Claude Code Skill so they don't need
                to be repeated in every prompt. Save it once at{" "}
                <code className="text-xs bg-muted px-1 py-0.5 rounded">.claude/skills/salla-playwright-test-automation/SKILL.md</code>{" "}
                in your automation repo and commit it for the whole team.
              </p>
            </div>
          </div>
        </div>
        <div className="flex gap-3 flex-wrap">
          <Button variant="outline" size="sm" onClick={downloadSkill} className="gap-2">
            <Download className="w-4 h-4" />
            Download SKILL.md
          </Button>
          <Button variant="outline" size="sm" onClick={copySkillToClipboard} className="gap-2">
            {skillCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            Copy Skill Contents
          </Button>
        </div>
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border">
          <div className="flex items-center gap-2">
            <Label htmlFor="useClaudeSkill" className="cursor-pointer text-sm">
              I've already installed this skill in my repo
            </Label>
          </div>
          <Switch
            id="useClaudeSkill"
            checked={promptData.useClaudeSkill}
            onCheckedChange={(checked) => updatePromptData({ useClaudeSkill: checked })}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          {promptData.useClaudeSkill
            ? "The generated prompt below is now shorter — it skips the role/rules sections and relies on the installed Skill."
            : "Leave this off if you're using GitHub Copilot, or haven't installed the skill yet — the prompt below will stay fully self-contained."}
        </p>
      </div>

      <div className="p-4 rounded-lg border border-border bg-card space-y-4">
        <div className="flex items-start gap-2">
          <Terminal className="w-5 h-5 text-accent mt-0.5 shrink-0" />
          <div>
            <h3 className="font-medium text-foreground">Send to Claude Code</h3>
            <p className="text-sm text-muted-foreground">
              A browser page can't launch a local app directly for security reasons, but this gets you to Claude Code in two steps:
              download the prompt above, then run the matching command below in a terminal opened at your automation repo's root —
              Claude Code will start with the prompt already loaded.
            </p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">macOS / Linux (bash, zsh)</Label>
            <div className="flex gap-2">
              <code className="flex-1 text-xs bg-muted px-3 py-2 rounded-lg font-mono overflow-x-auto whitespace-nowrap">
                {bashCommand}
              </code>
              <Button variant="secondary" size="sm" onClick={() => copyCommand(bashCommand, "bash")} className="gap-1 shrink-0">
                {copiedCommand === "bash" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </Button>
            </div>
          </div>
          <div className="space-y-1">
            <Label className="text-xs text-muted-foreground">Windows (PowerShell)</Label>
            <div className="flex gap-2">
              <code className="flex-1 text-xs bg-muted px-3 py-2 rounded-lg font-mono overflow-x-auto whitespace-nowrap">
                {powershellCommand}
              </code>
              <Button variant="secondary" size="sm" onClick={() => copyCommand(powershellCommand, "powershell")} className="gap-1 shrink-0">
                {copiedCommand === "powershell" ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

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
