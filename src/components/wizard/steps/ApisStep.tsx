import { usePrompt } from "@/contexts/PromptContext";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { TipCard } from "../TipCard";
import { Plus, Trash2 } from "lucide-react";
import { ApiEndpoint } from "@/types/prompt";

export function ApisStep() {
  const { promptData, updatePromptData } = usePrompt();

  const addApi = () => {
    updatePromptData({
      apis: [
        ...promptData.apis,
        { 
          name: "", 
          curl: "", 
          description: "", 
          expectedResponse: "", 
          endpointPath: "",
          apiBaseUrl: "https://api.beta.salla.group",
          isExistingApi: false
        },
      ],
    });
  };

  const removeApi = (index: number) => {
    const newApis = promptData.apis.filter((_, i) => i !== index);
    updatePromptData({ apis: newApis });
  };

  const updateApi = (index: number, field: keyof ApiEndpoint, value: string | boolean) => {
    const newApis = [...promptData.apis];
    newApis[index] = { ...newApis[index], [field]: value };
    updatePromptData({ apis: newApis });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">API Endpoints</h2>
        <p className="text-muted-foreground">
          Define any APIs needed for test setup, teardown, or data management.
        </p>
      </div>

      <TipCard>
        APIs are useful for creating and deleting test data before/after each test. Provide the full cURL command and expected response for each endpoint.
      </TipCard>

      <div className="flex items-center space-x-3 p-4 rounded-lg bg-muted">
        <Switch
          id="hasApis"
          checked={promptData.hasApis}
          onCheckedChange={(checked) => {
            updatePromptData({ hasApis: checked });
            if (checked && promptData.apis.length === 0) {
              addApi();
            }
          }}
        />
        <Label htmlFor="hasApis" className="cursor-pointer">
          This feature requires API calls for test setup/teardown
        </Label>
      </div>

      {promptData.hasApis && (
        <div className="space-y-4">
          {promptData.apis.map((api, index) => (
            <div
              key={index}
              className="p-4 rounded-lg border border-border bg-card space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-foreground">API {index + 1}</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Switch
                      id={`existingApi-${index}`}
                      checked={api.isExistingApi}
                      onCheckedChange={(checked) => updateApi(index, "isExistingApi", checked)}
                    />
                    <Label htmlFor={`existingApi-${index}`} className="text-sm cursor-pointer">
                      Use Existing API
                    </Label>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeApi(index)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>API Name *</Label>
                  <Input
                    placeholder="Create Conditional Offer"
                    value={api.name}
                    onChange={(e) => updateApi(index, "name", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label>API Base URL *</Label>
                  <Input
                    placeholder="https://api.beta.salla.group"
                    value={api.apiBaseUrl}
                    onChange={(e) => updateApi(index, "apiBaseUrl", e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Base URL for the API endpoint
                  </p>
                </div>
              </div>

              {!api.isExistingApi && (
                <>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea
                      placeholder="Give all details about your API"
                      value={api.description}
                      onChange={(e) => updateApi(index, "description", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Endpoint File Path *</Label>
                    <Input
                      placeholder="endpoints\dashboard\ConditionalOffersEndpoints.ts"
                      value={api.endpointPath}
                      onChange={(e) => updateApi(index, "endpointPath", e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                      Path where this endpoint function should be created
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>cURL Command *</Label>
                    <Textarea
                      placeholder={`curl --location '/endpoint' \\
--header 'authorization: Bearer Token' \\
--header 'content-type: application/json' \\
--data '{...}'`}
                      className="min-h-[150px] font-mono text-sm"
                      value={api.curl}
                      onChange={(e) => updateApi(index, "curl", e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                      Use only the endpoint path (e.g., /endpoint), not the full URL. The API base URL will be prepended automatically.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Expected Response (JSON)</Label>
                    <Textarea
                      placeholder='{"status": 200, "success": true, "data": {...}}'
                      className="min-h-[100px] font-mono text-sm"
                      value={api.expectedResponse}
                      onChange={(e) => updateApi(index, "expectedResponse", e.target.value)}
                    />
                  </div>
                </>
              )}

              {api.isExistingApi && (
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <p className="text-sm text-muted-foreground">
                    This API already exists. You can reference it in the "Existing Functions" section of the Resources step.
                  </p>
                </div>
              )}
            </div>
          ))}

          <Button variant="outline" onClick={addApi} className="w-full gap-2">
            <Plus className="w-4 h-4" />
            Add Another API
          </Button>
        </div>
      )}
    </div>
  );
}
