import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { TipCard } from "../TipCard";
import { Plus } from "lucide-react";
import { useState } from "react";

const DEFAULT_PAGE_OBJECTS = [
  "homepage.ts",
  "checkoutpage.ts",
  "cartpage.ts",
  "productDetailPage.ts",
  "thankyouPage.ts",
  "orderDetailsPage.ts",
];

export function ResourcesStep() {
  const { promptData, updatePromptData } = usePrompt();
  const [newPageObject, setNewPageObject] = useState("");
  const [customPageObjects, setCustomPageObjects] = useState<string[]>([]);

  const allPageObjects = [...DEFAULT_PAGE_OBJECTS, ...customPageObjects];

  const handlePageObjectToggle = (pageObject: string, checked: boolean) => {
    const updated = checked
      ? [...promptData.selectedPageObjects, pageObject]
      : promptData.selectedPageObjects.filter(po => po !== pageObject);
    updatePromptData({ selectedPageObjects: updated });
  };

  const handleAddCustomPageObject = () => {
    if (newPageObject.trim() && !allPageObjects.includes(newPageObject.trim())) {
      const formatted = newPageObject.trim().endsWith('.ts') 
        ? newPageObject.trim() 
        : `${newPageObject.trim()}.ts`;
      setCustomPageObjects([...customPageObjects, formatted]);
      setNewPageObject("");
    }
  };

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
        <div className="space-y-4">
          <Label>Select Existing Page Objects to Use *</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-4 rounded-lg border border-border bg-card/50">
            {allPageObjects.map((pageObject) => (
              <div key={pageObject} className="flex items-center space-x-2">
                <Checkbox
                  id={pageObject}
                  checked={promptData.selectedPageObjects.includes(pageObject)}
                  onCheckedChange={(checked) => handlePageObjectToggle(pageObject, checked as boolean)}
                />
                <label
                  htmlFor={pageObject}
                  className="text-sm font-mono cursor-pointer"
                >
                  {pageObject}
                </label>
              </div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <Input
              placeholder="Add new page object (e.g., loginPage.ts)"
              value={newPageObject}
              onChange={(e) => setNewPageObject(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCustomPageObject()}
              className="font-mono text-sm"
            />
            <Button 
              type="button" 
              variant="outline" 
              onClick={handleAddCustomPageObject}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              Add
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            Select page objects from the list or add custom ones. These will be referenced in the generated prompt.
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
