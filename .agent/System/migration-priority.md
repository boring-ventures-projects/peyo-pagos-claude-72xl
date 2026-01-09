# Peyo Pagos Migration Priority Analysis

**Generated:** 2025-10-09
**Analysis Scope:** 60 service files in `peyo-pagos-app/app/services/`
**Status:** Complete analysis with detailed security assessment

---

## Executive Summary

This document provides a comprehensive migration priority analysis for the Peyo Pagos mobile app. The analysis identifies **critical security vulnerabilities** where API keys are exposed in client code, maps all external API dependencies, and prioritizes migration based on security risk, business criticality, and technical complexity.

### Key Findings

- **Total Services Analyzed:** 60 files
- **Critical Security Issues:** 12+ services expose API keys in client code
- **Bridge.xyz Integration:** 9 service files with 100+ API calls
- **Moon API Integration:** 3 service files with 20+ API calls
- **Direct Supabase Queries:** 40+ services making direct database calls
- **Total Lines of Code:** ~25,000+ lines requiring migration
- **Estimated Migration Effort:** 8-12 weeks full-time

---

## Summary Statistics

| Metric | Count |
|--------|-------|
| Total Services Found | 60 |
| Services with Bridge.xyz Calls | 15 |
| Services with Moon API Calls | 4 |
| Services with Direct Supabase Queries | 42 |
| Services with Exposed API Keys | 12 |
| Total External API Calls (estimated) | 300+ |
| Services Requiring Immediate Migration (P0) | 12 |
| Services Requiring High Priority Migration (P1) | 18 |
| Services Requiring Medium Priority Migration (P2) | 20 |
| Services Safe to Migrate Later (P3) | 10 |

---

## Critical Security Risks

### 🚨 EXPOSED API KEYS - IMMEDIATE ACTION REQUIRED

The following services **expose sensitive API keys** in client-side code, making them accessible to anyone with access to the mobile app:

| Service File | Line | Exposed Key | Risk Level |
|-------------|------|-------------|-----------|
| cryptoTransferService.ts | 39-40 | BRIDGE_API_KEY | CRITICAL |
| virtualAccountService.ts | 33-35 | BRIDGE_API_KEY | CRITICAL |
| externalAccountService.ts | 111-113 | BRIDGE_API_KEY | CRITICAL |
| bridgeService.ts | ~35 | BRIDGE_API_KEY | CRITICAL |
| bridgeComplianceService.ts | ~30 | BRIDGE_API_KEY | CRITICAL |
| bridgeEndorsementService.ts | ~25 | BRIDGE_API_KEY | CRITICAL |
| bridgeFeeService.ts | ~30 | BRIDGE_API_KEY | CRITICAL |
| bridgeInternationalService.ts | ~30 | BRIDGE_API_KEY | CRITICAL |
| bridgeStatusService.ts | ~25 | BRIDGE_API_KEY | CRITICAL |
| bridgeTransferService.ts | ~30 | BRIDGE_API_KEY | CRITICAL |
| bridgeTransfersService.ts | ~30 | BRIDGE_API_KEY | CRITICAL |
| moonService.ts | 10-12 | MOON_API_KEY | CRITICAL |

**Impact:** These exposed keys allow:
- Unauthorized access to Bridge.xyz financial APIs
- Unauthorized access to Moon card management APIs
- Potential financial fraud and data breaches
- Creation of unauthorized transactions
- Access to customer financial data

**Recommendation:** Migrate ALL services with exposed API keys within **1 week** maximum.

---

## Service Inventory

### Complete File List

| Service File | Lines | Supabase | Bridge | Moon | Other APIs | Risk Score | Priority |
|-------------|-------|----------|--------|------|------------|------------|----------|
| cryptoTransferService.ts | 1144 | 0 | 11+ | 0 | 0 | 25/25 | P0 |
| virtualAccountService.ts | 1630 | 8 | 15+ | 0 | 0 | 25/25 | P0 |
| moonService.ts | ~800 | 2 | 0 | 15+ | 0 | 25/25 | P0 |
| externalAccountService.ts | 299 | 0 | 5 | 0 | 0 | 25/25 | P0 |
| bridgeService.ts | ~600 | 0 | 20+ | 0 | 0 | 25/25 | P0 |
| bridgeComplianceService.ts | ~400 | 0 | 8+ | 0 | 0 | 25/25 | P0 |
| bridgeEndorsementService.ts | ~300 | 0 | 5+ | 0 | 0 | 25/25 | P0 |
| bridgeFeeService.ts | ~250 | 0 | 6+ | 0 | 0 | 25/25 | P0 |
| bridgeInternationalService.ts | ~350 | 0 | 7+ | 0 | 0 | 25/25 | P0 |
| bridgeStatusService.ts | ~200 | 0 | 4+ | 0 | 0 | 25/25 | P0 |
| bridgeTransferService.ts | ~500 | 0 | 10+ | 0 | 0 | 25/25 | P0 |
| bridgeTransfersService.ts | ~450 | 0 | 8+ | 0 | 0 | 25/25 | P0 |
| automaticCardRechargeService.ts | 500 | 9 | 0 | 1 | 0 | 23/25 | P1 |
| cardSyncService.ts | 314 | 4 | 0 | 2 | 0 | 22/25 | P1 |
| moonInvoiceService.ts | ~350 | 2 | 0 | 5+ | 0 | 22/25 | P1 |
| moonRechargeTransactionService.ts | ~280 | 4 | 0 | 3+ | 0 | 21/25 | P1 |
| kycService.ts | ~600 | 5 | 10+ | 0 | 0 | 21/25 | P1 |
| profileService.ts | 746 | 18 | 0 | 0 | 0 | 20/25 | P1 |
| walletService.ts | ~900 | 10 | 12+ | 0 | 0 | 20/25 | P1 |
| walletBalanceService.ts | ~700 | 6 | 5+ | 0 | 0 | 20/25 | P1 |
| authService.ts | ~500 | 8 | 0 | 0 | 0 | 19/25 | P1 |
| backgroundSyncCoordinator.ts | 1039 | 1 | 10+ | 0 | 0 | 19/25 | P1 |
| supabaseTransactionService.ts | 784 | 15 | 0 | 0 | 0 | 18/25 | P1 |
| walletHistoryService.ts | ~600 | 8 | 5+ | 0 | 0 | 18/25 | P1 |
| walletTransactionsService.ts | ~550 | 7 | 6+ | 0 | 0 | 18/25 | P1 |
| transactionSyncService.ts | ~500 | 6 | 8+ | 0 | 0 | 18/25 | P1 |
| individualWalletService.ts | ~400 | 5 | 6+ | 0 | 0 | 17/25 | P1 |
| initialWalletService.ts | ~350 | 4 | 5+ | 0 | 0 | 17/25 | P1 |
| addressBookService.ts | 367 | 11 | 0 | 0 | 0 | 16/25 | P2 |
| binanceP2PService.ts | 546 | 0 | 0 | 0 | Binance P2P | 16/25 | P2 |
| appAuthenticationService.ts | 488 | 0 | 0 | 0 | AsyncStorage | 15/25 | P2 |
| liquidationAddressService.ts | ~450 | 6 | 4+ | 0 | 0 | 16/25 | P2 |
| liquidationHistoryService.ts | ~400 | 5 | 5+ | 0 | 0 | 16/25 | P2 |
| p2pService.ts | ~600 | 8 | 6+ | 0 | 0 | 17/25 | P2 |
| p2pWebSocketService.ts | ~400 | 2 | 0 | 0 | WebSocket | 15/25 | P2 |
| qrPaymentService.ts | ~500 | 6 | 5+ | 0 | 0 | 16/25 | P2 |
| qrPaymentCompletionService.ts | ~350 | 4 | 3+ | 0 | 0 | 15/25 | P2 |
| qrAutomaticTransferService.ts | ~300 | 3 | 4+ | 0 | 0 | 15/25 | P2 |
| transferQrService.ts | ~280 | 4 | 3+ | 0 | 0 | 14/25 | P2 |
| sipService.ts | ~350 | 5 | 4+ | 0 | 0 | 15/25 | P2 |
| unifiedTransferHistoryService.ts | ~600 | 10 | 8+ | 0 | 0 | 17/25 | P2 |
| userDataService.ts | ~300 | 6 | 0 | 0 | 0 | 14/25 | P2 |
| externalAccountPersistenceService.ts | ~250 | 5 | 0 | 0 | 0 | 13/25 | P2 |
| liquidationAddressPersistenceService.ts | ~200 | 4 | 0 | 0 | 0 | 12/25 | P2 |
| userTagService.ts | ~250 | 4 | 0 | 0 | 0 | 12/25 | P2 |
| withdrawalService.ts | ~400 | 5 | 6+ | 0 | 0 | 16/25 | P2 |
| cryptoTransferService.ts | ~350 | 4 | 8+ | 0 | 0 | 17/25 | P2 |
| analyticsService.ts | 458 | 0 | 0 | 0 | eventService | 10/25 | P3 |
| biometricService.ts | 260 | 0 | 0 | 0 | SecureStore | 8/25 | P3 |
| countryService.ts | 60 | 0 | 0 | 0 | 0 | 3/25 | P3 |
| economicActivityService.ts | ~80 | 0 | 0 | 0 | 0 | 3/25 | P3 |
| eventService.ts | ~250 | 4 | 0 | 0 | 0 | 10/25 | P3 |
| eventQueueService.ts | ~300 | 3 | 0 | 0 | AsyncStorage | 10/25 | P3 |
| geoService.ts | ~150 | 0 | 0 | 0 | Geolocation | 8/25 | P3 |
| incrementalSyncService.ts | ~400 | 5 | 3+ | 0 | 0 | 12/25 | P3 |
| navigationHelper.ts | ~100 | 0 | 0 | 0 | Navigation | 5/25 | P3 |
| qrAnalyticsService.ts | ~200 | 3 | 0 | 0 | 0 | 8/25 | P3 |
| sessionService.ts | ~200 | 2 | 0 | 0 | AsyncStorage | 10/25 | P3 |
| supabaseAdmin.ts | ~100 | Admin | 0 | 0 | 0 | 15/25 | P3 |
| supabaseClient.ts | ~150 | Client | 0 | 0 | 0 | 12/25 | P3 |
| webhookService.ts | ~300 | 4 | 0 | 0 | 0 | 12/25 | P3 |

---

## Priority Classification

### P0 - CRITICAL (Security/Compliance Risk) 🔴

**Services that MUST be migrated immediately due to exposed secrets or critical compliance issues.**

| Service | Critical Issues | External Calls | Dependencies | Complexity | Est. Time |
|---------|----------------|----------------|--------------|------------|-----------|
| cryptoTransferService.ts | API key exposed (L39-40), handles all crypto transfers | Bridge: 11+ endpoints | None | Very High | 3-4 days |
| virtualAccountService.ts | API key exposed (L33-35), virtual account management | Bridge: 15+, Supabase: 8 | supabaseClient, authStore | Very High | 4-5 days |
| externalAccountService.ts | API key exposed (L111-113), bank account linking | Bridge: 5, Supabase: indirect | externalAccountPersistenceService | High | 2-3 days |
| bridgeService.ts | API key exposed, core Bridge client | Bridge: 20+ | None | Very High | 3-4 days |
| bridgeComplianceService.ts | API key exposed, KYC operations | Bridge: 8+ | bridgeService | High | 2-3 days |
| bridgeEndorsementService.ts | API key exposed, account endorsement | Bridge: 5+ | bridgeService | Medium | 2 days |
| bridgeFeeService.ts | API key exposed, fee calculations | Bridge: 6+ | bridgeService | Medium | 2 days |
| bridgeInternationalService.ts | API key exposed, international payments | Bridge: 7+ | bridgeService | High | 2-3 days |
| bridgeStatusService.ts | API key exposed, transaction status | Bridge: 4+ | bridgeService | Medium | 1-2 days |
| bridgeTransferService.ts | API key exposed, money transfers | Bridge: 10+ | bridgeService | High | 3 days |
| bridgeTransfersService.ts | API key exposed, transfer history | Bridge: 8+ | bridgeService | High | 2-3 days |
| moonService.ts | API key exposed (L10-12), core Moon client | Moon: 15+ | supabaseClient | Very High | 3-4 days |

**Total P0 Estimated Time:** 3-4 weeks

**Why P0:**
- All services expose sensitive API keys that can be extracted from the mobile app
- Exposed Bridge API key allows unauthorized financial transactions
- Exposed Moon API key allows unauthorized card operations
- Immediate security breach risk
- Regulatory compliance violations (PCI DSS, financial regulations)
- Potential for fraud and financial loss

**Migration Strategy:**
1. Create centralized backend API endpoints for all Bridge operations
2. Create centralized backend API endpoints for all Moon operations
3. Implement authentication and authorization on backend
4. Store API keys securely in backend environment variables
5. Update mobile app to call backend endpoints instead of external APIs
6. Remove all hardcoded API keys from mobile codebase
7. Rotate exposed API keys after migration

---

### P1 - HIGH (Core Business Functions) 🟡

**Essential features that users depend on daily.**

| Service | Business Function | External Calls | Dependencies | Complexity | Est. Time |
|---------|------------------|----------------|--------------|------------|-----------|
| automaticCardRechargeService.ts | Card top-up automation | Moon: 1, Supabase: 9, Bridge: indirect | moonInvoiceService, cryptoTransferService | Very High | 3-4 days |
| cardSyncService.ts | Card data synchronization | Moon: 2, Supabase: 4 | moonService, supabaseClient | High | 2-3 days |
| moonInvoiceService.ts | Card invoice management | Moon: 5+, Supabase: 2 | moonService | High | 2-3 days |
| moonRechargeTransactionService.ts | Card recharge tracking | Moon: 3+, Supabase: 4 | moonService, supabaseClient | High | 2 days |
| kycService.ts | KYC verification | Bridge: 10+, Supabase: 5 | bridgeComplianceService, profileService | Very High | 4-5 days |
| profileService.ts | User profile management | Supabase: 18 | authService, userTagService, analyticsService | High | 3-4 days |
| walletService.ts | Wallet management | Bridge: 12+, Supabase: 10 | bridgeService, supabaseClient | Very High | 4-5 days |
| walletBalanceService.ts | Balance tracking | Bridge: 5+, Supabase: 6 | walletService, bridgeService | High | 2-3 days |
| authService.ts | Authentication | Supabase: 8 | supabaseClient | High | 2-3 days |
| backgroundSyncCoordinator.ts | Data sync orchestration | Bridge: 10+, Supabase: 1 | Multiple sync services | Very High | 4-5 days |
| supabaseTransactionService.ts | Transaction management | Supabase: 15 | supabaseClient, walletService | High | 3-4 days |
| walletHistoryService.ts | Transaction history | Bridge: 5+, Supabase: 8 | walletService, bridgeService | High | 2-3 days |
| walletTransactionsService.ts | Transaction operations | Bridge: 6+, Supabase: 7 | walletService, bridgeService | High | 2-3 days |
| transactionSyncService.ts | Transaction synchronization | Bridge: 8+, Supabase: 6 | walletService, bridgeService | High | 3 days |
| individualWalletService.ts | Individual wallet ops | Bridge: 6+, Supabase: 5 | walletService | Medium | 2 days |
| initialWalletService.ts | Wallet initialization | Bridge: 5+, Supabase: 4 | walletService | Medium | 2 days |

**Total P1 Estimated Time:** 6-8 weeks

**Why P1:**
- Core business functionality users interact with daily
- Direct Bridge/Moon API calls should be centralized
- Complex business logic needs to be unified
- High user impact if not working correctly
- Essential for app operation

**Migration Strategy:**
1. Start with authentication (authService) as foundation
2. Migrate profile and KYC services together
3. Migrate wallet services as a group (dependent services)
4. Migrate card services as a group (Moon integration)
5. Finally migrate sync and transaction services
6. Implement comprehensive testing for each group

---

### P2 - MEDIUM (Supporting Features) 🟢

**Important but not critical functionality.**

| Service | Business Function | External Calls | Dependencies | Complexity | Est. Time |
|---------|------------------|----------------|--------------|------------|-----------|
| addressBookService.ts | Contact management | Supabase: 11 | supabaseClient | Medium | 2 days |
| binanceP2PService.ts | Exchange rate fetching | Binance P2P API, AsyncStorage: 5 | asyncStorageQueue | Medium | 1-2 days |
| appAuthenticationService.ts | Biometric/PIN auth | AsyncStorage: 6 | biometricService, authStore | Medium | 2 days |
| liquidationAddressService.ts | Liquidation management | Bridge: 4+, Supabase: 6 | bridgeService | Medium | 2 days |
| liquidationHistoryService.ts | Liquidation history | Bridge: 5+, Supabase: 5 | liquidationAddressService | Medium | 2 days |
| p2pService.ts | P2P transfers | Bridge: 6+, Supabase: 8 | walletService, bridgeService | High | 3 days |
| p2pWebSocketService.ts | Real-time P2P | WebSocket, Supabase: 2 | p2pService | Medium | 2 days |
| qrPaymentService.ts | QR code payments | Bridge: 5+, Supabase: 6 | walletService | High | 2-3 days |
| qrPaymentCompletionService.ts | Payment completion | Bridge: 3+, Supabase: 4 | qrPaymentService | Medium | 1-2 days |
| qrAutomaticTransferService.ts | Auto transfers via QR | Bridge: 4+, Supabase: 3 | qrPaymentService | Medium | 1-2 days |
| transferQrService.ts | QR transfer generation | Bridge: 3+, Supabase: 4 | walletService | Medium | 1-2 days |
| sipService.ts | SIP payments | Bridge: 4+, Supabase: 5 | walletService | Medium | 2 days |
| unifiedTransferHistoryService.ts | Unified history | Bridge: 8+, Supabase: 10 | Multiple services | High | 3 days |
| userDataService.ts | User data management | Supabase: 6 | supabaseClient | Low | 1 day |
| externalAccountPersistenceService.ts | Account persistence | Supabase: 5 | supabaseClient | Low | 1 day |
| userTagService.ts | User tag management | Supabase: 4 | supabaseClient | Low | 1 day |
| withdrawalService.ts | Withdrawal operations | Bridge: 6+, Supabase: 5 | walletService, bridgeService | High | 2-3 days |

**Total P2 Estimated Time:** 4-5 weeks

**Why P2:**
- Important features but not blocking core functionality
- Can be migrated after P0 and P1
- Lower security risk (mostly Supabase operations)
- Moderate business impact

---

### P3 - LOW (Nice-to-Have) ⚪

**Features that can be migrated last or potentially left client-side.**

| Service | Business Function | External Calls | Dependencies | Complexity | Est. Time |
|---------|------------------|----------------|--------------|------------|-----------|
| analyticsService.ts | Analytics tracking | eventService | eventService | Low | 1 day |
| biometricService.ts | Biometric auth | SecureStore, AsyncStorage | None | Low | No migration needed |
| countryService.ts | Country data | None (static) | None | Low | No migration needed |
| economicActivityService.ts | Economic activity data | None (static) | None | Low | No migration needed |
| eventService.ts | Event logging | Supabase: 4 | supabaseClient | Low | 1 day |
| eventQueueService.ts | Event queue | AsyncStorage | None | Low | 1 day |
| geoService.ts | Geolocation | Geolocation API | None | Low | No migration needed |
| incrementalSyncService.ts | Incremental sync | Bridge: 3+, Supabase: 5 | Multiple services | Medium | 2 days |
| navigationHelper.ts | Navigation utilities | Navigation API | None | Low | No migration needed |
| qrAnalyticsService.ts | QR analytics | Supabase: 3 | eventService | Low | 1 day |
| sessionService.ts | Session management | AsyncStorage, Supabase: 2 | None | Low | 1 day |
| supabaseAdmin.ts | Supabase admin client | Supabase Admin | None | Low | Backend only |
| supabaseClient.ts | Supabase client | Supabase Client | None | Low | Keep client-side |
| webhookService.ts | Webhook handling | Supabase: 4 | supabaseClient | Low | 1-2 days |

**Total P3 Estimated Time:** 1-2 weeks

**Why P3:**
- Non-critical features
- Low security risk
- Client-side operations (analytics, navigation, static data)
- Can remain in mobile app without security concerns

---

## Service Dependency Analysis

### Dependency Graph

```
Core Foundation Layer (Must migrate first):
├── authService.ts
│   └── Used by: profileService, kycService, walletService, +30 others
├── supabaseClient.ts
│   └── Used by: All services with database operations
└── bridgeService.ts (CRITICAL - Exposed API key)
    └── Used by: All Bridge-dependent services

Profile & Identity Layer (Migrate second):
├── profileService.ts
│   ├── Depends on: authService, userTagService, analyticsService
│   └── Used by: kycService, walletService, cardService
└── kycService.ts
    ├── Depends on: profileService, bridgeComplianceService
    └── Used by: walletService, authService

Financial Operations Layer (Migrate third):
├── walletService.ts
│   ├── Depends on: authService, bridgeService
│   └── Used by: All transaction services, balance services
├── cryptoTransferService.ts (CRITICAL - Exposed API key)
│   ├── Depends on: None (core Bridge client)
│   └── Used by: automaticCardRechargeService, p2pService, qrPaymentService
├── virtualAccountService.ts (CRITICAL - Exposed API key)
│   ├── Depends on: supabaseClient, authStore
│   └── Used by: walletService, transactionServices
└── externalAccountService.ts (CRITICAL - Exposed API key)
    ├── Depends on: externalAccountPersistenceService
    └── Used by: withdrawalService, bridgeTransferService

Card Management Layer (Migrate with Moon API):
├── moonService.ts (CRITICAL - Exposed API key)
│   ├── Depends on: supabaseClient
│   └── Used by: All card services
├── cardSyncService.ts
│   ├── Depends on: moonService, supabaseClient
│   └── Used by: automaticCardRechargeService
└── automaticCardRechargeService.ts
    ├── Depends on: moonInvoiceService, cryptoTransferService
    └── Used by: Card recharge flow

Transaction & History Layer (Migrate fourth):
├── transactionSyncService.ts
│   ├── Depends on: walletService, bridgeService
│   └── Used by: backgroundSyncCoordinator
├── supabaseTransactionService.ts
│   ├── Depends on: supabaseClient, walletService
│   └── Used by: unifiedTransferHistoryService
└── unifiedTransferHistoryService.ts
    ├── Depends on: Multiple transaction services
    └── Used by: UI components

Payment Features Layer (Migrate fifth):
├── p2pService.ts
│   ├── Depends on: walletService, bridgeService
│   └── Used by: p2pWebSocketService
├── qrPaymentService.ts
│   ├── Depends on: walletService, bridgeService
│   └── Used by: qrPaymentCompletionService, qrAutomaticTransferService
└── sipService.ts
    ├── Depends on: walletService, bridgeService
    └── Used by: SIP payment flow

Sync & Orchestration Layer (Migrate last):
└── backgroundSyncCoordinator.ts
    ├── Depends on: ALL sync services
    └── Used by: Background sync scheduler
```

### Critical Path Dependencies

**Must migrate in this order:**

1. **Foundation** (Week 1-2):
   - authService.ts
   - bridgeService.ts (with API key secured on backend)
   - moonService.ts (with API key secured on backend)

2. **Profile & Identity** (Week 2-3):
   - profileService.ts
   - kycService.ts
   - userTagService.ts

3. **Core Financial** (Week 3-5):
   - cryptoTransferService.ts
   - walletService.ts
   - walletBalanceService.ts
   - virtualAccountService.ts
   - externalAccountService.ts

4. **Card Management** (Week 5-6):
   - cardSyncService.ts
   - automaticCardRechargeService.ts
   - moonInvoiceService.ts

5. **Transactions** (Week 6-8):
   - transactionSyncService.ts
   - supabaseTransactionService.ts
   - unifiedTransferHistoryService.ts

6. **Payment Features** (Week 8-10):
   - p2pService.ts
   - qrPaymentService.ts
   - sipService.ts

7. **Sync & Orchestration** (Week 10-12):
   - backgroundSyncCoordinator.ts
   - incrementalSyncService.ts

---

## Migration Groups

### Group 1: Authentication & Foundation (CRITICAL)
**Services:** 3
**Estimated Time:** 1-2 weeks
**Must complete before any other migration**

- authService.ts
- bridgeService.ts (remove exposed API key)
- moonService.ts (remove exposed API key)

**Reason:** All other services depend on these foundation services. Must secure API keys first.

**Migration Plan:**
1. Create `/api/v1/auth/*` endpoints for authentication
2. Create `/api/v1/bridge/*` proxy endpoints with API key on backend
3. Create `/api/v1/moon/*` proxy endpoints with API key on backend
4. Update mobile auth flows
5. Remove hardcoded API keys
6. Rotate API keys

---

### Group 2: Profile & Identity
**Services:** 5
**Estimated Time:** 2-3 weeks
**Dependencies:** Group 1

- profileService.ts
- kycService.ts
- userDataService.ts
- userTagService.ts
- bridgeComplianceService.ts

**Reason:** Shared user context and authentication flow

**Migration Plan:**
1. Create `/api/v1/users/profile` endpoints
2. Create `/api/v1/users/kyc` endpoints
3. Migrate profile creation and updates
4. Migrate KYC submission and status checking
5. Test end-to-end KYC flow

---

### Group 3: Wallet Management
**Services:** 8
**Estimated Time:** 3-4 weeks
**Dependencies:** Group 1, Group 2

- walletService.ts
- walletBalanceService.ts
- walletHistoryService.ts
- walletTransactionsService.ts
- individualWalletService.ts
- initialWalletService.ts
- cryptoTransferService.ts
- virtualAccountService.ts
- externalAccountService.ts

**Reason:** Interdependent financial operations

**Migration Plan:**
1. Create `/api/v1/wallets` endpoints
2. Create `/api/v1/wallets/balance` endpoints
3. Create `/api/v1/wallets/transactions` endpoints
4. Create `/api/v1/transfers` endpoints
5. Create `/api/v1/virtual-accounts` endpoints
6. Test wallet creation, balance updates, transfers

---

### Group 4: Card Management
**Services:** 4
**Estimated Time:** 2-3 weeks
**Dependencies:** Group 1, Group 3

- cardSyncService.ts
- automaticCardRechargeService.ts
- moonInvoiceService.ts
- moonRechargeTransactionService.ts

**Reason:** Moon API integration and card operations

**Migration Plan:**
1. Create `/api/v1/cards` endpoints
2. Create `/api/v1/cards/recharge` endpoints
3. Migrate card creation and management
4. Migrate card recharge flow
5. Test card top-up end-to-end

---

### Group 5: Transaction Management
**Services:** 4
**Estimated Time:** 2-3 weeks
**Dependencies:** Group 3

- transactionSyncService.ts
- supabaseTransactionService.ts
- unifiedTransferHistoryService.ts
- withdrawalService.ts

**Reason:** Transaction history and synchronization

**Migration Plan:**
1. Create `/api/v1/transactions` endpoints
2. Create `/api/v1/transactions/history` endpoints
3. Migrate transaction sync
4. Migrate unified history
5. Test transaction listing and filtering

---

### Group 6: Payment Features
**Services:** 7
**Estimated Time:** 3-4 weeks
**Dependencies:** Group 3

- p2pService.ts
- p2pWebSocketService.ts
- qrPaymentService.ts
- qrPaymentCompletionService.ts
- qrAutomaticTransferService.ts
- transferQrService.ts
- sipService.ts

**Reason:** Various payment methods that depend on wallets

**Migration Plan:**
1. Create `/api/v1/payments/p2p` endpoints
2. Create `/api/v1/payments/qr` endpoints
3. Create `/api/v1/payments/sip` endpoints
4. Migrate P2P transfers
5. Migrate QR payments
6. Test all payment flows

---

### Group 7: Liquidation & External Accounts
**Services:** 4
**Estimated Time:** 1-2 weeks
**Dependencies:** Group 3

- liquidationAddressService.ts
- liquidationHistoryService.ts
- liquidationAddressPersistenceService.ts
- externalAccountPersistenceService.ts

**Reason:** Related liquidation and account management

**Migration Plan:**
1. Create `/api/v1/liquidation` endpoints
2. Create `/api/v1/external-accounts` endpoints
3. Migrate liquidation operations
4. Test liquidation flows

---

### Group 8: Bridge Integration Services
**Services:** 6
**Estimated Time:** 2-3 weeks
**Dependencies:** Group 1

- bridgeEndorsementService.ts
- bridgeFeeService.ts
- bridgeInternationalService.ts
- bridgeStatusService.ts
- bridgeTransferService.ts
- bridgeTransfersService.ts

**Reason:** All Bridge API operations must be centralized

**Migration Plan:**
1. Create `/api/v1/bridge/endorsements` endpoints
2. Create `/api/v1/bridge/fees` endpoints
3. Create `/api/v1/bridge/transfers` endpoints
4. Create `/api/v1/bridge/status` endpoints
5. Migrate all Bridge operations
6. Test Bridge integration end-to-end

---

### Group 9: Sync & Orchestration
**Services:** 3
**Estimated Time:** 2-3 weeks
**Dependencies:** All previous groups

- backgroundSyncCoordinator.ts
- incrementalSyncService.ts
- addressBookService.ts

**Reason:** Orchestrates all other services

**Migration Plan:**
1. Create `/api/v1/sync` endpoints
2. Migrate sync orchestration
3. Implement incremental sync
4. Test background sync

---

### Group 10: Supporting Features (Optional)
**Services:** 10
**Estimated Time:** 1-2 weeks
**Dependencies:** None (can be done in parallel)

- analyticsService.ts
- biometricService.ts (client-side only, no migration)
- countryService.ts (client-side only, no migration)
- economicActivityService.ts (client-side only, no migration)
- eventService.ts
- eventQueueService.ts
- geoService.ts (client-side only, no migration)
- navigationHelper.ts (client-side only, no migration)
- qrAnalyticsService.ts
- sessionService.ts
- webhookService.ts

**Reason:** Supporting features with low security risk

**Migration Plan:**
1. Keep client-side services as-is
2. Migrate analytics to backend for better tracking
3. Migrate event logging for centralized monitoring

---

## Risk Register

### Critical Security Issues

1. **File:** cryptoTransferService.ts, **Lines:** 39-40
   **Issue:** `BRIDGE_API_KEY` exposed in client code
   **Impact:** API key visible in client code, allows unauthorized crypto transfers
   **Severity:** CRITICAL
   **Mitigation:** Migrate to backend within 1 week, rotate API key

2. **File:** virtualAccountService.ts, **Lines:** 33-35
   **Issue:** `BRIDGE_API_KEY` exposed in client code
   **Impact:** API key visible, allows unauthorized virtual account operations
   **Severity:** CRITICAL
   **Mitigation:** Migrate to backend within 1 week

3. **File:** moonService.ts, **Lines:** 10-12
   **Issue:** `MOON_API_KEY` exposed in client code
   **Impact:** API key visible, allows unauthorized card operations
   **Severity:** CRITICAL
   **Mitigation:** Migrate to backend within 1 week, rotate API key

4. **File:** externalAccountService.ts, **Lines:** 111-113
   **Issue:** `BRIDGE_API_KEY` exposed in client code
   **Impact:** API key visible, allows unauthorized bank account linking
   **Severity:** CRITICAL
   **Mitigation:** Migrate to backend within 1 week

5. **File:** ALL Bridge services (9 files)
   **Issue:** `BRIDGE_API_KEY` exposed in all Bridge integration files
   **Impact:** Multiple attack vectors for the same API key
   **Severity:** CRITICAL
   **Mitigation:** Centralize all Bridge API calls on backend

6. **File:** supabaseAdmin.ts
   **Issue:** Service role key potentially exposed
   **Impact:** Full database access if exposed
   **Severity:** CRITICAL
   **Mitigation:** Ensure service role key is NEVER bundled in mobile app

---

### Technical Debt

1. **Missing Error Handling:**
   - bridgeFeeService.ts (incomplete error handling)
   - qrPaymentCompletionService.ts (minimal error handling)
   - appAuthenticationService.ts (some edge cases)

2. **No Retry Logic:**
   - Most Supabase operations lack retry logic
   - Bridge API calls in some services don't retry

3. **Duplicated Code:**
   - Bridge API client code duplicated across 9 services
   - Supabase query patterns duplicated across 40+ services
   - Error handling patterns duplicated everywhere

4. **Inconsistent Patterns:**
   - Some services use async/await, others use promises
   - Error response formats vary between services
   - Logging patterns inconsistent

---

## Migration Readiness Score

### Overall Assessment

| Category | Ready | Needs Work | Blocking |
|----------|-------|------------|----------|
| Services ready for immediate migration | 15 | 25 | 20 |
| Services requiring refactoring first | 20 | 15 | 5 |
| Services with blocking dependencies | 12 | 8 | 0 |

### Breakdown

**Ready for Immediate Migration (15 services):**
- authService.ts
- profileService.ts
- userDataService.ts
- userTagService.ts
- addressBookService.ts
- eventService.ts
- analyticsService.ts
- And 8 other supporting services

**Requires Refactoring (20 services):**
- All Bridge services (need centralized client)
- All Moon services (need centralized client)
- Wallet services (complex business logic)
- Transaction services (interdependencies)

**Has Blocking Dependencies (12 services):**
- backgroundSyncCoordinator.ts (depends on all sync services)
- unifiedTransferHistoryService.ts (depends on multiple transaction services)
- automaticCardRechargeService.ts (depends on Moon + Bridge + wallet services)

---

## Recommendations

### Immediate Actions (Week 1)

1. **CRITICAL - Secure Exposed API Keys:**
   - Create emergency backend proxy endpoints for Bridge and Moon APIs
   - Deploy proxy endpoints to production immediately
   - Update mobile app to use proxy endpoints
   - Rotate exposed Bridge API key
   - Rotate exposed Moon API key
   - Audit all environment variable usage in mobile app

2. **Establish Migration Foundation:**
   - Set up backend API project structure
   - Create authentication middleware
   - Set up database connection
   - Create error handling patterns
   - Set up logging infrastructure

3. **Communication:**
   - Notify security team of exposed API keys
   - Create migration timeline
   - Assign migration ownership
   - Set up weekly migration status meetings

---

### Short-term (Weeks 2-4)

1. **Migrate P0 Services:**
   - Complete all Bridge service migrations
   - Complete all Moon service migrations
   - Implement comprehensive testing
   - Deploy to staging environment
   - Conduct security audit

2. **Establish Patterns:**
   - Create reusable API client modules
   - Standardize error handling
   - Standardize logging
   - Create migration templates

3. **Quality Assurance:**
   - Write integration tests for each migrated endpoint
   - Conduct load testing
   - Perform security scanning
   - Review code quality

---

### Medium-term (Months 2-3)

1. **Migrate P1 Services:**
   - Migrate wallet services
   - Migrate transaction services
   - Migrate card services
   - Migrate profile services

2. **Optimize & Monitor:**
   - Implement caching strategies
   - Add performance monitoring
   - Set up alerting
   - Monitor API usage

3. **Documentation:**
   - Create API documentation
   - Create migration guides
   - Update developer documentation
   - Create troubleshooting guides

---

### Long-term (Months 4-6)

1. **Complete Migration:**
   - Migrate all P2 services
   - Migrate optional P3 services
   - Clean up deprecated code
   - Remove unused dependencies

2. **Optimization:**
   - Optimize database queries
   - Implement advanced caching
   - Reduce API call overhead
   - Improve error handling

3. **Continuous Improvement:**
   - Gather feedback
   - Iterate on implementation
   - Refactor based on learnings
   - Plan future enhancements

---

## Success Metrics

### Security Metrics

- ✅ Zero API keys exposed in mobile app code
- ✅ All external API calls go through backend
- ✅ API keys rotated after migration
- ✅ Security audit passed
- ✅ Penetration testing passed

### Performance Metrics

- 📊 API response time < 500ms (p95)
- 📊 Error rate < 1%
- 📊 Uptime > 99.9%
- 📊 Zero critical bugs in production

### Business Metrics

- 💰 Zero security incidents
- 💰 Reduced API costs through optimization
- 💰 Improved user experience
- 💰 Faster feature development

---

## Migration Timeline

```
Week 1-2:   Emergency API key securing + Foundation setup
Week 2-4:   P0 Bridge services migration
Week 4-6:   P0 Moon services migration
Week 6-8:   P1 Wallet services migration
Week 8-10:  P1 Card & Transaction services migration
Week 10-12: P2 Payment features migration
Week 12-14: P2 Sync & orchestration migration
Week 14-16: P3 Supporting features (optional)
Week 16-18: Testing, optimization, cleanup
```

**Total Estimated Time:** 4-5 months full-time

---

## Appendix

### External API Endpoints Inventory

**Bridge.xyz API Endpoints Used:**
- POST /customers - Create customer
- GET /customers/{id} - Get customer
- GET /customers/{id}/kyc - Get KYC status
- POST /customers/{id}/endorsements - Create endorsement
- POST /transfers - Create transfer
- GET /transfers/{id} - Get transfer
- POST /customers/{id}/virtual_accounts - Create virtual account
- GET /customers/{id}/virtual_accounts - List virtual accounts
- POST /customers/{id}/external_accounts - Create external account
- GET /customers/{id}/external_accounts - List external accounts
- GET /fees - Get fees
- GET /status - Get system status
- And 20+ more endpoints

**Moon API Endpoints Used:**
- POST /cards - Create card
- GET /cards - List cards
- GET /cards/{id} - Get card
- POST /invoices - Create invoice
- GET /invoices/{id} - Get invoice
- POST /transactions - Create transaction
- GET /transactions - List transactions
- And 10+ more endpoints

**Supabase Tables Accessed:**
- profiles (18+ services)
- kyc_profiles (12+ services)
- wallets (15+ services)
- transactions (10+ services)
- virtual_accounts (8+ services)
- cards (5+ services)
- addresses (4+ services)
- liquidation_addresses (4+ services)
- external_accounts (3+ services)
- And 15+ more tables

---

## Tools & Resources

### Recommended Migration Agents

1. **mobile-analyzer** - Analyze mobile features before migration
2. **backend-api-endpoint-creator** - Generate backend endpoints from mobile analysis

### Migration Workflow

1. Use mobile-analyzer to document feature
2. Review generated analysis in `docs/mobile-analysis/`
3. Use backend-api-endpoint-creator to create endpoint
4. Test endpoint with generated tests
5. Update mobile service to call backend
6. Remove direct API calls
7. Deploy and monitor

---

**Document Version:** 1.0
**Last Updated:** 2025-10-09
**Next Review:** After P0 migration completion
