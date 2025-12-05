import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TipCard } from "../TipCard";

export function LocatorsStep() {
  const { promptData, updatePromptData } = usePrompt();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Locator Hints</h2>
        <p className="text-muted-foreground">
          Provide locators for elements to interact with. This is crucial for test accuracy.
        </p>
      </div>

      <TipCard title="Why Locators Matter">
        AI often struggles with finding correct locators. By providing explicit locators, you significantly improve test accuracy and reduce manual fixes. Ask an SDET for help with locator strategy.
      </TipCard>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="existingLocators">Existing Locators (in page objects)</Label>
          <Textarea
            id="existingLocators"
            placeholder={`// Cart page locators (in cartpage.ts)
this.productFinalPrice = this.page.locator('//span[contains(@class,"item-price")]');
this.cartOfferTitle = this.page.locator('//p[contains(@class,"offers-title")]');

// Checkout page locators (in checkoutpage.ts)
this.orderDetailsContent = page.locator('//div[@class="cart-drawer-cont"]');
this.orderSubtotalPrice = page.locator('...');
this.couponValue = page.locator('...');

// Functions available
await checkoutPage.openOrderDetailsDrawer();
await checkoutPage.closeOrderDetailsDrawer();`}
            className="min-h-[200px] font-mono text-sm"
            value={promptData.existingLocators}
            onChange={(e) => updatePromptData({ existingLocators: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="newLocators">New Locators to Create</Label>
          <Textarea
            id="newLocators"
            placeholder={`// Cart page - product discount locator
//p[contains(@class,'offers-title') and contains(text(),'حصلت على عرض (offerName)')]/following-sibling::p[contains(@class,'offers-discount')]

// Checkout drawer - conditional offer value
//h4[contains(text(),'\${conditionalOfferName}')]/following-sibling::span/b

// Every cart item xpath
//section`}
            className="min-h-[200px] font-mono text-sm"
            value={promptData.newLocators}
            onChange={(e) => updatePromptData({ newLocators: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            New locators will be created as const in the constructor of the corresponding page.ts file.
          </p>
        </div>
      </div>
    </div>
  );
}
