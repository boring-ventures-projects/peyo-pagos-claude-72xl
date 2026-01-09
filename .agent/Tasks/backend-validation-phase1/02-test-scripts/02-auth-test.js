#!/usr/bin/env node

/**
 * Category 2: Authentication Endpoints Test
 * Tests complete auth flow: register → login → refresh → logout
 */

const {
  logSection,
  testEndpoint,
  validateStandardResponse,
  generateTestEmail,
  printSummary,
} = require('./utils');

// Test user credentials (generated)
const TEST_USER = {
  email: generateTestEmail('auth'),
  password: 'TestPass123!@#',
  firstName: 'Test',
  lastName: 'User',
  phone: '+1234567890',
};

let tokens = {
  access: null,
  refresh: null,
};

let userId = null;

async function runTests() {
  logSection('Category 2: Authentication Endpoints');

  // Test 1: POST /api/v1/auth/register
  const registerResult = await testEndpoint({
    name: 'Register new user',
    method: 'POST',
    path: '/auth/register',
    data: TEST_USER,
    expectedStatus: 201,
    skipAuth: true,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: userData } = data;

      if (!userData.userId) {
        return { valid: false, error: 'Missing userId' };
      }

      if (!userData.profileId) {
        return { valid: false, error: 'Missing profileId' };
      }

      if (!userData.accessToken) {
        return { valid: false, error: 'Missing accessToken' };
      }

      if (!userData.refreshToken) {
        return { valid: false, error: 'Missing refreshToken' };
      }

      if (userData.email !== TEST_USER.email) {
        return { valid: false, error: 'Email mismatch' };
      }

      // Store tokens for subsequent tests
      tokens.access = userData.accessToken;
      tokens.refresh = userData.refreshToken;
      userId = userData.userId;

      return { valid: true };
    },
  });

  if (!registerResult.passed) {
    console.error('❌ Registration failed - cannot continue with other tests');
    printSummary('Category 2: Authentication');
    return;
  }

  // Test 2: POST /api/v1/auth/login
  await testEndpoint({
    name: 'Login with credentials',
    method: 'POST',
    path: '/auth/login',
    data: {
      email: TEST_USER.email,
      password: TEST_USER.password,
    },
    expectedStatus: 200,
    skipAuth: true,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: userData } = data;

      if (!userData.accessToken) {
        return { valid: false, error: 'Missing accessToken' };
      }

      if (!userData.refreshToken) {
        return { valid: false, error: 'Missing refreshToken' };
      }

      if (userData.email !== TEST_USER.email) {
        return { valid: false, error: 'Email mismatch' };
      }

      // Update tokens
      tokens.access = userData.accessToken;
      tokens.refresh = userData.refreshToken;

      return { valid: true };
    },
  });

  // Test 3: POST /api/v1/auth/forgot-password
  await testEndpoint({
    name: 'Forgot password - Security compliant',
    method: 'POST',
    path: '/auth/forgot-password',
    data: {
      email: TEST_USER.email,
    },
    expectedStatus: 200,
    skipAuth: true,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: resetData } = data;

      // Should return generic message (security)
      if (!resetData.message) {
        return { valid: false, error: 'Missing message' };
      }

      if (!resetData.message.includes('If an account')) {
        return { valid: false, error: 'Message should be generic for security' };
      }

      return { valid: true };
    },
  });

  // Test 4: POST /api/v1/auth/refresh
  await testEndpoint({
    name: 'Refresh access token',
    method: 'POST',
    path: '/auth/refresh',
    data: {
      refreshToken: tokens.refresh,
    },
    expectedStatus: 200,
    skipAuth: true,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: tokenData } = data;

      if (!tokenData.accessToken) {
        return { valid: false, error: 'Missing new accessToken' };
      }

      if (!tokenData.refreshToken) {
        return { valid: false, error: 'Missing new refreshToken' };
      }

      // Update tokens
      tokens.access = tokenData.accessToken;
      tokens.refresh = tokenData.refreshToken;

      return { valid: true };
    },
  });

  // Test 5: POST /api/v1/auth/logout
  await testEndpoint({
    name: 'Logout user',
    method: 'POST',
    path: '/auth/logout',
    expectedStatus: 200,
    authToken: tokens.access,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: logoutData } = data;

      if (!logoutData.message) {
        return { valid: false, error: 'Missing logout message' };
      }

      if (logoutData.userId !== userId) {
        return { valid: false, error: 'UserId mismatch' };
      }

      return { valid: true };
    },
  });

  // Test 6: POST /api/v1/auth/verify-otp (SKIPPED - requires OTP setup)
  await testEndpoint({
    name: 'Verify OTP - SKIPPED (requires OTP configuration)',
    method: 'POST',
    path: '/auth/verify-otp',
    data: {
      email: TEST_USER.email,
      otp: '123456',
    },
    expectedStatus: 401, // Expected to fail without valid OTP
    skipAuth: true,
    skip: true, // Skip this test
  });

  printSummary('Category 2: Authentication');
}

// Run tests
runTests().catch(error => {
  console.error('Test execution failed:', error);
  process.exit(1);
});
