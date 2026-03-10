import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { readFile, readdir } from 'fs/promises';
import { join, basename } from 'path';
import { TestGeneratorAgent } from './agent.js';
import { config } from './config.js';

const program = new Command();

program
  .name('playwright-test-generator')
  .description('AI Agent that generates Playwright tests from user stories')
  .version('1.0.0');

program
  .command('generate')
  .description('Generate Playwright test from a user story file')
  .argument('<story-file>', 'Path to user story file (markdown or text)')
  .option('-o, --output <path>', 'Output path for generated test', './tests')
  .option('-v, --verbose', 'Show detailed output', false)
  .action(async (storyFile, options) => {
    const spinner = ora('Reading user story...').start();
    
    try {
      const storyContent = await readFile(storyFile, 'utf-8');
      spinner.text = 'Analyzing user story with AI agent...';
      
      const agent = new TestGeneratorAgent(config);
      const testCode = await agent.generateTest(storyContent, {
        verbose: options.verbose,
        onProgress: (message) => {
          spinner.text = message;
        }
      });
      
      const outputFileName = basename(storyFile, '.md').replace(/\s+/g, '-') + '.spec.ts';
      const outputPath = join(options.output, outputFileName);
      
      await agent.saveTest(testCode, outputPath);
      
      spinner.succeed(chalk.green(`Test generated successfully: ${outputPath}`));
      
      console.log('\n' + chalk.cyan('Generated test preview:'));
      console.log(chalk.gray('─'.repeat(50)));
      console.log(testCode.slice(0, 500) + (testCode.length > 500 ? '\n...' : ''));
      console.log(chalk.gray('─'.repeat(50)));
      
    } catch (error) {
      spinner.fail(chalk.red('Failed to generate test'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('batch')
  .description('Generate tests for all user stories in a directory')
  .argument('[directory]', 'Directory containing user story files', './user-stories')
  .option('-o, --output <path>', 'Output path for generated tests', './tests')
  .action(async (directory, options) => {
    const spinner = ora('Scanning for user stories...').start();
    
    try {
      const files = await readdir(directory);
      const storyFiles = files.filter(f => f.endsWith('.md') || f.endsWith('.txt'));
      
      if (storyFiles.length === 0) {
        spinner.warn(chalk.yellow('No user story files found'));
        return;
      }
      
      spinner.succeed(`Found ${storyFiles.length} user stories`);
      
      const agent = new TestGeneratorAgent(config);
      
      for (const file of storyFiles) {
        const storySpinner = ora(`Processing: ${file}`).start();
        
        try {
          const storyPath = join(directory, file);
          const storyContent = await readFile(storyPath, 'utf-8');
          
          const testCode = await agent.generateTest(storyContent);
          
          const outputFileName = basename(file, '.md').replace(/\s+/g, '-') + '.spec.ts';
          const outputPath = join(options.output, outputFileName);
          
          await agent.saveTest(testCode, outputPath);
          
          storySpinner.succeed(chalk.green(`Generated: ${outputFileName}`));
        } catch (error) {
          storySpinner.fail(chalk.red(`Failed: ${file} - ${error.message}`));
        }
      }
      
      console.log(chalk.cyan('\nBatch generation complete!'));
      
    } catch (error) {
      spinner.fail(chalk.red('Failed to process directory'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program
  .command('interactive')
  .description('Interactive mode - enter user story directly')
  .option('-o, --output <path>', 'Output path for generated test', './tests')
  .action(async (options) => {
    console.log(chalk.cyan('🤖 Playwright Test Generator - Interactive Mode'));
    console.log(chalk.gray('Enter your user story (press Ctrl+D when done):\n'));
    
    let storyContent = '';
    
    process.stdin.setEncoding('utf8');
    
    for await (const chunk of process.stdin) {
      storyContent += chunk;
    }
    
    if (!storyContent.trim()) {
      console.error(chalk.red('No user story provided'));
      process.exit(1);
    }
    
    const spinner = ora('Generating test with AI agent...').start();
    
    try {
      const agent = new TestGeneratorAgent(config);
      const testCode = await agent.generateTest(storyContent);
      
      const timestamp = Date.now();
      const outputPath = join(options.output, `test-${timestamp}.spec.ts`);
      
      await agent.saveTest(testCode, outputPath);
      
      spinner.succeed(chalk.green(`Test generated: ${outputPath}`));
      
      console.log('\n' + chalk.cyan('Generated test:'));
      console.log(chalk.gray('─'.repeat(50)));
      console.log(testCode);
      console.log(chalk.gray('─'.repeat(50)));
      
    } catch (error) {
      spinner.fail(chalk.red('Failed to generate test'));
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

program.parse();
