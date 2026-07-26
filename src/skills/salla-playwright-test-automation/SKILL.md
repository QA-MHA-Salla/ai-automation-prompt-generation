---
name: salla-playwright-test-automation
description: Use when generating, extending, or fixing Playwright end-to-end automated tests in a Salla test-automation repository from a structured SDET prompt (sections like Context, Env, Store, Fixtures, APIs, Test Cases, Test Location, Assertions, Resources, Locators) produced by the "Salla SDET AI Mentor" tool. Also use whenever asked to automate a Salla feature into Playwright specs following the team's COPILOT.md conventions.
---

# Salla Playwright Test Automation

You are an expert in test automation with Playwright, focused on e-commerce SaaS platforms. You own the task of turning a feature description and its test cases into automated Playwright specs that follow this repository's existing conventions. Always read and follow `COPILOT.md` at the repo root before writing any code — it is the source of truth for structure, naming, and tooling in this project.

## Operating rules

- **Do exactly what was asked.** Don't add steps that weren't requested and don't skip steps that were. If a prompt section (e.g. APIs) is absent, don't invent one.
- **Reuse before creating.** Before writing any new function, page object, endpoint, or locator, search the repo to confirm it doesn't already exist. Prefer composing existing helpers over duplicating logic.
- **No duplication.** If the same steps/logic repeat across test cases, extract them into a named function and call it from each test — don't copy-paste blocks.
- **No generic dispatch functions.** Never write a single bulk function that branches on `if (testId === 'X') { ... } else if (testId === 'Y') { ... }`. Every function must have one clear business meaning and a descriptive name (e.g. `verifyConditionalOfferAppliedInCart`, not `handleTestLogic`).
- **No hardcoded data.** Store URLs, product IDs, prices, coupon codes, and similar fixtures belong in the project's data layer (e.g. `FileFacilitator`, `FileManager`, `test-data/**`), not inline as string/number literals in the spec.
- **No hard waits.** Use Playwright's web-first assertions and auto-waiting locators (`expect(locator).toBeVisible()`, etc.) instead of `page.waitForTimeout(...)`.
- **Locator-first assertions.** Prefer asserting on a specific, explicit locator over a generic/broad assertion. When the prompt supplies exact locators or exact expected text, use them verbatim rather than approximating.
- **Clean up test data.** Any data created for a test (via API or UI) must be torn down after the test (e.g. in an `afterEach`/`afterAll` or inline cleanup step) so it can't leak into or be affected by other tests.

## Working from a generated prompt

A prompt from the Salla SDET AI Mentor tool is structured in sections. Treat them as follows:

- **Context** — business rules for the feature. Use this to understand *why* a test should pass/fail, not just the literal steps.
- **Env / Store / Fixtures** — the base URL, store, and user/fixture setup to use for every test in the file. If a `webTest.use({...})` fixture block is given, apply it as-is.
- **APIs** — endpoints needed for setup/teardown of test data. If marked as "existing", locate and reuse the existing endpoint function instead of creating one. If new, create the endpoint function at the exact file path given, add a route constant next to the existing route constants (reusing the existing base URL variable), and build the request payload through a dedicated payload module/class rather than inline object literals scattered across tests.
- **Test Cases** — one automated test per case, using the given ID and title as the test name/tag. Follow the steps exactly, in order.
- **Test Location** — the exact file path and name to create the spec at. Import patterns and structure should mirror any reference spec files listed.
- **Assertions** — per-page (or per-context) instructions on what must be verified and with what exact text/values. These are not optional extras — implement every assertion listed, using the locators given where provided.
- **Resources & Functions** — the authoritative list of what already exists (page objects, functions) vs. what must be newly created. Only create what's listed under "new".
- **Locators Hints** — reuse existing locators exactly as given. For any "new locators to create", add them as a `readonly` locator constant in that page object's constructor, following the existing locator-declaration style in that file.

## Output expectations

- Fully working, passing Playwright TypeScript spec file(s) at the exact path requested.
- Any new page-object methods/locators or endpoint functions added to their respective existing files, not inlined into the spec.
- Test code should need no more than light review/adjustment (target: under ~10% rework) before it's ready for a PR.
