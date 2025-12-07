import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TipCard } from "../TipCard";

export function ResourcesStep() {
  const { promptData, updatePromptData } = usePrompt();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Resources & Functions</h2>
        <p className="text-muted-foreground">
          List existing functions, page objects, and resources to use. Ask an SDET for help if needed.
        </p>
      </div>

      <TipCard title="Important">
        Before creating new functions, always check if they already exist in the repo. This prevents code duplication and maintains consistency.
      </TipCard>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="pageObjects">Existing Page Objects to Use</Label>
          <Textarea
            id="pageObjects"
            className="min-h-[100px] font-mono text-sm"
            value={promptData.pageObjects}
            onChange={(e) => updatePromptData({ pageObjects: e.target.value })}
          />
          <p className="text-xs text-muted-foreground italic">
            Example: homepage.ts, checkoutpage.ts, cartpage.ts, productDetailPage.ts
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="existingFunctions">Existing Functions to Use</Label>
          <Textarea
            id="existingFunctions"
            placeholder={`// Add to cart
response = await CartEndPoints.addProductToCart(page, productId);
expect(response.status).toBe(200);

// Navigate to cart
await homePage.gotoCart();

// Navigate to checkout
await cartPage.navigateToCheckOutPage();

// Increase quantity
await cartPage.increaseItemQuantity(1);

// Apply coupon
await checkoutPage.addCoupon(coupons.couponName, expectedAmount);

// Complete payment
await checkoutPage.submitBankTransferNewPage(fileName, bankAccountOwner);

// Verify checkout
await verifyCheckoutLastSteps(page, thankyouPage);`}
            className="min-h-[250px] font-mono text-sm"
            value={promptData.existingFunctions}
            onChange={(e) => updatePromptData({ existingFunctions: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="newFunctions">New Functions to Create</Label>
          <Textarea
            id="newFunctions"
            placeholder={`Describe new functions that need to be created for these tests:

// Function to verify conditional offer on cart page
verifyConditionalOfferOnCart(offerName: string, expectedDiscount: number)

// Function to verify offer not displayed
verifyOfferNotDisplayed(offerName: string)`}
            className="min-h-[120px] font-mono text-sm"
            value={promptData.newFunctions}
            onChange={(e) => updatePromptData({ newFunctions: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="newPageObjects">New Page Objects to Create</Label>
          <Textarea
            id="newPageObjects"
            placeholder={`Describe any new page objects that need to be created:

// conditionalOffersPage.ts - if a dedicated page for managing offers is needed`}
            className="min-h-[80px] font-mono text-sm"
            value={promptData.newPageObjects}
            onChange={(e) => updatePromptData({ newPageObjects: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="customResources">Additional Resources & Notes</Label>
          <Textarea
            id="customResources"
            placeholder="Any other resources, helper functions, or important notes about the codebase..."
            className="min-h-[100px]"
            value={promptData.customResources}
            onChange={(e) => updatePromptData({ customResources: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
