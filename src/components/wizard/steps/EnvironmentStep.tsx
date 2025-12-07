import { usePrompt } from "@/contexts/PromptContext";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { TipCard } from "../TipCard";
import { Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function formatStoreName(storeName: string): string {
  // Convert storeName to camelCase + "Store" format
  // e.g., "automationworld" -> "automationWorldStore"
  if (!storeName) return "";
  const cleaned = storeName.toLowerCase().replace(/[^a-z0-9]/g, "");
  return cleaned + "Store";
}

function formatUserName(userName: string): string {
  // Ensure userName is in uppercase with underscores
  if (!userName) return "";
  return userName.toUpperCase().replace(/\s+/g, "_");
}

function generateFixtureCode(storeName: string, userName: string): string {
  const formattedStore = formatStoreName(storeName);
  const formattedUser = formatUserName(userName);
  
  return `webTest.use({
    testArgs: {
        userNames: FileFacilitator.getUserNames().${formattedUser},
        storeURL: data.${formattedStore}.store_url!,
        isDonationStore: false,
    },
});`;
}

export function EnvironmentStep() {
  const { promptData, updatePromptData } = usePrompt();

  const handleStoreNameChange = (value: string) => {
    updatePromptData({ 
      storeName: value,
      fixturesCode: promptData.useWebTestFixture 
        ? generateFixtureCode(value, promptData.userName) 
        : promptData.fixturesCode
    });
  };

  const handleUserNameChange = (value: string) => {
    updatePromptData({ 
      userName: value,
      fixturesCode: promptData.useWebTestFixture 
        ? generateFixtureCode(promptData.storeName, value) 
        : promptData.fixturesCode
    });
  };

  const handleWebTestFixtureToggle = (checked: boolean) => {
    updatePromptData({ 
      useWebTestFixture: checked,
      fixturesCode: checked 
        ? generateFixtureCode(promptData.storeName, promptData.userName)
        : ""
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-foreground">Environment & Store</h2>
        <p className="text-muted-foreground">
          Configure the testing environment and store credentials.
        </p>
      </div>

      <TipCard title="Recommendation">
        We recommend using the <strong>Beta environment</strong> and <strong>automation team stores</strong> for better maintainability and less flakiness. Avoid mixing manual and automated test environments.
      </TipCard>

      <div className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="baseUrl">Base URL *</Label>
          <Input
            id="baseUrl"
            placeholder="https://web.beta.salla.group"
            value={promptData.baseUrl}
            onChange={(e) => updatePromptData({ baseUrl: e.target.value })}
          />
          <p className="text-xs text-muted-foreground">
            Test data should be available on this environment for the test.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="storeName">Store Name *</Label>
          <Input
            id="storeName"
            placeholder="automationworld"
            value={promptData.storeName}
            onChange={(e) => handleStoreNameChange(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            The store where tests will be executed.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="userName">User Name *</Label>
          <Input
            id="userName"
            placeholder="AUTO_1_AUTH_1"
            value={promptData.userName}
            onChange={(e) => handleUserNameChange(e.target.value)}
          />
          <p className="text-xs text-muted-foreground">
            The test user account to use for authentication.
          </p>
        </div>

        <div className="space-y-4 p-4 rounded-lg border border-border bg-card/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Label htmlFor="useWebTestFixture" className="cursor-pointer">
                Use webTest Fixture?
              </Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-4 w-4 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-sm">
                    <p className="text-sm">
                      This fixture automatically navigates to the store, logs in with the specified user, 
                      and clears items from cart before starting any test.
                    </p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Details: tests\store-tests\setupTests\test-setup.ts
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <Switch
              id="useWebTestFixture"
              checked={promptData.useWebTestFixture}
              onCheckedChange={handleWebTestFixtureToggle}
            />
          </div>

          {promptData.useWebTestFixture && (
            <div className="space-y-2">
              <Label htmlFor="fixturesCode">Fixture Code</Label>
              <Textarea
                id="fixturesCode"
                className="min-h-[150px] font-mono text-sm"
                value={promptData.fixturesCode}
                onChange={(e) => updatePromptData({ fixturesCode: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">
                This code will be included in the prompt. Modify only if needed.
              </p>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="customStoreNotes">Additional Store Notes (Optional)</Label>
          <Textarea
            id="customStoreNotes"
            placeholder="Any additional notes about the store configuration, special requirements, or warnings..."
            className="min-h-[80px]"
            value={promptData.customStoreNotes}
            onChange={(e) => updatePromptData({ customStoreNotes: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
}
