#!/usr/bin/env node

/**
 * E2E Test: Complete User Flow
 *
 * Tests the entire user journey through the Peyo Pagos platform:
 * 1. User Registration
 * 2. User Login
 * 3. Complete KYC Flow (7 steps)
 * 4. Bridge Customer Creation
 * 5. Wallet Creation
 * 6. Virtual Account Creation
 * 7. Card Creation (Moon)
 * 8. Transfer Creation
 *
 * This test validates that all critical endpoints work together
 * and that the mobile app's core flows are fully supported by the backend.
 */

const {
  logSection,
  testEndpoint,
  validateStandardResponse,
  generateTestEmail,
  printSummary,
  log,
  logSuccess,
  logError,
} = require('./utils');

// Test data
const TEST_USER = {
  email: generateTestEmail('e2e'),
  password: 'E2eTest123!@#',
  firstName: 'End',
  lastName: 'ToEnd',
  phone: '+595981234567',
};

let tokens = {
  access: null,
  refresh: null,
};

let userData = {
  userId: null,
  profileId: null,
  kycProfileId: null,
  bridgeCustomerId: null,
  walletId: null,
  cardId: null,
  transferId: null,
};

/**
 * Step 1: User Registration
 */
async function testRegistration() {
  logSection('Step 1: User Registration');

  const result = await testEndpoint({
    name: 'Register new user',
    method: 'POST',
    path: '/auth/register',
    data: TEST_USER,
    expectedStatus: 201,
    skipAuth: true,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: user } = data;

      if (!user.userId || !user.profileId || !user.accessToken || !user.refreshToken) {
        return { valid: false, error: 'Missing required fields' };
      }

      // Store tokens and IDs
      tokens.access = user.accessToken;
      tokens.refresh = user.refreshToken;
      userData.userId = user.userId;
      userData.profileId = user.profileId;
      userData.kycProfileId = user.kycProfileId;

      return { valid: true };
    },
  });

  if (!result.passed) {
    logError('❌ Registration failed - cannot continue');
    return false;
  }

  logSuccess(`✅ User created: ${userData.userId}`);
  return true;
}

/**
 * Step 2: User Login
 */
async function testLogin() {
  logSection('Step 2: User Login');

  const result = await testEndpoint({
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

      const { data: user } = data;

      if (!user.accessToken || !user.refreshToken) {
        return { valid: false, error: 'Missing tokens' };
      }

      // Update tokens
      tokens.access = user.accessToken;
      tokens.refresh = user.refreshToken;

      return { valid: true };
    },
  });

  if (!result.passed) {
    logError('❌ Login failed - cannot continue');
    return false;
  }

  logSuccess('✅ Login successful');
  return true;
}

/**
 * Step 3: Complete KYC Flow (7 steps)
 */
async function testKYCFlow() {
  logSection('Step 3: Complete KYC Flow (7 steps)');

  // Step 1: Personal Information
  log('Step 3.1: Personal Information');
  let result = await testEndpoint({
    name: 'KYC Step 1: Personal Info',
    method: 'POST',
    path: '/users/kyc/step1',
    data: {
      firstName: TEST_USER.firstName,
      lastName: TEST_USER.lastName,
      dateOfBirth: '1990-01-15',
      nationality: 'PY',
    },
    authToken: tokens.access,
    expectedStatus: 200,
  });

  if (!result.passed) return false;

  // Step 2: Address Information
  log('Step 3.2: Address Information');
  result = await testEndpoint({
    name: 'KYC Step 2: Address',
    method: 'POST',
    path: '/users/kyc/step2',
    data: {
      street: 'Av. España 1234',
      city: 'Asunción',
      state: 'Asunción',
      postalCode: '1234',
      country: 'PY',
    },
    authToken: tokens.access,
    expectedStatus: 200,
  });

  if (!result.passed) return false;

  // Step 3: Tax Information
  log('Step 3.3: Tax Information');
  result = await testEndpoint({
    name: 'KYC Step 3: Tax Info',
    method: 'POST',
    path: '/users/kyc/step3',
    data: {
      taxId: '12345678-9',
      taxCountry: 'PY',
    },
    authToken: tokens.access,
    expectedStatus: 200,
  });

  if (!result.passed) return false;

  // Step 4: Employment Information
  log('Step 3.4: Employment Information');
  result = await testEndpoint({
    name: 'KYC Step 4: Employment',
    method: 'POST',
    path: '/users/kyc/step4',
    data: {
      employmentStatus: 'employed',
      occupation: 'Software Engineer',
      employer: 'Tech Company',
    },
    authToken: tokens.access,
    expectedStatus: 200,
  });

  if (!result.passed) return false;

  // Step 5: Document Upload (ID Front)
  log('Step 3.5: Document Upload - ID Front');
  result = await testEndpoint({
    name: 'KYC Step 5: ID Front',
    method: 'POST',
    path: '/users/kyc/step5',
    data: {
      documentType: 'national_id',
      documentSide: 'front',
      documentUrl: 'https://example.com/id-front.jpg',
    },
    authToken: tokens.access,
    expectedStatus: 200,
  });

  if (!result.passed) return false;

  // Step 6: Document Upload (ID Back)
  log('Step 3.6: Document Upload - ID Back');
  result = await testEndpoint({
    name: 'KYC Step 6: ID Back',
    method: 'POST',
    path: '/users/kyc/step6',
    data: {
      documentType: 'national_id',
      documentSide: 'back',
      documentUrl: 'https://example.com/id-back.jpg',
    },
    authToken: tokens.access,
    expectedStatus: 200,
  });

  if (!result.passed) return false;

  // Step 7: Selfie Upload
  log('Step 3.7: Selfie Upload');
  result = await testEndpoint({
    name: 'KYC Step 7: Selfie',
    method: 'POST',
    path: '/users/kyc/step7',
    data: {
      documentType: 'selfie',
      documentUrl: 'https://example.com/selfie.jpg',
    },
    authToken: tokens.access,
    expectedStatus: 200,
  });

  if (!result.passed) return false;

  logSuccess('✅ KYC flow completed (7/7 steps)');
  return true;
}

/**
 * Step 4: Create Bridge Customer
 */
async function testBridgeCustomer() {
  logSection('Step 4: Create Bridge Customer');

  const result = await testEndpoint({
    name: 'Create Bridge customer',
    method: 'POST',
    path: '/bridge/customers',
    data: {
      type: 'individual',
      email: TEST_USER.email,
      full_name: `${TEST_USER.firstName} ${TEST_USER.lastName}`,
    },
    authToken: tokens.access,
    expectedStatus: 201,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: customer } = data;

      if (!customer.id) {
        return { valid: false, error: 'Missing customer ID' };
      }

      userData.bridgeCustomerId = customer.id;
      return { valid: true };
    },
  });

  if (!result.passed) {
    logError('❌ Bridge customer creation failed');
    return false;
  }

  logSuccess(`✅ Bridge customer created: ${userData.bridgeCustomerId}`);
  return true;
}

/**
 * Step 5: Create Wallet
 */
async function testWalletCreation() {
  logSection('Step 5: Create Wallet');

  const result = await testEndpoint({
    name: 'Create USDC wallet',
    method: 'POST',
    path: '/wallets',
    data: {
      currency: 'usdc',
      network: 'polygon',
    },
    authToken: tokens.access,
    expectedStatus: 201,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: wallet } = data;

      if (!wallet.id || !wallet.address) {
        return { valid: false, error: 'Missing wallet data' };
      }

      userData.walletId = wallet.id;
      return { valid: true };
    },
  });

  if (!result.passed) {
    logError('❌ Wallet creation failed');
    return false;
  }

  logSuccess(`✅ Wallet created: ${userData.walletId}`);
  return true;
}

/**
 * Step 6: Create Virtual Account
 */
async function testVirtualAccount() {
  logSection('Step 6: Create Virtual Account');

  const result = await testEndpoint({
    name: 'Create USD virtual account',
    method: 'POST',
    path: '/virtual-accounts',
    data: {
      currency: 'usd',
      account_type: 'checking',
    },
    authToken: tokens.access,
    expectedStatus: 201,
  });

  if (!result.passed) {
    logError('❌ Virtual account creation failed');
    return false;
  }

  logSuccess('✅ Virtual account created');
  return true;
}

/**
 * Step 7: Create Card (Moon)
 */
async function testCardCreation() {
  logSection('Step 7: Create Card (Moon)');

  const result = await testEndpoint({
    name: 'Create virtual card',
    method: 'POST',
    path: '/cards',
    data: {
      card_type: 'virtual',
      brand: 'visa',
      amount: 100,
    },
    authToken: tokens.access,
    expectedStatus: 201,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: card } = data;

      if (!card.id) {
        return { valid: false, error: 'Missing card ID' };
      }

      userData.cardId = card.id;
      return { valid: true };
    },
  });

  if (!result.passed) {
    logError('❌ Card creation failed');
    return false;
  }

  logSuccess(`✅ Card created: ${userData.cardId}`);
  return true;
}

/**
 * Step 8: Create Transfer
 */
async function testTransfer() {
  logSection('Step 8: Create Transfer');

  const result = await testEndpoint({
    name: 'Create crypto transfer',
    method: 'POST',
    path: '/transfers',
    data: {
      source_currency: 'usdc',
      destination_currency: 'usd',
      amount: '10.00',
      destination_account_id: userData.walletId,
    },
    authToken: tokens.access,
    expectedStatus: 201,
    validateResponse: (data) => {
      const standardValidation = validateStandardResponse(data);
      if (!standardValidation.valid) return standardValidation;

      const { data: transfer } = data;

      if (!transfer.id) {
        return { valid: false, error: 'Missing transfer ID' };
      }

      userData.transferId = transfer.id;
      return { valid: true };
    },
  });

  if (!result.passed) {
    logError('❌ Transfer creation failed');
    return false;
  }

  logSuccess(`✅ Transfer created: ${userData.transferId}`);
  return true;
}

/**
 * Main E2E Test Flow
 */
async function runE2ETest() {
  logSection('🚀 E2E Test: Complete User Flow');
  log('Testing the full user journey through Peyo Pagos backend\n');

  const steps = [
    { name: 'Registration', fn: testRegistration },
    { name: 'Login', fn: testLogin },
    { name: 'KYC Flow', fn: testKYCFlow },
    { name: 'Bridge Customer', fn: testBridgeCustomer },
    { name: 'Wallet Creation', fn: testWalletCreation },
    { name: 'Virtual Account', fn: testVirtualAccount },
    { name: 'Card Creation', fn: testCardCreation },
    { name: 'Transfer', fn: testTransfer },
  ];

  let stepsPassed = 0;
  let currentStep = 1;

  for (const step of steps) {
    log(`\n--- Step ${currentStep}/${steps.length}: ${step.name} ---`);
    const passed = await step.fn();

    if (passed) {
      stepsPassed++;
      currentStep++;
    } else {
      logError(`\n❌ E2E Test FAILED at step ${currentStep}: ${step.name}`);
      logError('Cannot continue with remaining steps.\n');
      break;
    }
  }

  // Summary
  logSection('E2E Test Summary');
  log(`Steps completed: ${stepsPassed}/${steps.length}`);
  log(`Pass rate: ${Math.round((stepsPassed / steps.length) * 100)}%\n`);

  if (stepsPassed === steps.length) {
    logSuccess('✅ E2E TEST PASSED - All steps completed successfully!\n');
    log('User Data:');
    log(JSON.stringify(userData, null, 2));
    log('\nBackend is ready for production! 🚀');
  } else {
    logError('❌ E2E TEST FAILED - Some steps did not complete.\n');
    log('Completed user data:');
    log(JSON.stringify(userData, null, 2));
  }

  printSummary('E2E Full Flow Test');
}

// Run the E2E test
runE2ETest().catch(error => {
  console.error('E2E test execution failed:', error);
  process.exit(1);
});
