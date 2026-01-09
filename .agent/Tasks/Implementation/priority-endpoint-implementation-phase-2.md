# Priority Endpoint Implementation - Phase 2

**Created:** 2025-10-12
**Status:** In Progress
**Goal:** Implement remaining P0 and P1 endpoints from backend-api-endpoints-specification.md

## Overview

This document tracks the implementation of backend API endpoints in priority order. Phase 1 has been completed with 25 endpoints implemented. Phase 2 focuses on filling gaps in P0/P1 categories and moving into P2.

## Implementation Status Summary

### Already Implemented (25 endpoints)

#### P0 - Critical (Core KYC Flow) ✅ COMPLETE
- [x] **Endpoint 1:** POST /api/v1/users/kyc/progress
- [x] **Endpoint 2:** PUT /api/v1/users/kyc/progress/{id}
- [x] **Endpoint 3:** POST /api/v1/users/{id}/kyc/submit
- [x] **Endpoint 4:** GET /api/v1/users/{id}
- [x] **Endpoint 5:** GET /api/v1/users
- [x] **Endpoint 22:** POST /api/v1/auth/register
- [x] **Endpoint 23:** POST /api/v1/auth/login
- [x] **Endpoint 59:** GET /api/v1/health

**Status:** 8/9 complete (88.9%)

#### P1 - High Priority (Bridge Integration) 🔄 PARTIAL
- [x] **Endpoint 6:** POST /api/v1/bridge/customers
- [x] **Endpoint 7:** PUT /api/v1/bridge/customers/{bridgeCustomerId}
- [x] **Endpoint 8:** GET /api/v1/bridge/customers/{bridgeCustomerId}
- [x] **Endpoint 9:** GET /api/v1/bridge/customers/{bridgeCustomerId}/transfers
- [x] **Endpoint 10:** GET /api/v1/bridge/customers/{bridgeCustomerId}/tos-acceptance-link
- [x] **Endpoint 30:** GET /api/v1/bridge/compliance/regional-requirements/{region}
- [x] **Endpoint 43:** POST /api/v1/transfers
- [x] **Endpoint 44:** GET /api/v1/transfers/{transferId}
- [x] **Endpoint 45:** GET /api/v1/transfers
- [x] **Endpoint 46:** POST /api/v1/transfers/{transferId}/cancel

**Status:** 10/10 complete (100%)

#### P2 - Medium Priority (User Features) 🔄 PARTIAL
- [x] **Endpoint 11:** GET /api/v1/users/me
- [x] **Endpoint 18:** GET /api/v1/users/me/address-book
- [x] **Endpoint 19:** POST /api/v1/users/me/address-book
- [x] **Endpoint 20:** PUT /api/v1/users/me/address-book/{id}
- [x] **Endpoint 21:** DELETE /api/v1/users/me/address-book/{id}
- [x] **Endpoint 31:** GET /api/v1/wallets
- [x] **Endpoint 33:** GET /api/v1/wallets/{walletId}/balance
- [x] **Endpoint 34:** GET /api/v1/wallets/{walletId}/history
- [x] **Endpoint 38:** GET /api/v1/cards
- [x] **Endpoint 39:** POST /api/v1/cards
- [x] **Endpoint 41:** POST /api/v1/cards/{cardId}/top-up
- [x] **Endpoint 42:** PATCH /api/v1/cards/{cardId}/status

**Status:** 12/33 complete (36.4%)

---

## Phase 2 - Priority Implementation List

### Priority 1: P0 Missing Endpoints (1 endpoint)

**These are CRITICAL for MVP functionality**

#### 1. GET /api/v1/users (Enhanced with filters)
- **Current Status:** Basic implementation exists, needs query filtering
- **Required Enhancements:**
  - Search functionality
  - Status filtering
  - KYC status filtering
  - Sorting options
- **Database:** `profiles`, `kyc_profiles`
- **Tests:** Update existing tests
- **Docs:** Update existing docs
- **Priority:** HIGHEST

---

### Priority 2: P2 User Profile & Data (6 endpoints)

#### 2. PATCH /api/v1/users/me
- **Purpose:** Update current user's profile information
- **Authentication:** Required (JWT)
- **Database:** `profiles`, `user_preferences`
- **Validation:** Update profile schema
- **Tests:** Create tests
- **Docs:** Create docs
- **Priority:** HIGH

#### 3. POST /api/v1/users/me/profile-image
- **Purpose:** Upload profile image to Supabase Storage
- **Authentication:** Required (JWT)
- **Storage:** Supabase Storage bucket
- **Validation:** File type, size validation
- **Tests:** Create tests
- **Docs:** Create docs
- **Priority:** MEDIUM

#### 4. DELETE /api/v1/users/me
- **Purpose:** Soft delete user account (GDPR compliance)
- **Authentication:** Required (JWT)
- **Database:** `profiles` (set status to 'deleted')
- **Tests:** Create tests
- **Docs:** Create docs
- **Priority:** MEDIUM

#### 5-7. KYC Document Management
- **Endpoint 15:** POST /api/v1/users/kyc/documents/upload
- **Endpoint 16:** GET /api/v1/users/kyc/documents/{documentId}
- **Endpoint 17:** DELETE /api/v1/users/kyc/documents/{documentId}
- **Purpose:** Document upload, retrieval, deletion for KYC
- **Storage:** Supabase Storage
- **Database:** `documents` table
- **Priority:** HIGH

---

### Priority 3: P2 Wallet Management (2 endpoints)

#### 8. POST /api/v1/wallets
- **Purpose:** Create new wallet for user via Bridge
- **Authentication:** Required (JWT)
- **Bridge API:** POST /v0/wallets
- **Database:** `wallets` table
- **Mobile Reference:** `walletService.ts`
- **Priority:** HIGH

#### 9. GET /api/v1/wallets/{walletId}/transactions (alias for history)
- **Purpose:** Alias or enhanced version of wallet history
- **May be covered by existing history endpoint**
- **Priority:** LOW

---

### Priority 4: P2 Virtual Accounts (3 endpoints)

#### 10. GET /api/v1/virtual-accounts
- **Purpose:** Get user's virtual banking accounts
- **Authentication:** Required (JWT)
- **Bridge API:** GET /v0/virtual-accounts
- **Database:** `virtual_accounts` table
- **Priority:** MEDIUM

#### 11. POST /api/v1/virtual-accounts
- **Purpose:** Create new virtual account via Bridge
- **Authentication:** Required (JWT)
- **Bridge API:** POST /v0/virtual-accounts
- **Database:** `virtual_accounts` table
- **Priority:** MEDIUM

#### 12. GET /api/v1/virtual-accounts/{accountId}/transactions
- **Purpose:** Get virtual account transaction history
- **Authentication:** Required (JWT)
- **Database:** `virtual_account_activities` table
- **Priority:** MEDIUM

---

### Priority 5: P2 Card Endpoints (1 endpoint)

#### 13. GET /api/v1/cards/{cardId}/transactions
- **Purpose:** Get card transaction history
- **Authentication:** Required (JWT)
- **Moon API:** GET /cards/{cardId}/transactions
- **Database:** `card_balance_additions`, `card_recharge_transactions`
- **Priority:** MEDIUM

---

### Priority 6: P2 Transaction & External Accounts (6 endpoints)

#### 14-15. Transaction History
- **Endpoint 47:** GET /api/v1/transactions
- **Endpoint 48:** GET /api/v1/transactions/{transactionId}
- **Purpose:** Unified transaction history across all sources
- **Priority:** MEDIUM

#### 16-19. External Accounts
- **Endpoint 49:** GET /api/v1/external-accounts
- **Endpoint 50:** POST /api/v1/external-accounts
- **Endpoint 51:** DELETE /api/v1/external-accounts/{accountId}
- **Endpoint 52:** POST /api/v1/external-accounts/{accountId}/verify
- **Purpose:** Bank account linking and verification
- **Bridge API:** External accounts endpoints
- **Priority:** MEDIUM

---

### Priority 7: P3 Authentication (4 endpoints)

#### 20-23. Additional Auth Endpoints
- **Endpoint 24:** POST /api/v1/auth/logout
- **Endpoint 25:** POST /api/v1/auth/refresh
- **Endpoint 26:** POST /api/v1/auth/forgot-password
- **Endpoint 27:** POST /api/v1/auth/verify-otp
- **Priority:** LOW (nice-to-have)

---

### Priority 8: P3 Admin Endpoints (6 endpoints)

#### 24-29. Admin Dashboard
- **Endpoint 53:** GET /api/v1/admin/users
- **Endpoint 54:** PATCH /api/v1/admin/users/{userId}/status
- **Endpoint 55:** GET /api/v1/admin/kyc/pending
- **Endpoint 56:** POST /api/v1/admin/kyc/{kycId}/approve
- **Endpoint 57:** POST /api/v1/admin/kyc/{kycId}/reject
- **Endpoint 58:** GET /api/v1/admin/analytics/dashboard
- **Priority:** LOWEST (admin operations)

---

## Implementation Order

### Week 1: P0 + Critical P2 (Endpoints 1-7)
Focus on completing P0 and critical user profile/document endpoints.

**Target: 7 endpoints**

1. GET /api/v1/users (enhanced filtering)
2. PATCH /api/v1/users/me
3. POST /api/v1/users/me/profile-image
4. DELETE /api/v1/users/me
5. POST /api/v1/users/kyc/documents/upload
6. GET /api/v1/users/kyc/documents/{documentId}
7. DELETE /api/v1/users/kyc/documents/{documentId}

### Week 2: P2 Wallets + Virtual Accounts (Endpoints 8-12)
Complete wallet creation and virtual account management.

**Target: 5 endpoints**

8. POST /api/v1/wallets
9. GET /api/v1/virtual-accounts
10. POST /api/v1/virtual-accounts
11. GET /api/v1/virtual-accounts/{accountId}/transactions
12. GET /api/v1/wallets/{walletId}/transactions (if needed)

### Week 3: P2 Cards + Transactions (Endpoints 13-15)
Card transactions and unified transaction history.

**Target: 3 endpoints**

13. GET /api/v1/cards/{cardId}/transactions
14. GET /api/v1/transactions
15. GET /api/v1/transactions/{transactionId}

### Week 4: P2 External Accounts (Endpoints 16-19)
Bank account linking and verification.

**Target: 4 endpoints**

16. GET /api/v1/external-accounts
17. POST /api/v1/external-accounts
18. DELETE /api/v1/external-accounts/{accountId}
19. POST /api/v1/external-accounts/{accountId}/verify

### Week 5: P3 Auth + Admin (Endpoints 20-29) - OPTIONAL
Additional auth features and admin dashboard.

**Target: 10 endpoints (low priority)**

---

## Implementation Checklist

For each endpoint, complete these tasks:

- [ ] Create route handler in `src/app/api/v1/{path}/route.ts`
- [ ] Create validation schema in `src/lib/validations/{name}.ts`
- [ ] Add JSDoc comments with references
- [ ] Implement authentication
- [ ] Implement request validation
- [ ] Implement business logic
- [ ] Add error handling
- [ ] Create tests in `tests/api/v1/{path}.test.ts`
- [ ] Create documentation in `docs/api/v1/{path}.md`
- [ ] Verify TypeScript compilation
- [ ] Test with Postman/curl
- [ ] Update this tracking file

---

## Related Documentation

### Bridge.xyz API Docs
- `.agent/System/bridge.xyz-docs/INDEX.md` - Bridge API documentation index
- `.agent/System/bridge.xyz-docs/QUICK_REFERENCE.md` - Quick endpoint reference
- `.agent/System/bridge.xyz-docs/bridge_wallets/` - Wallet endpoint docs
- `.agent/System/bridge.xyz-docs/customers/` - Customer endpoint docs
- `.agent/System/bridge.xyz-docs/transfers/` - Transfer endpoint docs

### Moon API Docs
- `.agent/System/docs.pay-with-moon/README.md` - Moon API documentation
- `.agent/System/docs.pay-with-moon/moon-api-endpoints.json` - Endpoint listing

### Mobile App Services
- `peyo-pagos-app/app/services/walletService.ts` - Wallet operations
- `peyo-pagos-app/app/services/bridgeService.ts` - Bridge API client
- `peyo-pagos-app/app/services/moonService.ts` - Moon API client

### Database Schema
- `dashboard-peyo-pagos/prisma/schema.prisma` - Complete database schema

---

## Notes

- **Bridge API Keys:** Ensure environment variables are configured
- **Moon API Keys:** Ensure environment variables are configured
- **Supabase Storage:** Configure storage buckets for documents and images
- **Rate Limiting:** Implement rate limiting per endpoint
- **Error Logging:** Use standardized error codes
- **Testing:** Maintain 80%+ code coverage

---

**Last Updated:** 2025-10-12
**Phase:** 2
**Status:** Planning Complete - Ready for Implementation
