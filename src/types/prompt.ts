export interface TestCase {
  id: string;
  title: string;
  steps: string;
  payload?: string;
}

export interface ApiEndpoint {
  name: string;
  curl: string;
  description: string;
  expectedResponse: string;
  endpointPath: string;
}

export interface Product {
  name: string;
  url: string;
  productId: string;
}

export interface PageAssertion {
  pageName: string;
  instructions: string;
}

export interface PromptData {
  // Context
  featureName: string;
  featureDescription: string;
  businessContext: string;
  relatedFeatures: string;
  
  // Environment
  baseUrl: string;
  
  // Store
  storeName: string;
  storeType: string;
  customStoreNotes: string;
  
  // Fixtures
  fixturesCode: string;
  useDefaultFixtures: boolean;
  
  // Products
  products: Product[];
  
  // APIs
  hasApis: boolean;
  apis: ApiEndpoint[];
  
  // Test Cases
  testCases: TestCase[];
  
  // Test Location
  specFilePath: string;
  specFileName: string;
  referenceFiles: string[];
  
  // Assertions
  pageAssertions: PageAssertion[];
  customAssertions: string;
  
  // Resources
  existingFunctions: string;
  pageObjects: string;
  newFunctions: string;
  newPageObjects: string;
  customResources: string;
  
  // Locators
  existingLocators: string;
  newLocators: string;
  
  // Extra
  extraNotes: string;
}

export const storeDefaults: Record<string, string> = {
  classic: "automationworld",
  payment: "paymentautomation",
  special: "specialplanstore",
  custom: "",
};

export const defaultPromptData: PromptData = {
  featureName: "",
  featureDescription: "",
  businessContext: "",
  relatedFeatures: "",
  baseUrl: "https://web.beta.salla.group",
  storeName: "automationworld",
  storeType: "classic",
  customStoreNotes: "",
  fixturesCode: `webTest.use({
    testArgs: {
        userNames: FileFacilitator.getUserNames().AUTO_1_AUTH_1,
        storeURL: data.automationWorldStore.store_url!,
        isDonationStore: false,
    },
});`,
  useDefaultFixtures: true,
  products: [{ name: "", url: "", productId: "" }],
  hasApis: false,
  apis: [],
  testCases: [{ id: "", title: "", steps: "", payload: "" }],
  specFilePath: "tests\\store-tests\\authenticated-test-cases\\auto1-auth01\\",
  specFileName: "",
  referenceFiles: [
    "tests\\store-tests\\authenticated-test-cases\\auto1-auth01\\001-auth1-create-order-e2e.spec.ts",
    "tests\\store-tests\\authenticated-test-cases\\auto1-auth01\\002-auth1-order-details-inCheckout.spec.ts"
  ],
  pageAssertions: [{ pageName: "", instructions: "" }],
  customAssertions: "",
  existingFunctions: "",
  pageObjects: `homepage.ts
checkoutpage.ts
cartpage.ts 
productDetailPage.ts`,
  newFunctions: "",
  newPageObjects: "",
  customResources: "",
  existingLocators: "",
  newLocators: "",
  extraNotes: ""
};
