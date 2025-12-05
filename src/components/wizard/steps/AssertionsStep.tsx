import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TipCard } from "../TipCard";

export function AssertionsStep() {
  const { promptData, updatePromptData } = usePrompt();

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

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="cartPageAssertions">Cart Page Assertions</Label>
          <Textarea
            id="cartPageAssertions"
            placeholder={`For each product verify:
- Offer title text: "حصلت على عرض (offerName)"
- Discount text: "خصم X.XX" where X.XX is calculated as:
  - Fixed: discount_amount
  - Percentage: (product_price × quantity) × discount_percentage
- Final product price = (quantity × price) - discount
- Total cart discount = sum of all product discounts`}
            className="min-h-[180px]"
            value={promptData.cartPageAssertions}
            onChange={(e) => updatePromptData({ cartPageAssertions: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="checkoutPageAssertions">Checkout Page Assertions</Label>
          <Textarea
            id="checkoutPageAssertions"
            placeholder={`Assertions in order details drawer:
1. Open drawer before assertions
2. Order of offers displayed:
   - Coupon first
   - Then conditional offer
   - Then special offer
3. Before offers: order summary with total price without offers
4. After offers: shipping fees if applicable
5. Last line: total = subtotal - coupon - conditional - special + shipping
6. Close drawer before proceeding`}
            className="min-h-[180px]"
            value={promptData.checkoutPageAssertions}
            onChange={(e) => updatePromptData({ checkoutPageAssertions: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="customAssertions">Additional Assertions</Label>
          <Textarea
            id="customAssertions"
            placeholder="Any other specific assertions needed for your tests..."
            className="min-h-[100px]"
            value={promptData.customAssertions}
            onChange={(e) => updatePromptData({ customAssertions: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
