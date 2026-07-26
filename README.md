# Salla SDET AI Mentor — AI Test Automation Prompt Generator

An intelligent web application designed to streamline the creation of comprehensive test automation prompts for Playwright. Built specifically for the Salla QA team so that QA engineers, POs, and EMs — technical or not — can generate structured, detailed prompts to hand to GitHub Copilot or Claude Code for automated test generation.

## 🎯 What is this?

The AI Test Automation Prompt Generator is a step-by-step wizard that guides anyone through collecting all necessary information about a feature to be tested. It then generates a comprehensive, well-structured prompt that can be pasted directly into GitHub Copilot or Claude Code to create production-ready Playwright test scripts.

### Key Features

- **10-Step Wizard**: Intuitive step-by-step interface covering all aspects of test creation
- **Autosave & Resume**: Your progress is saved to the browser automatically — refreshing or closing the tab won't lose your work
- **Required-Field Guardrails**: The wizard blocks advancing past a step until the fields that structurally matter (feature name, environment, test cases, spec location) are filled in
- **Smart Store & User Management**: Predefined stores and users with automatic fixture generation
- **Dynamic Form Fields**: Intelligent forms that adapt based on your selections
- **Multi-Select Page Objects**: Checkbox interface for selecting existing page objects
- **API Configuration**: Support for both existing and new API endpoints
- **Custom Store Support**: Ability to add custom stores and users beyond predefined options
- **Claude Code Skill**: A bundled, downloadable Claude Skill that encodes the team's automation conventions once in the target repo, so the generated prompt can shrink to just what's feature-specific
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

2. **Open GitHub Copilot or Claude Code**

   - Open your automation project in VS Code
   - Open GitHub Copilot Chat, or a terminal with Claude Code

3. **Paste and Generate**

   - Paste the entire prompt
   - Wait for the AI to generate the tests
   - Review and refine as needed

4. **Review & Test**
   - Run the generated tests locally
   - Make any necessary adjustments
   - Create PR for SDET review

## 🤖 Claude Code Skill (one-time repo setup)

The last wizard step ("Review & Generate") bundles a ready-to-use **Claude Code Skill**: `src/skills/salla-playwright-test-automation/SKILL.md`. It encodes the parts of the prompt that never change between features — the "acting as an SDET" role, the do's/don'ts list, reuse rules, and how to interpret each prompt section — as a Skill that Claude Code loads automatically instead of needing them repeated in every prompt.

**Setup (once per automation repo, by anyone on the team):**

1. From the wizard's Review step, click **Download SKILL.md** (or **Copy Skill Contents**).
2. Save it to `.claude/skills/salla-playwright-test-automation/SKILL.md` in the Playwright automation repo.
3. Commit it — every teammate with that repo checked out now benefits.
4. Back in the wizard, flip **"I've already installed this skill in my repo"** on. The generated prompt becomes shorter (it skips the role/rules sections) since the Skill covers them.

Leave the toggle off if you're using GitHub Copilot (which doesn't support Skills) or haven't installed it yet — the prompt stays fully self-contained either way.

## 🔗 Sending the Prompt to Claude Code / VS Code

This is a static web app, so for security reasons no website — regardless of framework — can reach out and control a local desktop app or run a local shell command on its own. What the Review step *does* offer today (phase 1):

1. **Download** the generated prompt as a `.md` file.
2. **Copy the matching one-line command** shown under "Send to Claude Code" (bash/zsh or PowerShell variant).
3. Paste that command into a terminal opened at your automation repo's root — it launches `claude` with the prompt already loaded as the first message.

**Phase 2 (not yet built):** a true one-click handoff would need a native companion — either a small local helper app/CLI the browser can ping, or a custom URI handler registered by a VS Code extension (e.g. `vscode://...`). That's a reasonable next step if this workflow gets heavy usage, but it's a separate piece of software from this webapp and wasn't built as part of this pass.

## 🛠️ Development

### Prerequisites

- Node.js (v18 or higher)
- npm (the project's lockfile — `package-lock.json` — is npm's; don't mix in `bun.lockb` or a `yarn.lock`)

### Installation

```bash
# Clone the repository
git clone https://github.com/QA-MHA-Salla/ai-automation-prompt-generation.git

# Navigate to project directory
cd ai-automation-prompt-generation

# Install dependencies
npm install

# Start development server (http://localhost:8080)
npm run dev
```

### Testing your changes

This app doesn't ship an automated test suite (it's a small internal form-wizard). To verify changes before shipping:

```bash
# Type-check + lint
npm run lint

# Production build (fails on TS/build errors)
npm run build

# Serve the production build locally to do a final click-through
npm run preview
```

Then manually click through the 10 steps once end-to-end (or at least the step(s) you touched) — feature name → environment/store → review step — checking the live "Generated Prompt Preview" reflects your changes, and that a page refresh mid-wizard restores your draft.

### Deployment

The project is configured for Netlify deployment (`netlify.toml` + `public/_redirects` handle the SPA fallback so client-side routes don't 404 on refresh):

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
│   │   ├── WizardNavigation.tsx    # Navigation controls + required-field guardrails
│   │   ├── WizardProgress.tsx      # Progress indicator
│   │   └── steps/                  # Individual step components
│   └── ui/                         # Reusable UI components (shadcn/ui)
├── contexts/
│   └── PromptContext.tsx           # State management + localStorage autosave/resume
├── skills/
│   └── salla-playwright-test-automation/SKILL.md   # Bundled Claude Code Skill
├── types/
│   └── prompt.ts                   # TypeScript interfaces
├── utils/
│   └── promptGenerator.ts          # Prompt generation logic (full vs. Skill-compact mode)
└── pages/
    └── Index.tsx                   # Main page
```

## 🌍 Repurposing This Tool For Other Contexts

Nothing about the wizard's *mechanics* is Salla- or e-commerce-specific — only the default data (stores/users list in `EnvironmentStep.tsx`, the default page-object list in `ResourcesStep.tsx`, and the wording in `promptGenerator.ts`'s static sections) is. To adapt this for another team, product, or industry:

1. Fork the repo (or use it as a template).
2. Swap the store/user presets in `src/components/wizard/steps/EnvironmentStep.tsx` for your own environments/test accounts (or generalize the "Environment" step's language if there's no multi-store concept).
3. Swap the default page-object list in `src/components/wizard/steps/ResourcesStep.tsx` for your project's actual reusable modules.
4. Edit the static "You are acting as" / "Don't do" text in `src/utils/promptGenerator.ts` (and the bundled `SKILL.md`) to reflect your stack (e.g. Cypress/Selenium instead of Playwright, a different repo's conventions) and your do's/don'ts.
5. Rebrand `Header.tsx` / `Hero.tsx` / `index.css` theme tokens.

The underlying pattern — a guided wizard that turns "70% boilerplate + 30% variable feature detail" into a consistent AI coding prompt, backed by a Skill that keeps the boilerplate out of every individual prompt — applies to any team asking an AI coding assistant to generate structured code from a recurring template: test automation in any framework, IaC/Terraform modules, API client scaffolding, data pipeline jobs, etc.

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

### "Next" button shows a warning and won't advance

- The wizard blocks a few structurally-required fields per step (feature name, base URL/store/user, at least one test case with a title and steps, spec file path/name). Fill in the field named in the warning toast and try again.

### Store Not Appearing

- Ensure you've selected a store before choosing a user
- Custom stores require both store name and user name

### Fixture Not Generating

- Check that webTest fixture toggle is enabled
- Verify store and user are selected

### Prompt Too Long

- Break complex features into multiple test files
- Use existing functions instead of describing everything
- Install the Claude Code Skill (see above) and toggle it on to drop the repeated boilerplate sections

### Lost my progress after closing the tab

- Shouldn't happen — the wizard autosaves to your browser's local storage on every change and restores it (with a "Draft restored" toast) next time you open the app on the same browser/device. It won't follow you to a different browser or device, and clearing site data / private browsing will still lose it.

## 📄 License

Internal Salla QA Tool - All Rights Reserved

## 👥 Maintainers

Salla QA Team - SDET Department

For questions or support, contact the QA team on Slack.

---

**Version**: 1.1.0  
**Last Updated**: July 2026
