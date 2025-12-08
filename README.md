# AI Test Automation Prompt Generator

An intelligent web application designed to streamline the creation of comprehensive test automation prompts for Playwright. Built specifically for the Salla QA team to generate structured, detailed prompts that can be used with GitHub Copilot for automated test generation.

## 🎯 What is this?

The AI Test Automation Prompt Generator is a step-by-step wizard that guides QA engineers through collecting all necessary information about a feature to be tested. It then generates a comprehensive, well-structured prompt that can be pasted directly into GitHub Copilot to create production-ready Playwright test scripts.

### Key Features

- **10-Step Wizard**: Intuitive step-by-step interface covering all aspects of test creation
- **Smart Store & User Management**: Predefined stores and users with automatic fixture generation
- **Dynamic Form Fields**: Intelligent forms that adapt based on your selections
- **Multi-Select Page Objects**: Checkbox interface for selecting existing page objects
- **API Configuration**: Support for both existing and new API endpoints
- **Custom Store Support**: Ability to add custom stores and users beyond predefined options
- **Prompt Preview**: Real-time preview of the generated prompt before copying
- **Export Options**: Copy to clipboard or download as markdown file

## 🤔 Why use this tool?

### Problems it Solves

1. **Inconsistent Test Structure**: Ensures all tests follow the same comprehensive structure and best practices
2. **Missing Information**: Prevents incomplete test specifications by guiding through all necessary details
3. **Time-Consuming Setup**: Reduces the time to create detailed test specifications from hours to minutes
4. **Knowledge Barriers**: New team members can create quality prompts without deep codebase knowledge
5. **AI Context Quality**: Provides GitHub Copilot with all the context it needs for accurate test generation

### Benefits

- ✅ **Faster Test Creation**: Generate complete test specifications in 5-10 minutes
- ✅ **Higher Quality**: Consistent structure following team best practices
- ✅ **Better AI Results**: Well-structured prompts lead to better Copilot-generated tests
- ✅ **Reduced Errors**: Validation and guidance reduce common mistakes
- ✅ **Knowledge Sharing**: Embedded tips and best practices educate users

## 🚀 How to Use

### Getting Started

1. **Access the Application**

   - Visit: [Your Netlify URL]
   - Click "Get Started" on the homepage

2. **Navigate Through Steps**
   - The wizard has 10 steps covering all aspects of test creation
   - Fill in information for each step
   - Use "Next" and "Previous" to navigate
   - Tip cards provide helpful guidance throughout

### The 10 Steps Explained

#### Step 1: Context

Define what feature you're testing:

- **Feature Name**: Short name for the feature
- **Feature Description**: Detailed explanation of what the feature does
- **Business Context**: Business rules and logic
- **Related Features**: Dependencies or related functionality

#### Step 2: Environment & Store

Configure test environment:

- **Base URL**: Testing environment URL (e.g., `https://web.beta.salla.group`)
- **Store Name**: Select from predefined stores or choose "Custom Store"
- **User Name**: Automatically filtered based on selected store
- **Fixtures**: Auto-generated webTest fixture code with correct data sources

**Supported Stores:**

- `automationworld` (12 users)
- `AutomationPayment1` & `AutomationPayment2` (payment testing)
- `specialStore1` & `specialStore2` (special scenarios)
- `automationworld2-5` (various test scenarios)
- Custom Store option for flexibility

#### Step 3: Products

List products needed for testing:

- Product names, URLs, and IDs
- Supports multiple products
- Used for static test data references

#### Step 4: API Endpoints

Define API requirements:

- Toggle for existing vs new APIs
- **New APIs**: Full cURL, expected response, endpoint path
- **Existing APIs**: Just reference them
- **API Base URL**: Separate from test base URL

#### Step 5: Test Cases

Define test scenarios:

- **Test ID**: Xray/Jira ticket ID
- **Test Title**: Descriptive title
- **Test Steps**: Detailed step-by-step actions
- **Payload**: JSON data if applicable
- Support for multiple test cases

#### Step 6: Test Location

Specify file location:

- **Spec File Path**: Folder path for the test file
- **Spec File Name**: Following naming convention
- **Reference Files**: Existing tests to use as examples
- Path preview showing complete file path

#### Step 7: Assertions

Define verification requirements:

- Page-specific assertions
- Global assertion guidelines
- Tips on using locator vs generic assertions

#### Step 8: Resources & Functions

Manage code reusability:

- **Existing Page Objects**: Multi-select checkboxes with custom option
- **Existing Functions**: Functions to reuse from codebase
- **New Functions**: Functions that need to be created
- **New Page Objects**: New page objects to create

#### Step 9: Locators

Define UI element selectors:

- Existing locators to use
- New locators to create
- Guidance on locator best practices

#### Step 10: Review & Generate

Final review and export:

- **Extra Notes**: Any additional instructions
- **Preview**: See the complete generated prompt
- **Actions**:
  - Copy to clipboard
  - Download as markdown
  - Reset to start over

### Using the Generated Prompt

1. **Copy the Prompt**

   - Click "Copy Prompt" button
   - Or download as markdown file

2. **Open GitHub Copilot**

   - Open your automation project in VS Code
   - Open GitHub Copilot Chat

3. **Paste and Generate**

   - Paste the entire prompt
   - Wait for Copilot to generate the tests
   - Review and refine as needed

4. **Review & Test**
   - Run the generated tests locally
   - Make any necessary adjustments
   - Create PR for SDET review

## 🛠️ Development

### Prerequisites

- Node.js (v16 or higher)
- npm or bun

### Installation

```bash
# Clone the repository
git clone https://github.com/QA-MHA-Salla/ai-automation-prompt-generation.git

# Navigate to project directory
cd ai-automation-prompt-generation

# Install dependencies
npm install

# Start development server
npm run dev
```

### Building for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

### Deployment

The project is configured for Netlify deployment:

```bash
# Deploy to Netlify
netlify deploy --prod --dir=dist
```

## 📁 Project Structure

```
src/
├── components/
│   ├── wizard/
│   │   ├── PromptWizard.tsx        # Main wizard component
│   │   ├── WizardNavigation.tsx    # Navigation controls
│   │   ├── WizardProgress.tsx      # Progress indicator
│   │   └── steps/                  # Individual step components
│   └── ui/                         # Reusable UI components (shadcn/ui)
├── contexts/
│   └── PromptContext.tsx           # State management
├── types/
│   └── prompt.ts                   # TypeScript interfaces
├── utils/
│   └── promptGenerator.ts          # Prompt generation logic
└── pages/
    └── Index.tsx                   # Main page
```

## 🤝 Contributing

This is a Salla QA team internal tool. For suggestions or improvements:

1. Create a branch from `main`
2. Make your changes
3. Test thoroughly
4. Create a pull request with clear description

## 📝 Tips & Best Practices

### For Best Results

- **Be Specific**: More detail leads to better AI-generated tests
- **Reference Examples**: Include reference files with similar patterns
- **Check Existing Code**: Always check if functions/page objects exist before creating new ones
- **Use Fixtures**: Enable webTest fixture for consistent test setup
- **Validate Locators**: Verify locators are available before referencing them

### Common Patterns

- **Test IDs**: Use format `CHOD-8545` for Xray integration
- **File Names**: Follow `###-auth#-feature-e2e.spec.ts` convention
- **Store Data**: Use `FileFacilitator` and `FileManager` for test data
- **Assertions**: Prefer locator assertions over generic assertions

## 🔧 Troubleshooting

### Store Not Appearing

- Ensure you've selected a store before choosing a user
- Custom stores require both store name and user name

### Fixture Not Generating

- Check that webTest fixture toggle is enabled
- Verify store and user are selected

### Prompt Too Long

- Break complex features into multiple test files
- Use existing functions instead of describing everything

## 📄 License

Internal Salla QA Tool - All Rights Reserved

## 👥 Maintainers

Salla QA Team - SDET Department

For questions or support, contact the QA team on Slack.

---

**Version**: 1.0.0  
**Last Updated**: December 2025
