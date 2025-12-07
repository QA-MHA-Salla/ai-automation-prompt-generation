import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { TipCard } from "../TipCard";
import { Plus, Trash2 } from "lucide-react";
import { PageAssertion } from "@/types/prompt";

export function AssertionsStep() {
  const { promptData, updatePromptData } = usePrompt();

  const addPageAssertion = () => {
    updatePromptData({
      pageAssertions: [
        ...promptData.pageAssertions,
        { pageName: "", instructions: "" },
      ],
    });
  };

  const removePageAssertion = (index: number) => {
    const newAssertions = promptData.pageAssertions.filter((_, i) => i !== index);
    updatePromptData({ pageAssertions: newAssertions });
  };

  const updatePageAssertion = (index: number, field: keyof PageAssertion, value: string) => {
    const newAssertions = [...promptData.pageAssertions];
    newAssertions[index] = { ...newAssertions[index], [field]: value };
    updatePromptData({ pageAssertions: newAssertions });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Assertion Instructions</h2>
        <p className="text-muted-foreground">
          Define exactly what should be verified on each page. Be specific about expected values and calculation rules.
        </p>
      </div>

      <TipCard>
        Explicit assertion instructions are crucial. Specify the exact text to verify, calculation formulas, and the order of elements. The more precise, the better the test quality.
      </TipCard>

      <div className="space-y-4">
        {promptData.pageAssertions.map((assertion, index) => (
          <div
            key={index}
            className="p-4 rounded-lg border border-border bg-card space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-foreground">Page Assertion {index + 1}</h3>
              {promptData.pageAssertions.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removePageAssertion(index)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="space-y-2">
              <Label>Page Name *</Label>
              <Input
                placeholder="e.g., Cart Page, Checkout Page, Product Details Page"
                value={assertion.pageName}
                onChange={(e) => updatePageAssertion(index, "pageName", e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Assertion Instructions</Label>
              <Textarea
                placeholder={`Describe what should be verified on this page:
- Offer title text: "حصلت على عرض (offerName)"
- Discount text: "خصم X.XX" with correct calculations
- Final price = (quantity × price) - discount
- Order of elements to verify
- Any specific locators or conditions`}
                className="min-h-[180px]"
                value={assertion.instructions}
                onChange={(e) => updatePageAssertion(index, "instructions", e.target.value)}
              />
            </div>
          </div>
        ))}

        <Button variant="outline" onClick={addPageAssertion} className="w-full gap-2">
          <Plus className="w-4 h-4" />
          Add Another Page
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="customAssertions">Global Assertion Notes</Label>
        <Textarea
          id="customAssertions"
          placeholder="Any additional assertion rules that apply across all pages..."
          className="min-h-[100px]"
          value={promptData.customAssertions}
          onChange={(e) => updatePromptData({ customAssertions: e.target.value })}
        />
      </div>
    </div>
  );
}
