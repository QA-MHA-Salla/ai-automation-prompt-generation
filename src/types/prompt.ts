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

  // Routing & Scope (drives how the target repo's .claude pipeline, if any, should treat this request)
  ticketKey: string;
  moduleArea: string;
  targetSurface: "" | "storefront" | "dashboard";
  priority: "smoke" | "regression";
  isMultiMarket: boolean;
  multiMarketNotes: string;
  fullSuiteVerification: boolean;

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

  // Claude Skill
  useClaudeSkill: boolean;
}

export const defaultPromptData: PromptData = {
  featureName: "",
  featureDescription: "",
  businessContext: "",
  relatedFeatures: "",
  ticketKey: "",
  moduleArea: "",
  targetSurface: "",
  priority: "regression",
  isMultiMarket: false,
  multiMarketNotes: "",
  fullSuiteVerification: false,
  baseUrl: "",
  storeName: "",
  userName: "",
  customStoreNotes: "",
  useWebTestFixture: false,
  fixturesCode: "",
  products: [{ name: "", url: "", productId: "" }],
  hasApis: false,
  apis: [],
  testCases: [{ id: "", title: "", steps: "", payload: "" }],
  specFilePath: "",
  specFileName: "",
  referenceFiles: [],
  pageAssertions: [{ pageName: "", instructions: "" }],
  customAssertions: "",
  existingFunctions: "",
  pageObjects: "",
  selectedPageObjects: [],
  newFunctions: "",
  newPageObjects: "",
  customResources: "",
  existingLocators: "",
  newLocators: "",
  extraNotes: "",
  useClaudeSkill: false
};
