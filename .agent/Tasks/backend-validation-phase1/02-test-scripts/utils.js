#!/usr/bin/env node

/**
 * Shared utilities for backend API testing
 * Used across all category test scripts
 */

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api/v1';

// ANSI color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
};

// Test statistics
let stats = {
  total: 0,
  passed: 0,
  failed: 0,
  skipped: 0,
  startTime: Date.now(),
};

const failures = [];

/**
 * Log with color and prefix
 */
function log(color, prefix, message) {
  console.log(`${color}${colors.bright}[${prefix}]${colors.reset} ${message}`);
}

function logSuccess(message) {
  log(colors.green, '✓ PASS', message);
}

function logError(message) {
  log(colors.red, '✗ FAIL', message);
}

function logInfo(message) {
  log(colors.blue, 'INFO', message);
}

function logWarn(message) {
  log(colors.yellow, 'WARN', message);
}

function logSkip(message) {
  log(colors.dim, 'SKIP', message);
}

function logSection(title) {
  console.log(`\n${colors.cyan}${colors.bright}${'='.repeat(60)}${colors.reset}`);
  console.log(`${colors.cyan}${colors.bright}  ${title}${colors.reset}`);
  console.log(`${colors.cyan}${colors.bright}${'='.repeat(60)}${colors.reset}\n`);
}

/**
 * Make HTTP request to API
 */
async function makeRequest(method, path, options = {}) {
  const { data, headers = {}, authToken, expectedStatus, skipAuth = false } = options;

  const url = `${BASE_URL}${path}`;
  const requestOptions = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
  };

  // Add authorization header if token provided
  if (authToken && !skipAuth) {
    requestOptions.headers['Authorization'] = `Bearer ${authToken}`;
  }

  // Add body for POST/PUT/PATCH requests
  if (data && ['POST', 'PUT', 'PATCH'].includes(method)) {
    requestOptions.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, requestOptions);
    const contentType = response.headers.get('content-type');

    let responseData;
    if (contentType && contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    return {
      status: response.status,
      ok: response.ok,
      data: responseData,
      headers: Object.fromEntries(response.headers.entries()),
    };
  } catch (error) {
    return {
      status: 0,
      ok: false,
      error: error.message,
      data: null,
    };
  }
}

/**
 * Test a single endpoint
 */
async function testEndpoint(config) {
  const {
    name,
    method,
    path,
    data,
    expectedStatus = 200,
    authToken,
    skipAuth = false,
    validateResponse,
    skip = false,
  } = config;

  stats.total++;

  if (skip) {
    stats.skipped++;
    logSkip(`${name}`);
    return { passed: false, skipped: true };
  }

  logInfo(`Testing: ${name}`);
  logInfo(`  ${method} ${path}`);

  const response = await makeRequest(method, path, {
    data,
    authToken,
    expectedStatus,
    skipAuth,
  });

  // Check HTTP status
  const statusMatches = response.status === expectedStatus;
  if (!statusMatches) {
    stats.failed++;
    logError(`Status code mismatch: expected ${expectedStatus}, got ${response.status}`);
    if (response.data) {
      console.log(`  Response:`, JSON.stringify(response.data, null, 2));
    }
    failures.push({
      test: name,
      endpoint: `${method} ${path}`,
      expected: expectedStatus,
      actual: response.status,
      response: response.data,
    });
    return { passed: false, response };
  }

  // Validate response structure if validator provided
  if (validateResponse) {
    try {
      const validationResult = validateResponse(response.data);
      if (!validationResult.valid) {
        stats.failed++;
        logError(`Response validation failed: ${validationResult.error}`);
        failures.push({
          test: name,
          endpoint: `${method} ${path}`,
          error: 'Response validation failed',
          details: validationResult.error,
        });
        return { passed: false, response };
      }
    } catch (error) {
      stats.failed++;
      logError(`Response validator threw error: ${error.message}`);
      failures.push({
        test: name,
        endpoint: `${method} ${path}`,
        error: 'Validator error',
        details: error.message,
      });
      return { passed: false, response };
    }
  }

  stats.passed++;
  logSuccess(`${name}`);
  return { passed: true, response };
}

/**
 * Validate standard API response format
 */
function validateStandardResponse(data) {
  if (typeof data !== 'object' || data === null) {
    return { valid: false, error: 'Response is not an object' };
  }

  if (!('success' in data)) {
    return { valid: false, error: 'Missing "success" field' };
  }

  if (typeof data.success !== 'boolean') {
    return { valid: false, error: '"success" field must be boolean' };
  }

  // If success is true, should have data field
  if (data.success && !('data' in data)) {
    return { valid: false, error: 'Success response missing "data" field' };
  }

  // If success is false, should have error field
  if (!data.success && !('error' in data)) {
    return { valid: false, error: 'Error response missing "error" field' };
  }

  return { valid: true };
}

/**
 * Validate error response format
 */
function validateErrorResponse(data) {
  const baseValidation = validateStandardResponse(data);
  if (!baseValidation.valid) return baseValidation;

  if (data.success !== false) {
    return { valid: false, error: 'Error response should have success=false' };
  }

  if (!data.error || typeof data.error !== 'object') {
    return { valid: false, error: 'Error response must have error object' };
  }

  if (!data.error.message || typeof data.error.message !== 'string') {
    return { valid: false, error: 'Error object must have message string' };
  }

  return { valid: true };
}

/**
 * Print final test summary
 */
function printSummary(categoryName) {
  const duration = ((Date.now() - stats.startTime) / 1000).toFixed(2);
  const passRate = stats.total > 0 ? ((stats.passed / stats.total) * 100).toFixed(1) : 0;

  console.log(`\n${colors.cyan}${colors.bright}${'='.repeat(60)}${colors.reset}`);
  console.log(`${colors.cyan}${colors.bright}  ${categoryName} - Test Summary${colors.reset}`);
  console.log(`${colors.cyan}${colors.bright}${'='.repeat(60)}${colors.reset}\n`);

  console.log(`  ${colors.bright}Total Tests:${colors.reset}    ${stats.total}`);
  console.log(`  ${colors.green}${colors.bright}Passed:${colors.reset}         ${stats.passed}`);
  console.log(`  ${colors.red}${colors.bright}Failed:${colors.reset}         ${stats.failed}`);
  console.log(`  ${colors.dim}Skipped:${colors.reset}        ${stats.skipped}`);
  console.log(`  ${colors.bright}Pass Rate:${colors.reset}      ${passRate}%`);
  console.log(`  ${colors.bright}Duration:${colors.reset}       ${duration}s\n`);

  if (failures.length > 0) {
    console.log(`${colors.red}${colors.bright}Failed Tests:${colors.reset}\n`);
    failures.forEach((failure, index) => {
      console.log(`  ${index + 1}. ${failure.test}`);
      console.log(`     ${colors.dim}${failure.endpoint}${colors.reset}`);
      if (failure.expected) {
        console.log(`     Expected: ${failure.expected}, Got: ${failure.actual}`);
      }
      if (failure.error) {
        console.log(`     Error: ${failure.error}`);
      }
      if (failure.details) {
        console.log(`     Details: ${failure.details}`);
      }
      console.log();
    });
  }

  console.log(`${colors.cyan}${colors.bright}${'='.repeat(60)}${colors.reset}\n`);

  // Exit with appropriate code
  if (stats.failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

/**
 * Generate unique test email
 */
function generateTestEmail(prefix = 'test') {
  const timestamp = Date.now();
  return `${prefix}-${timestamp}@peyopagos-test.com`;
}

/**
 * Generate random string
 */
function generateRandomString(length = 10) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Sleep utility
 */
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

module.exports = {
  BASE_URL,
  colors,
  log,
  logSuccess,
  logError,
  logInfo,
  logWarn,
  logSkip,
  logSection,
  makeRequest,
  testEndpoint,
  validateStandardResponse,
  validateErrorResponse,
  printSummary,
  generateTestEmail,
  generateRandomString,
  sleep,
  stats,
  failures,
};
