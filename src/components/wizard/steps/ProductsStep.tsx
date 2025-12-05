import { usePrompt } from "@/contexts/PromptContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { TipCard } from "../TipCard";
import { Plus, Trash2 } from "lucide-react";
import { Product } from "@/types/prompt";

export function ProductsStep() {
  const { promptData, updatePromptData } = usePrompt();

  const addProduct = () => {
    updatePromptData({
      products: [...promptData.products, { name: "", url: "", productId: "" }],
    });
  };

  const removeProduct = (index: number) => {
    if (promptData.products.length > 1) {
      const newProducts = promptData.products.filter((_, i) => i !== index);
      updatePromptData({ products: newProducts });
    }
  };

  const updateProduct = (index: number, field: keyof Product, value: string) => {
    const newProducts = [...promptData.products];
    newProducts[index] = { ...newProducts[index], [field]: value };
    updatePromptData({ products: newProducts });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Test Products</h2>
        <p className="text-muted-foreground">
          Define the products that will be used in your test cases.
        </p>
      </div>

      <TipCard>
        Use static products created specifically for automation testing. This ensures test stability and prevents conflicts with manual testing data.
      </TipCard>

      <div className="space-y-4">
        {promptData.products.map((product, index) => (
          <div
            key={index}
            className="p-4 rounded-lg border border-border bg-card space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-foreground">Product {index + 1}</h3>
              {promptData.products.length > 1 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeProduct(index)}
                  className="text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Product Name</Label>
                <Input
                  placeholder="Conditional Offer Product"
                  value={product.name}
                  onChange={(e) => updateProduct(index, "name", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Product URL</Label>
                <Input
                  placeholder="/product-slug/p123456"
                  value={product.url}
                  onChange={(e) => updateProduct(index, "url", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label>Product ID</Label>
                <Input
                  placeholder="123456789"
                  value={product.productId}
                  onChange={(e) => updateProduct(index, "productId", e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        <Button variant="outline" onClick={addProduct} className="w-full gap-2">
          <Plus className="w-4 h-4" />
          Add Another Product
        </Button>
      </div>
    </div>
  );
}
