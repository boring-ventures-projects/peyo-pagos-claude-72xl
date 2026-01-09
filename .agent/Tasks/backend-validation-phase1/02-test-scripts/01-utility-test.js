#!/usr/bin/env node

/**
 * Category 1: Utility Endpoints Test
 * Tests health check endpoint
 */

const {
  logSection,
  testEndpoint,
  validateStandardResponse,
  printSummary,
} = require('./utils');

async function runTests() {
  logSection('Category 1: Utility Endpoints');

  // Test 1: GET /api/v1/health
  await testEndpoint({
    name: 'Health check - Basic connectivity',
    method: 'GET',
    path: '/health',
    expectedStatus: 200,
    skipAuth: true, // Public endpoint
    validateResponse: (data) => {
      // Validate standard response format
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      // Validate health-specific fields
      const { data: healthData } = data;

      if (!healthData.status) {
        return { valid: false, error: 'Missing status field' };
      }

      const validStatuses = ['healthy', 'degraded', 'unhealthy'];
      if (!validStatuses.includes(healthData.status)) {
        return { valid: false, error: `Invalid status: ${healthData.status}` };
      }

      if (!healthData.database) {
        return { valid: false, error: 'Missing database field' };
      }

      const validConnections = ['connected', 'disconnected'];
      if (!validConnections.includes(healthData.database)) {
        return { valid: false, error: `Invalid database status: ${healthData.database}` };
      }

      if (!healthData.bridge) {
        return { valid: false, error: 'Missing bridge field' };
      }

      if (!validConnections.includes(healthData.bridge)) {
        return { valid: false, error: `Invalid bridge status: ${healthData.bridge}` };
      }

      if (!healthData.moon) {
        return { valid: false, error: 'Missing moon field' };
      }

      if (!validConnections.includes(healthData.moon)) {
        return { valid: false, error: `Invalid moon status: ${healthData.moon}` };
      }

      if (!healthData.timestamp) {
        return { valid: false, error: 'Missing timestamp field' };
      }

      // Validate timestamp is ISO8601
      const timestampDate = new Date(healthData.timestamp);
      if (isNaN(timestampDate.getTime())) {
        return { valid: false, error: 'Invalid timestamp format (not ISO8601)' };
      }

      if (typeof healthData.responseTime !== 'number') {
        return { valid: false, error: 'responseTime must be a number' };
      }

      if (healthData.responseTime < 0) {
        return { valid: false, error: 'responseTime cannot be negative' };
      }

      return { valid: true };
    },
  });

  // Test 2: Verify database is connected
  await testEndpoint({
    name: 'Health check - Database connectivity',
    method: 'GET',
    path: '/health',
    expectedStatus: 200,
    skipAuth: true,
    validateResponse: (data) => {
      if (!data.success) {
        return { valid: false, error: 'Health check returned success=false' };
      }

      if (data.data.database !== 'connected') {
        return { valid: false, error: `Database not connected: ${data.data.database}` };
      }

      return { valid: true };
    },
  });

  // Test 3: Verify response time is reasonable
  await testEndpoint({
    name: 'Health check - Response time < 5s',
    method: 'GET',
    path: '/health',
    expectedStatus: 200,
    skipAuth: true,
    validateResponse: (data) => {
      if (!data.success) {
        return { valid: false, error: 'Health check returned success=false' };
      }

      const maxResponseTime = 5000; // 5 seconds
      if (data.data.responseTime > maxResponseTime) {
        return {
          valid: false,
          error: `Response time too high: ${data.data.responseTime}ms (max: ${maxResponseTime}ms)`
        };
      }

      return { valid: true };
    },
  });

  printSummary('Category 1: Utility');
}

// Run tests
runTests().catch(error => {
  console.error('Test execution failed:', error);
  process.exit(1);
});
