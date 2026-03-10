# 🤖 Playwright Test Generator

AI-powered agent that automatically generates Playwright tests from user stories.

## Quick Example

**Input** (user-stories/simple-login.md):

```
User logs in with valid credentials
```

**AI Generated Output** (tests/simple-login.spec.ts):

```typescript
test("user login with valid credentials", async ({ page }) => {
  await page.goto("/login");
  await page.fill("#username", "testuser");
  await page.fill("#password", "password");
  await page.click("#login");
  await expect(page).toHaveURL("/dashboard");
});
```

## Features

- 📝 **User Story Analysis** - AI analyzes user stories to understand requirements
- 🎯 **Test Scenarios Extraction** - Automatically identifies test scenarios from acceptance criteria
- 🧪 **Playwright Test Generation** - Generates production-ready TypeScript Playwright tests
- 🔄 **Batch Processing** - Generate tests for multiple user stories at once
- 💬 **Interactive Mode** - Enter user stories directly from the command line

## Installation

```bash
# Install dependencies
npm install

# Install Playwright browsers
npm run init

# Copy environment file and add your API key
cp .env.example .env
# Edit .env and add your ANTHROPIC_API_KEY
```

## Configuration

Create a `.env` file with your settings:

```env
ANTHROPIC_API_KEY=your-api-key-here
AI_MODEL=claude-sonnet-4-20250514
BASE_URL=http://localhost:3000
```

## Usage

### Generate test from a user story file

```bash
npm run generate -- generate ./user-stories/login.md
```

### Generate tests for all user stories in a directory

```bash
npm run generate -- batch ./user-stories
```

### Interactive mode

```bash
npm run generate -- interactive
# Then paste your user story and press Ctrl+D
```

### Options

```bash
# Specify output directory
npm run generate -- generate ./user-stories/login.md -o ./tests/auth

# Verbose mode (shows AI analysis)
npm run generate -- generate ./user-stories/login.md -v
```

## User Story Format

Write user stories in Markdown with the following structure:

```markdown
# User Story: Feature Name

## Story

**As a** [user role]  
**I want to** [action]  
**So that** [benefit]

## Acceptance Criteria

### Scenario 1: Scenario Name

- **Given** [precondition]
- **When** [action]
- **Then** [expected result]

## UI Elements

- Element name (data-testid="element-id")

## Test Data

- Data description: value
```

## Project Structure

```
playwright-test-generator/
├── src/
│   ├── index.js      # CLI entry point
│   ├── agent.js      # AI agent implementation
│   └── config.js     # Configuration
├── templates/
│   └── test-template.ts  # Test file template
├── user-stories/     # User story files
├── tests/            # Generated tests
├── playwright.config.ts
├── package.json
└── .env
```

## Running Generated Tests

```bash
# Run all tests
npm test

# Run with UI
npm run test:ui

# Run specific test
npx playwright test tests/login.spec.ts
```

## How It Works

1. **Parse User Story** - The agent reads and parses the user story file
2. **AI Analysis** - Anthropic Claude analyzes the story to extract:
   - Main feature description
   - User actions and expected outcomes
   - Preconditions and setup requirements
   - Edge cases to test
3. **Scenario Extraction** - Converts acceptance criteria into test scenarios
4. **Code Generation** - Generates TypeScript Playwright test code
5. **Validation** - Reviews and refines the generated code

## Best Practices for User Stories

1. **Be specific** - Include exact UI element selectors when known
2. **Include test data** - Provide sample data for the tests
3. **Define acceptance criteria** - Use Given/When/Then format
4. **List edge cases** - Help the AI generate comprehensive tests

## Extending the Agent

The `AdvancedTestGeneratorAgent` class provides additional capabilities:

```javascript
import { AdvancedTestGeneratorAgent } from "./src/agent.js";

const agent = new AdvancedTestGeneratorAgent(config);

// Generate tests with Page Object Models
const { pageObject, testCode } = await agent.generateWithPageObjects(userStory);
```

## License

MIT
