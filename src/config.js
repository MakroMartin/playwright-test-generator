import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Anthropic API Key - required for AI generation
  anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  
  // AI Model to use
  model: process.env.AI_MODEL || 'claude-sonnet-4-20250514',
  
  // Base URL for tests (optional, can be overridden in tests)
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  
  // Output directory for generated tests
  outputDir: process.env.OUTPUT_DIR || './tests',
  
  // User stories directory
  storiesDir: process.env.STORIES_DIR || './user-stories',
  
  // Enable verbose logging
  verbose: process.env.VERBOSE === 'true',
  
  // Maximum retries for API calls
  maxRetries: parseInt(process.env.MAX_RETRIES || '3'),
  
  // Timeout for API calls (ms)
  apiTimeout: parseInt(process.env.API_TIMEOUT || '60000'),
};

// Validate required config
export function validateConfig() {
  if (!config.anthropicApiKey) {
    console.error('❌ ANTHROPIC_API_KEY is required. Please set it in your .env file.');
    process.exit(1);
  }
}
