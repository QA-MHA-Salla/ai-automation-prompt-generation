import { usePrompt } from "@/contexts/PromptContext";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Store and User Data
const STORE_USERS = {
  automationworld: [
    { email: "p0_user1@demo.com", userName: "P0_USER1" },
    { email: "p0_user2@demo.com", userName: "P0_USER2" },
    { email: "p0_user3@demo.com", userName: "P0_USER3" },
    { email: "p0_user4@demo.com", userName: "P0_USER4" },
    { email: "p0_user5@demo.com", userName: "P0_USER5" },
    { email: "auth_1_user@demo.com", userName: "AUTH_1_USER" },
    { email: "auth_2_user@demo.com", userName: "AUTH_2_USER" },
    { email: "auth_3_user@demo.com", userName: "AUTH_3_USER" },
    { email: "auth_4_user@demo.com", userName: "AUTH_4_USER" },
    { email: "auth_5_user@demo.com", userName: "AUTH_5_USER" },
    { email: "auth_6_user@demo.com", userName: "AUTH_6_USER" },
    { email: "auth_7_user@demo.com", userName: "AUTH_7_USER" },
  ],
  AutomationPayment1: [
    { email: "m.hamza+buyer_ap1@salla.sa", userName: "BUYER_AP1" },
    { email: "DevFatani@salla.sa", userName: "DEVFATANI_AP1" },
  ],
  AutomationPayment2: [
    { email: "m.hamza+buyer_ap1@salla.sa", userName: "BUYER_AP2" },
    { email: "DevFatani@salla.sa", userName: "DEVFATANI_AP2" },
  ],
  automationstore3: [
    { email: "special_auto3_user@demo.com", userName: "SPECIAL_AUTO3_USER" },
    { email: "special_auto3_user2@demo.com", userName: "SPECIAL_AUTO3_USER2" },
    { email: "special_auto3_user3@demo.com", userName: "SPECIAL_AUTO3_USER3" },
    { email: "special_auto3_user5@demo.com", userName: "SPECIAL_AUTO3_USER5" },
  ],
  automationworld2: [
    { email: "autostore2_user@demo.com", userName: "AUTOSTORE2_USER" },
  ],
  automationspstore4: [
    { email: "special_auto4_user1@demo.com", userName: "SPECIAL_AUTO4_USER1" },
  ],
  automationworld3: [
    { email: "auto_3_user_1@demo.com", userName: "AUTO_3_USER_1" },
    { email: "auto_3_user_2@demo.com", userName: "AUTO_3_USER_2" },
    { email: "auto_3_user_3@demo.com", userName: "AUTO_3_USER_3" },
    { email: "auto_3_user_4@demo.com", userName: "AUTO_3_USER_4" },
    { email: "auto_3_user_5@demo.com", userName: "AUTO_3_USER_5" },
    { email: "auto_3_user_6@demo.com", userName: "AUTO_3_USER_6" },
  ],
  automationworld4: [
    { email: "auto_4_user_1@demo.com", userName: "AUTO_4_USER_1" },
  ],
  automationworld5: [
    { email: "auto_5_user_1@demo.com", userName: "AUTO_5_USER_1" },
    { email: "auto5_user1@store.com", userName: "AUTO5_USER1" },
  ],
};

type StoreName = keyof typeof STORE_USERS;

function formatStoreName(storeName: string): string {
  // Convert storeName to camelCase + "Store" format
  // e.g., "AutomationPayment1" -> "automationPayment1Store"
  if (!storeName) return "";
  const cleaned = storeName.replace(/[^a-zA-Z0-9]/g, "");
  return cleaned.charAt(0).toLowerCase() + cleaned.slice(1) + "Store";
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

  const handleStoreChange = (value: StoreName) => {
    // Reset user when store changes
    const firstUser = STORE_USERS[value][0];
    updatePromptData({ 
      storeName: value,
      userName: firstUser.userName,
      fixturesCode: promptData.useWebTestFixture 
        ? generateFixtureCode(value, firstUser.userName) 
        : promptData.fixturesCode
    });
  };

  const handleUserChange = (value: string) => {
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

  const currentStore = promptData.storeName as StoreName;
  const availableUsers = STORE_USERS[currentStore] || STORE_USERS.automationworld;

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
          <Label htmlFor="storeName">Store Name *</Label>
          <Select value={currentStore} onValueChange={handleStoreChange}>
            <SelectTrigger id="storeName">
              <SelectValue placeholder="Select a store" />
            </SelectTrigger>
            <SelectContent>
              {Object.keys(STORE_USERS).map((store) => (
                <SelectItem key={store} value={store}>
                  {store}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            The store where tests will be executed.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="userName">User Name *</Label>
          <Select value={promptData.userName} onValueChange={handleUserChange}>
            <SelectTrigger id="userName">
              <SelectValue placeholder="Select a user" />
            </SelectTrigger>
            <SelectContent>
              {availableUsers.map((user) => (
                <SelectItem key={user.userName} value={user.userName}>
                  {user.email} ({user.userName})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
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
              <Label>Generated Fixture Code</Label>
              <Textarea
                readOnly
                value={promptData.fixturesCode}
                className="font-mono text-sm bg-muted min-h-[120px]"
              />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="customStoreNotes">Custom Store Notes (Optional)</Label>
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
