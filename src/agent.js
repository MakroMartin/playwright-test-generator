import Anthropic from '@anthropic-ai/sdk';
import { writeFile, mkdir } from 'fs/promises';
import { dirname } from 'path';
import { readFile } from 'fs/promises';
import { join } from 'path';

/**
 * AI Agent for generating Playwright tests from user stories
 */
export class TestGeneratorAgent {
  constructor(config) {
    this.config = config;
    this.client = new Anthropic({
      apiKey: config.anthropicApiKey
    });
    this.conversationHistory = [];
  }

  /**
   * Main method to generate a Playwright test from a user story
   */
  async generateTest(userStory, options = {}) {
    const { verbose, onProgress } = options;
    
    // Step 1: Analyze the user story
    onProgress?.('Step 1/4: Analyzing user story...');
    const analysis = await this.analyzeUserStory(userStory);
    
    if (verbose) {
      console.log('\n📋 Analysis:', analysis);
    }
    
    // Step 2: Extract test scenarios
    onProgress?.('Step 2/4: Extracting test scenarios...');
    const scenarios = await this.extractTestScenarios(analysis);
    
    if (verbose) {
      console.log('\n🎯 Scenarios:', scenarios);
    }
    
    // Step 3: Generate test code
    onProgress?.('Step 3/4: Generating Playwright test code...');
    const testCode = await this.generateTestCode(userStory, analysis, scenarios);
    
    // Step 4: Validate and refine
    onProgress?.('Step 4/4: Validating and refining test...');
    const refinedCode = await this.refineTest(testCode);
    
    return refinedCode;
  }

  /**
   * Analyze the user story to understand its components
   */
  async analyzeUserStory(userStory) {
    const systemPrompt = `You are a QA automation expert. Analyze the given user story and extract:
1. The main feature being described
2. User actions (what the user does)
3. Expected outcomes (what should happen)
4. Any preconditions or setup required
5. Edge cases to consider

Respond in JSON format with these fields: feature, actions, outcomes, preconditions, edgeCases`;

    const response = await this.chat(systemPrompt, `Analyze this user story:\n\n${userStory}`);
    
    try {
      return JSON.parse(response);
    } catch {
      return { raw: response };
    }
  }

  /**
   * Extract specific test scenarios from the analysis
   */
  async extractTestScenarios(analysis) {
    const systemPrompt = `You are a QA automation expert. Based on the analysis provided, create specific test scenarios.
Each scenario should have:
1. A descriptive name
2. Steps to execute
3. Expected result
4. Test data requirements

Respond in JSON format as an array of scenarios.`;

    const response = await this.chat(systemPrompt, `Create test scenarios from this analysis:\n\n${JSON.stringify(analysis, null, 2)}`);
    
    try {
      return JSON.parse(response);
    } catch {
      return [{ raw: response }];
    }
  }

  /**
   * Generate the actual Playwright test code
   */
  async generateTestCode(userStory, analysis, scenarios) {
    const template = await this.loadTemplate();
    
    const systemPrompt = `You are an expert Playwright test automation engineer. Generate a complete, production-ready Playwright test file.

REQUIREMENTS:
1. Use TypeScript with Playwright's test runner
2. Follow best practices for test structure
3. Use descriptive test names
4. Include proper assertions
5. Use Page Object Model patterns where appropriate
6. Add helpful comments
7. Handle async operations correctly
8. Include setup and teardown if needed

TEMPLATE STRUCTURE:
${template}

Generate ONLY valid TypeScript code, no explanations.`;

    const userMessage = `Generate a Playwright test for this user story:

USER STORY:
${userStory}

ANALYSIS:
${JSON.stringify(analysis, null, 2)}

SCENARIOS:
${JSON.stringify(scenarios, null, 2)}

Generate a complete, working Playwright test file.`;

    const response = await this.chat(systemPrompt, userMessage);
    
    // Extract code from markdown if needed
    return this.extractCode(response);
  }

  /**
   * Validate and refine the generated test
   */
  async refineTest(testCode) {
    const systemPrompt = `You are a Playwright test code reviewer. Review the provided test code and:
1. Fix any syntax errors
2. Improve selectors if they seem fragile
3. Add missing imports
4. Ensure proper async/await usage
5. Add error handling where appropriate

Return ONLY the refined code, no explanations.`;

    const response = await this.chat(systemPrompt, `Review and refine this Playwright test:\n\n${testCode}`);
    
    return this.extractCode(response);
  }

  /**
   * Chat with the AI model
   */
  async chat(systemPrompt, userMessage) {
    const response = await this.client.messages.create({
      model: this.config.model || 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      system: systemPrompt,
      messages: [
        { role: 'user', content: userMessage }
      ]
    });

    return response.content[0].text;
  }

  /**
   * Load the test template
   */
  async loadTemplate() {
    try {
      const templatePath = join(process.cwd(), 'templates', 'test-template.ts');
      return await readFile(templatePath, 'utf-8');
    } catch {
      return `import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup code
  });

  test('should do something', async ({ page }) => {
    // Test implementation
  });
});`;
    }
  }

  /**
   * Extract code from markdown code blocks if present
   */
  extractCode(response) {
    const codeBlockMatch = response.match(/```(?:typescript|ts|javascript|js)?\n([\s\S]*?)```/);
    if (codeBlockMatch) {
      return codeBlockMatch[1].trim();
    }
    return response.trim();
  }

  /**
   * Save the generated test to a file
   */
  async saveTest(testCode, outputPath) {
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, testCode, 'utf-8');
  }
}

/**
 * Extended agent with additional capabilities
 */
export class AdvancedTestGeneratorAgent extends TestGeneratorAgent {
  /**
   * Generate tests with page object models
   */
  async generateWithPageObjects(userStory, options = {}) {
    const { onProgress } = options;
    
    onProgress?.('Analyzing page structure...');
    const pageAnalysis = await this.analyzePageStructure(userStory);
    
    onProgress?.('Generating Page Object Model...');
    const pageObject = await this.generatePageObject(pageAnalysis);
    
    onProgress?.('Generating test with Page Object...');
    const testCode = await this.generateTestWithPageObject(userStory, pageObject);
    
    return { pageObject, testCode };
  }

  async analyzePageStructure(userStory) {
    const systemPrompt = `Analyze the user story and identify:
1. Pages/views involved
2. UI elements on each page
3. User interactions with elements
4. Page navigation flow

Respond in JSON format.`;

    const response = await this.chat(systemPrompt, userStory);
    try {
      return JSON.parse(response);
    } catch {
      return { raw: response };
    }
  }

  async generatePageObject(pageAnalysis) {
    const systemPrompt = `Generate a Playwright Page Object Model class based on the page analysis.
Include:
1. Locators for all elements
2. Methods for common actions
3. TypeScript types

Return only valid TypeScript code.`;

    const response = await this.chat(systemPrompt, JSON.stringify(pageAnalysis, null, 2));
    return this.extractCode(response);
  }

  async generateTestWithPageObject(userStory, pageObject) {
    const systemPrompt = `Generate a Playwright test that uses the provided Page Object Model.
The test should:
1. Import and use the Page Object
2. Follow AAA pattern (Arrange, Act, Assert)
3. Include proper setup and teardown

Return only valid TypeScript code.`;

    const response = await this.chat(systemPrompt, `User Story:\n${userStory}\n\nPage Object:\n${pageObject}`);
    return this.extractCode(response);
  }
}
