import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { TipCard } from "../TipCard";
import { Plus, Trash2, GripVertical } from "lucide-react";
import { TestCase } from "@/types/prompt";

export function TestCasesStep() {
  const { promptData, updatePromptData } = usePrompt();

  const addTestCase = () => {
    updatePromptData({
      testCases: [
        ...promptData.testCases,
        { id: "", testId: "", title: "", steps: "", payload: "" },
      ],
    });
  };

  const removeTestCase = (index: number) => {
    if (promptData.testCases.length > 1) {
      const newTestCases = promptData.testCases.filter((_, i) => i !== index);
      updatePromptData({ testCases: newTestCases });
    }
  };

  const updateTestCase = (index: number, field: keyof TestCase, value: string) => {
    const newTestCases = [...promptData.testCases];
    newTestCases[index] = { ...newTestCases[index], [field]: value };
    updatePromptData({ testCases: newTestCases });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Test Cases</h2>
        <p className="text-muted-foreground">
          Define each test case with its ID, title, and detailed steps.
        </p>
      </div>

      <TipCard>
        Be specific with your test steps. Include exact expected values, which elements to interact with, and what assertions to make. The more detail, the better the generated tests.
      </TipCard>

      <div className="space-y-4">
        {promptData.testCases.map((testCase, index) => (
          <div
            key={index}
            className="p-4 rounded-lg border border-border bg-card space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GripVertical className="w-4 h-4 text-muted-foreground" />
                <h3 className="font-medium text-foreground">Test Case {index + 1}</h3>
              </div>
              {promptData.testCases.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeTestCase(index)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Test ID (Xray/Jira) *</Label>
                <Input
                  placeholder="CHOD-8545"
                  value={testCase.id}
                  onChange={(e) => updateTestCase(index, "id", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Test Identifier *</Label>
                <Input
                  placeholder="AUTH1-001"
                  value={testCase.testId}
                  onChange={(e) => updateTestCase(index, "testId", e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Test Title *</Label>
              <Input
                placeholder="Conditional Offer (متصفح المتجر X)"
                value={testCase.title}
                onChange={(e) => updateTestCase(index, "title", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Payload (if applicable)</Label>
              <Textarea
                placeholder='{"options": [...], "name": "${FakerRandomName}", ...}'
                className="min-h-[100px] font-mono text-sm"
                value={testCase.payload}
                onChange={(e) => updateTestCase(index, "payload", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Test Steps *</Label>
              <Textarea
                placeholder={`1. Create conditional offer with payload
2. Activate conditional offer
3. Add product to cart
4. Go to cart page
5. Verify conditional offer is displayed
6. Navigate to checkout
7. Complete order with bank transfer
8. Verify thank you page is displayed`}
                className="min-h-[200px]"
                value={testCase.steps}
                onChange={(e) => updateTestCase(index, "steps", e.target.value)}
              />
            </div>
          </div>
        ))}

        <Button variant="outline" onClick={addTestCase} className="w-full gap-2">
          <Plus className="w-4 h-4" />
          Add Another Test Case
        </Button>
      </div>
    </div>
  );
}
