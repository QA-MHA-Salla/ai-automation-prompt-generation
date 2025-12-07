export interface TestCase {
  id: string;
  testId: string;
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
  apiBaseUrl: string;
  isExistingApi: boolean;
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
  userName: string;
  customStoreNotes: string;
  
  // Fixtures
  useWebTestFixture: boolean;
  fixturesCode: string;
  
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
  selectedPageObjects: string[];
  newFunctions: string;
  newPageObjects: string;
  customResources: string;
  
  // Locators
  existingLocators: string;
  newLocators: string;
  
  // Extra
  extraNotes: string;
}

export const defaultPromptData: PromptData = {
  featureName: "",
  featureDescription: "",
  businessContext: "",
  relatedFeatures: "",
  baseUrl: "https://web.beta.salla.group",
  storeName: "automationworld",
  userName: "AUTH_1_USER",
  customStoreNotes: "",
  useWebTestFixture: true,
  fixturesCode: `webTest.use({
    testArgs: {
        userNames: FileFacilitator.getUserNames().AUTH_1_USER,
        storeURL: data.automationworldStore.store_url!,
        isDonationStore: false,
    },
});`,
  products: [{ name: "", url: "", productId: "" }],
  hasApis: false,
  apis: [],
  testCases: [{ id: "", testId: "", title: "", steps: "", payload: "" }],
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
  selectedPageObjects: [],
  newFunctions: "",
  newPageObjects: "",
  customResources: "",
  existingLocators: "",
  newLocators: "",
  extraNotes: ""
};
