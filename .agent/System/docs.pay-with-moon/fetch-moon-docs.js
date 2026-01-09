#!/usr/bin/env node

/**
 * Moon Pay API Documentation Fetcher (V1)
 * 
 * This script automatically fetches all Moon Pay V1 API documentation from the URLs
 * listed in moon-api-endpoints.json and saves them as .md files
 * in the appropriate folder structure.
 * 
 * Usage: node fetch-moon-docs.js
 * 
 * Features:
 * - Skips existing files to avoid re-downloading
 * - Creates error files for failed fetches (404s, etc.)
 * - Comprehensive logging to fetch-log.txt
 * - Progress indicators and colored console output
 * - Summary table by category
 * - 500ms delay between requests
 */

const fs = require('fs');
const https = require('https');
const path = require('path');

// ANSI color codes for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m'
};

// Statistics tracking
const stats = {
  total: 0,
  success: 0,
  skipped: 0,
  error404: 0,
  otherErrors: 0,
  byCategory: {}
};

// Log file path
const LOG_FILE = path.join(__dirname, 'fetch-log.txt');

// Initialize log file
function initLogFile() {
  const timestamp = new Date().toISOString();
  const header = `
========================================
Moon Pay API V1 Documentation Fetch Log
Started: ${timestamp}
========================================

`;
  fs.writeFileSync(LOG_FILE, header, 'utf8');
}

// Append to log file
function appendLog(message) {
  fs.appendFileSync(LOG_FILE, message + '\n', 'utf8');
}

// Console log with color
function logSuccess(message) {
  console.log(`${colors.green}✅ SUCCESS${colors.reset} ${message}`);
  appendLog(`[✅ SUCCESS] ${message}`);
}

function logSkipped(message) {
  console.log(`${colors.yellow}⏭️  SKIPPED${colors.reset} ${message}`);
  appendLog(`[⏭️ SKIPPED] ${message}`);
}

function logError(message) {
  console.log(`${colors.red}❌ ERROR${colors.reset} ${message}`);
  appendLog(`[❌ ERROR] ${message}`);
}

function logInfo(message) {
  console.log(`${colors.cyan}ℹ️  INFO${colors.reset} ${message}`);
  appendLog(`[ℹ️ INFO] ${message}`);
}

function logWarning(message) {
  console.log(`${colors.yellow}⚠️  WARNING${colors.reset} ${message}`);
  appendLog(`[⚠️ WARNING] ${message}`);
}

// Ensure directory exists
function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    logInfo(`Created directory: ${dirPath}`);
  }
}

// Fetch content from URL using https module
function fetchUrl(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      let data = '';

      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        const redirectUrl = response.headers.location;
        logInfo(`Redirecting to: ${redirectUrl}`);
        return fetchUrl(redirectUrl).then(resolve).catch(reject);
      }

      // Check for non-200 status codes
      if (response.statusCode !== 200) {
        reject({
          statusCode: response.statusCode,
          statusMessage: response.statusMessage
        });
        return;
      }

      response.on('data', (chunk) => {
        data += chunk;
      });

      response.on('end', () => {
        resolve(data);
      });
    }).on('error', (error) => {
      reject(error);
    });
  });
}

// Create error file for failed fetches
function createErrorFile(filePath, endpoint, category, url, errorInfo) {
  const errorContent = `# ERROR: ${errorInfo.statusCode || 'UNKNOWN'}

**Attempted URL:** ${url}
**Date:** ${new Date().toISOString()}
**Error Message:** ${errorInfo.statusMessage || errorInfo.message || 'Unknown error'}

---

**Note:** This endpoint documentation could not be fetched.
Please verify the URL manually.

**Endpoint Details:**
- Name: ${endpoint.name}
- Method: ${endpoint.method}
- Path: ${endpoint.path}
- Category: ${category}
${endpoint.notes ? `- Notes: ${endpoint.notes}` : ''}
`;

  fs.writeFileSync(filePath, errorContent, 'utf8');
}

// Process a single endpoint
async function processEndpoint(endpoint, category, categoryFolder, currentIndex, totalCount) {
  const fileName = `${endpoint.moon_docs_name}.md`;
  const filePath = path.join(categoryFolder, fileName);
  
  const progressIndicator = `${colors.gray}[${currentIndex}/${totalCount}]${colors.reset}`;
  const categoryPath = `${category}/${fileName}`;

  // Check if file already exists
  if (fs.existsSync(filePath)) {
    logSkipped(`${progressIndicator} ${categoryPath} - File already exists`);
    stats.skipped++;
    stats.byCategory[category].skipped++;
    return;
  }

  // Show warning for admin-only endpoints
  if (endpoint.notes && endpoint.notes.includes('Admin')) {
    logWarning(`${progressIndicator} ${endpoint.name} - ${endpoint.notes}`);
  }

  // Try different URL formats for Moon Pay docs
  const urlsToTry = [
    `${endpoint.moon_docs_url}.md`,  // Try with .md first
    endpoint.moon_docs_url,          // Try without extension
    `${endpoint.moon_docs_url}.html` // Try with .html
  ];

  let fetchSuccess = false;
  let lastError = null;

  for (const url of urlsToTry) {
    try {
      logInfo(`${progressIndicator} Fetching ${categoryPath} from ${url}...`);
      const content = await fetchUrl(url);
      
      // Save the file
      fs.writeFileSync(filePath, content, 'utf8');
      logSuccess(`${progressIndicator} ${categoryPath} - HTTP 200`);
      stats.success++;
      stats.byCategory[category].success++;
      fetchSuccess = true;
      break;
    } catch (error) {
      lastError = error;
      // Continue to next URL format
    }
  }

  // If all attempts failed, log error and create error file
  if (!fetchSuccess && lastError) {
    if (lastError.statusCode === 404) {
      logError(`${progressIndicator} 404 - ${categoryPath} - Tried multiple URL formats`);
      createErrorFile(filePath, endpoint, category, endpoint.moon_docs_url, lastError);
      stats.error404++;
      stats.byCategory[category].error404++;
    } else {
      const errorMsg = lastError.statusMessage || lastError.message || 'Unknown error';
      logError(`${progressIndicator} ${lastError.statusCode || 'XXX'} - ${categoryPath} - ${errorMsg}`);
      createErrorFile(filePath, endpoint, category, endpoint.moon_docs_url, lastError);
      stats.otherErrors++;
      stats.byCategory[category].otherErrors++;
    }
  }
}

// Delay function
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Main function
async function main() {
  console.log(`${colors.bright}${colors.cyan}`);
  console.log('========================================');
  console.log('Moon Pay API V1 Documentation Fetcher');
  console.log('========================================');
  console.log(colors.reset);

  // Initialize log file
  initLogFile();

  // Read the JSON file
  const jsonPath = path.join(__dirname, 'moon-api-endpoints.json');
  
  if (!fs.existsSync(jsonPath)) {
    logError(`JSON file not found: ${jsonPath}`);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

  // Count total endpoints
  let totalEndpoints = 0;
  for (const categoryName in data) {
    const category = data[categoryName];
    totalEndpoints += category.endpoints.length;
    
    // Initialize category stats
    stats.byCategory[categoryName] = {
      total: category.endpoints.length,
      success: 0,
      skipped: 0,
      error404: 0,
      otherErrors: 0
    };
  }

  stats.total = totalEndpoints;
  logInfo(`Found ${totalEndpoints} endpoints across ${Object.keys(data).length} categories`);
  console.log('');

  let currentIndex = 0;

  // Process each category
  for (const categoryName in data) {
    const category = data[categoryName];
    const categoryFolder = path.join(__dirname, category.moon_docs_category);
    
    // Ensure category folder exists
    ensureDirectoryExists(categoryFolder);
    
    console.log(`\n${colors.bright}Category: ${categoryName}${colors.reset}`);
    console.log(`${colors.gray}Folder: ${category.moon_docs_category}${colors.reset}`);
    console.log(`${colors.gray}Endpoints: ${category.endpoints.length}${colors.reset}\n`);

    // Process each endpoint in the category
    for (const endpoint of category.endpoints) {
      currentIndex++;
      await processEndpoint(endpoint, categoryName, categoryFolder, currentIndex, totalEndpoints);
      
      // Add delay between requests (except for the last one)
      if (currentIndex < totalEndpoints) {
        await delay(500);
      }
    }
  }

  // Print summary
  printSummary();
}

// Print summary table
function printSummary() {
  console.log('\n\n');
  console.log(`${colors.bright}${colors.cyan}========================================`);
  console.log('SUMMARY');
  console.log(`========================================${colors.reset}\n`);

  console.log(`${colors.bright}Overall Statistics:${colors.reset}`);
  console.log(`  Total endpoints processed: ${stats.total}`);
  console.log(`  ${colors.green}✅ Successfully downloaded: ${stats.success}${colors.reset}`);
  console.log(`  ${colors.yellow}⏭️  Skipped (already existed): ${stats.skipped}${colors.reset}`);
  console.log(`  ${colors.red}❌ Errors (404s): ${stats.error404}${colors.reset}`);
  console.log(`  ${colors.red}❌ Other errors: ${stats.otherErrors}${colors.reset}`);

  console.log(`\n${colors.bright}Breakdown by Category:${colors.reset}\n`);
  
  // Create table header
  console.log('┌─────────────────────────────────┬───────┬─────────┬─────────┬────────┬────────┐');
  console.log('│ Category                        │ Total │ Success │ Skipped │ 404s   │ Errors │');
  console.log('├─────────────────────────────────┼───────┼─────────┼─────────┼────────┼────────┤');

  // Print each category row
  for (const categoryName in stats.byCategory) {
    const cat = stats.byCategory[categoryName];
    const name = categoryName.padEnd(31);
    const total = String(cat.total).padStart(5);
    const success = String(cat.success).padStart(7);
    const skipped = String(cat.skipped).padStart(7);
    const error404 = String(cat.error404).padStart(6);
    const otherErrors = String(cat.otherErrors).padStart(6);
    
    console.log(`│ ${name} │ ${total} │ ${success} │ ${skipped} │ ${error404} │ ${otherErrors} │`);
  }

  console.log('└─────────────────────────────────┴───────┴─────────┴─────────┴────────┴────────┘');

  // Write summary to log file
  appendLog('\n========================================');
  appendLog('SUMMARY');
  appendLog('========================================\n');
  appendLog(`Total endpoints processed: ${stats.total}`);
  appendLog(`Successfully downloaded: ${stats.success}`);
  appendLog(`Skipped (already existed): ${stats.skipped}`);
  appendLog(`Errors (404s): ${stats.error404}`);
  appendLog(`Other errors: ${stats.otherErrors}`);
  appendLog('\nBreakdown by Category:\n');
  
  for (const categoryName in stats.byCategory) {
    const cat = stats.byCategory[categoryName];
    appendLog(`${categoryName}:`);
    appendLog(`  Total: ${cat.total}, Success: ${cat.success}, Skipped: ${cat.skipped}, 404s: ${cat.error404}, Other Errors: ${cat.otherErrors}`);
  }

  appendLog('\n========================================');
  appendLog(`Completed: ${new Date().toISOString()}`);
  appendLog('========================================');

  console.log(`\n${colors.cyan}📄 Full log saved to: ${LOG_FILE}${colors.reset}\n`);
}

// Run the script
main().catch((error) => {
  console.error(`${colors.red}Fatal error:${colors.reset}`, error);
  appendLog(`\n[FATAL ERROR] ${error.message}`);
  process.exit(1);
});

