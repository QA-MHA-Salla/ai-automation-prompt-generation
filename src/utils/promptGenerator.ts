import { PromptData } from "@/types/prompt";

export function generatePrompt(data: PromptData): string {
  const sections: string[] = [];

  // Header
  sections.push("### **Beginning of prompt**");
  sections.push("### **Task Description**");
  sections.push("");
  if (data.useClaudeSkill) {
    sections.push("Use the `salla-playwright-test-automation` Claude Skill installed in this repository (`.claude/skills/salla-playwright-test-automation/SKILL.md`) for your role, output expectations, and rules to avoid. This prompt only covers what's specific to this feature.");
    sections.push("");
  }

  // Repository Pipeline Check — kept deliberately generic (no hardcoded command/agent
  // names) so this prompt keeps working if the target repo's .claude config changes,
  // and degrades cleanly for repos that have no .claude pipeline at all.
  sections.push("### **Repository Pipeline Check**");
  sections.push("");
  sections.push("Before starting, check whether this repository has a `.claude` folder at its root.");
  sections.push("- If it does, read the commands, agents, and skills defined there first. If one of its commands is built for authoring new automated test scenarios, use it as your primary workflow — start with whichever agent that pipeline designates for planning, and let the rest of its flow (implementation, review, etc.) run as designed. Treat everything below as the input/requirements for that workflow, not a replacement for it.");
  sections.push("- If there is no `.claude` folder, or nothing in it matches this kind of request, proceed directly using the sections below as your only instructions.");
  sections.push("");

  // Guardrails — always apply, whether or not a .claude pipeline is used above.
  sections.push("### **Guardrails**");
  sections.push("");
  sections.push("- Do not create git branches, and do not commit or push any changes — even if a command or agent used above is technically capable of doing so on its own. Leave all git operations to me.");
  sections.push("- Do not skip code review, linting, or verification steps (e.g. no `--no-verify` or equivalent skip flags), even if it would be faster.");
  sections.push("");

  // Context Section
  sections.push("### **Context**");
  sections.push(`New feature called ${data.featureName}.`);
  if (data.featureDescription) {
    sections.push(data.featureDescription);
  }
  if (data.businessContext) {
    sections.push("");
    sections.push(data.businessContext);
  }
  if (data.relatedFeatures) {
    sections.push("");
    sections.push(data.relatedFeatures);
  }

  sections.push("");

  // Routing & Scope Section
  sections.push("### **Routing & Scope**");
  sections.push("");
  if (data.ticketKey) {
    sections.push(`Ticket: ${data.ticketKey}`);
  }
  sections.push(`Module: ${data.moduleArea || "not specified — use the closest existing module tag"}`);
  if (data.targetSurface) {
    sections.push(`Target: ${data.targetSurface === "storefront" ? "Storefront" : "Dashboard"}`);
  }
  sections.push(`Priority: ${data.priority === "smoke" ? "Smoke-gate test (@T-Smoke)" : "Full regression"}`);
  if (data.isMultiMarket) {
    sections.push(`Covers non-KSA market(s): ${data.multiMarketNotes || "(unspecified)"} — tag @MultiMarkets`);
  }
  sections.push(
    data.fullSuiteVerification
      ? "Run full-suite verification after implementation, not just the changed spec(s)."
      : "Verify only the changed spec(s) (default) — no full-suite run needed."
  );
  sections.push("");

  // Products Section (if any)
  if (data.products.length > 0 && data.products[0].name) {
    sections.push("");
    sections.push("We will use static products created specially for those tests. Here are the list of the product names, urls and ids:");
    data.products.forEach((product, index) => {
      if (product.name) {
        sections.push(`Product ${index + 1}:`);
        sections.push(`Name: ${product.name}`);
        sections.push(`Url: ${product.url}`);
        sections.push(`Product id: ${product.productId}`);
        sections.push("");
      }
    });
  }

  sections.push("");

  // Environment Section
  sections.push("### **Env**");
  sections.push("BASE_URL");
  sections.push(data.baseUrl);
  sections.push("");

  // Store Section
  sections.push("### **Store**");
  sections.push(data.storeName);
  sections.push("");
  sections.push(`User: ${data.userName}`);
  if (data.customStoreNotes) {
    sections.push("");
    sections.push(data.customStoreNotes);
  }
  sections.push("");

  // Fixtures Section
  if (data.useWebTestFixture && data.fixturesCode) {
    sections.push("### **Fixtures and test arguments**");
    sections.push("");
    sections.push(data.fixturesCode);
    sections.push("");
  }

  // APIs Section (if applicable)
  if (data.hasApis && data.apis.length > 0) {
    sections.push("### **APIs**");
    sections.push("");
    data.apis.forEach((api) => {
      sections.push(`**${api.name}:**`);
      sections.push("");
      if (api.isExistingApi) {
        sections.push("This API already exists. Reference it from existing functions.");
        sections.push("");
      } else {
        if (api.description) {
          sections.push(api.description);
          sections.push("");
        }
        if (api.apiBaseUrl) {
          sections.push(`API Base URL: ${api.apiBaseUrl}`);
          sections.push("");
        }
        sections.push("```");
        sections.push(api.curl);
        sections.push("```");
        sections.push("");
        if (api.expectedResponse) {
          sections.push("Expected response:");
          sections.push("```json");
          sections.push(api.expectedResponse);
          sections.push("```");
          sections.push("");
        }
        if (api.endpointPath) {
          sections.push(`This API endpoint should be created in: ${api.endpointPath}`);
          sections.push("Create const for endpoint in endpoints\\dashboard\\routes.ts and use existing base_url");
          sections.push("");
        }
      }
    });
  }

  // Test Cases Section
  sections.push("### **Test Cases to create**");
  sections.push("");
  sections.push("After each test we have to delete any created test data to ensure clean state.");
  sections.push("");
  
  data.testCases.forEach((testCase, index) => {
    sections.push(`**Test Case ${index + 1}**`);
    sections.push("");
    if (testCase.id) {
      sections.push(`Test ID: ${testCase.id}`);
    }
    sections.push(`Title: ${testCase.title}`);
    if (testCase.payload) {
      sections.push("");
      sections.push("Payload:");
      sections.push("```json");
      sections.push(testCase.payload);
      sections.push("```");
    }
    sections.push("");
    sections.push("Steps:");
    sections.push(testCase.steps);
    sections.push("");
  });

  // Acting As Section (Static) — covered by the Claude Skill when installed
  if (!data.useClaudeSkill) {
    sections.push("### **You are acting as**");
    sections.push("");
    sections.push("You are an expert in test automation with playwright and your experience is focused in ecommerce platforms saas.");
    sections.push("You own the task of covering these new scenarios with automated test scripts that follow the best practices of the existing playwright project. Follow the guide in: COPILOT.md");
    sections.push("");
  }

  // Test Location Section
  sections.push("### **Test Location**");
  sections.push("");
  sections.push("Create the test in the following location:");
  sections.push("");
  const separator = data.specFilePath && !data.specFilePath.endsWith("\\") ? "\\" : "";
  sections.push(`${data.specFilePath}${separator}${data.specFileName}`);
  sections.push("");
  sections.push("Import all the needed resources from the project.");
  if (data.referenceFiles.length > 0) {
    sections.push("Get inspired by imports and patterns in:");
    data.referenceFiles.forEach((file) => {
      sections.push(file);
    });
  }
  sections.push("");

  // Assertions Instructions Section
  sections.push("### **Assertions instructions**");
  sections.push("");
  
  if (data.pageAssertions && data.pageAssertions.length > 0) {
    data.pageAssertions.forEach((assertion) => {
      if (assertion.pageName && assertion.instructions) {
        sections.push(`**${assertion.pageName} assertions:**`);
        sections.push(assertion.instructions);
        sections.push("");
      }
    });
  }
  
  if (data.customAssertions) {
    sections.push("**Global assertion notes:**");
    sections.push(data.customAssertions);
    sections.push("");
  }
  sections.push("Generic assertion instruction: Priority is to do locator assertion not generic assertion.");
  sections.push("");

  // Don't Do Section (Static) — covered by the Claude Skill when installed
  if (!data.useClaudeSkill) {
    sections.push("### **Don't do or avoid the following**");
    sections.push("");
    sections.push("- Don't duplicate code. If there are some steps/codes that are the same for several tests please combine them in a function and call the function instead of repeating the code");
    sections.push("- Don't create a huge generic function to use for all tests and inside the function add if(test id = XX) execute code A, if (test id = YY) execute code B");
    sections.push("- Every function should have a business meaning. Don't create bulk functions without business meaning");
    sections.push("- Don't use hard coded data, always use variables and FileFacilitator, FileManager");
    sections.push("- Don't use hard waits");
    sections.push("- Don't do steps I did not ask");
    sections.push("- Don't skip steps I asked");
    sections.push("- Before creating any new function make sure it is not existing");
    sections.push("- Don't repeat code, add abstractions and arguments instead");
    sections.push("- Don't ignore COPILOT.md");
    sections.push("");
  }

  // Resources Section
  sections.push("### **Resources**");
  sections.push("");
  sections.push("Existing functions to use:");
  sections.push("");
  sections.push("Playwright best practices (refer to COPILOT.md)");
  sections.push("");
  if (data.referenceFiles.length > 0) {
    sections.push("Get inspired by spec files like:");
    data.referenceFiles.forEach((file) => {
      sections.push(file);
    });
    sections.push("for test patterns and the use of imports, functions, and assertions.");
    sections.push("");
  }
  sections.push("Existing page objects to use:");
  if (data.selectedPageObjects && data.selectedPageObjects.length > 0) {
    data.selectedPageObjects.forEach((pageObject) => {
      sections.push(pageObject);
    });
  } else {
    sections.push(data.pageObjects);
  }
  sections.push("");
  sections.push("Make sure to get any needed function from any page object before creating duplications.");
  sections.push("");
  if (data.existingFunctions) {
    sections.push("Existing functions that will be needed:");
    sections.push(data.existingFunctions);
    sections.push("");
  }
  if (data.newFunctions) {
    sections.push("New functions to create:");
    sections.push(data.newFunctions);
    sections.push("");
  }
  if (data.newPageObjects) {
    sections.push("New page objects to create:");
    sections.push(data.newPageObjects);
    sections.push("");
  }
  if (data.customResources) {
    sections.push(data.customResources);
    sections.push("");
  }
  sections.push("For everything related to data, product urls, ids, names, expected prices, etc. priority is to use: FileFacilitator and FileManager");
  sections.push("utils\\FileFacilitator.ts");
  sections.push("utils\\FileManager.ts");
  sections.push(`You can add data here and use it: test-data\\store\\store-test-data\\storeDataModule.json under storeName: ${data.storeName}`);
  sections.push("");

  // Locators Section
  sections.push("### **Locators Hints**");
  sections.push("");
  sections.push("Some locators are already available in existing page object files.");
  sections.push("");
  if (data.existingLocators) {
    sections.push("**Existing locators:**");
    sections.push(data.existingLocators);
    sections.push("");
  }
  if (data.newLocators) {
    sections.push("**New locators to create:**");
    sections.push(data.newLocators);
    sections.push("");
  }
  sections.push("Please always make sure to create the locator const and add it in constructor in corresponding page.ts file.");
  sections.push("");

  // Extra Notes
  if (data.extraNotes) {
    sections.push("### **Additional Notes**");
    sections.push("");
    sections.push(data.extraNotes);
    sections.push("");
  }

  // Footer
  sections.push("### **End of prompt**");

  return sections.join("\n");
}
