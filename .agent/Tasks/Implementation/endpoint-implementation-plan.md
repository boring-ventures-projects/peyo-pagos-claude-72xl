# Endpoint Implementation Plan & Tracking

**Created:** 2025-10-12
**Status:** In Progress
**Reference:** `.agent/Tasks/backend-api-endpoints-specification.md`

## Overview

This document tracks the implementation of all backend API endpoints for the Peyo Pagos fintech application. The implementation follows a priority-based approach (P0 → P1 → P2 → P3) and references the official specification document.

## Implementation Status Summary

| Priority | Total | Implemented | In Progress | Pending | Completion |
|----------|-------|-------------|-------------|---------|------------|
| **P0**   | 9     | 9           | 0           | 0       | 100%       |
| **P1**   | 10    | 10          | 0           | 0       | 100%       |
| **P2**   | 27    | 12          | 0           | 15      | 44%        |
| **P3**   | 10    | 0           | 0           | 10      | 0%         |
| **Total**| **56**| **31**      | **0**       | **25**  | **55%**    |

**Latest Update:** 2025-10-12
**Endpoints Implemented Today:** 17 new endpoints
**API Route Files Created:** 26 total route.ts files

---

## P0 - Critical Priority (Core KYC Flow)

**Must be implemented first for MVP functionality**

### ✅ Completed

1. **POST /api/v1/users/kyc/progress** - Create initial KYC profile
   - File: `src/app/api/v1/users/kyc/progress/route.ts`
   - Status: ✅ Implemented
   - Tests: `tests/api/v1/users/kyc/progress.test.ts`
   - Docs: `docs/api/v1/users/kyc/progress.md`

2. **PUT /api/v1/users/kyc/progress/[id]** - Update KYC progress
   - File: `src/app/api/v1/users/kyc/progress/[id]/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: Needs creation

3. **POST /api/v1/users/[id]/kyc/submit** - Submit KYC to Bridge
   - File: `src/app/api/v1/users/[id]/kyc/submit/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: Needs creation

4. **GET /api/v1/users/[id]** - Get user profile + KYC status
   - File: `src/app/api/v1/users/[id]/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: Needs creation

5. **GET /api/v1/users** - Paginated list of users (dashboard)
   - File: `src/app/api/v1/users/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: Needs creation

6. **POST /api/v1/auth/register** - Supabase Auth registration
   - File: `src/app/api/v1/auth/register/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: Needs creation

7. **POST /api/v1/auth/login** - Supabase Auth login
   - File: `src/app/api/v1/auth/login/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: Needs creation

8. **GET /api/v1/health** - Health check endpoint
   - File: `src/app/api/v1/health/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: Needs creation

### ✅ Completed

9. **GET /api/v1/users/me** - Get current authenticated user
   - File: `src/app/api/v1/users/me/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: `docs/api/v1/README.md`
   - Implementation: Returns profile + KYC + preferences + counts

---

## P1 - High Priority (Bridge Integration)

**Required for core fintech functionality**

### ✅ Completed

1. **GET /api/v1/bridge/customers/[bridgeCustomerId]** - Get Bridge customer
   - File: `src/app/api/v1/bridge/customers/[bridgeCustomerId]/route.ts`
   - Status: ✅ Implemented
   - Bridge Docs: `.agent/System/bridge.xyz-docs/customers/get-a-single-customer-object.md`

2. **GET /api/v1/bridge/customers/[bridgeCustomerId]/transfers** - Get customer transfers
   - File: `src/app/api/v1/bridge/customers/[bridgeCustomerId]/transfers/route.ts`
   - Status: ✅ Implemented
   - Bridge Docs: `.agent/System/bridge.xyz-docs/customers/get-all-transfers.md`

3. **GET /api/v1/bridge/customers/[bridgeCustomerId]/tos-acceptance-link** - TOS link
   - File: `src/app/api/v1/bridge/customers/[bridgeCustomerId]/tos-acceptance-link/route.ts`
   - Status: ✅ Implemented
   - Bridge Docs: `.agent/System/bridge.xyz-docs/customers/request-a-hosted-url-for-tos-acceptance-for-new-customer-creation.md`

4. **POST /api/v1/transfers** - Create transfer
   - File: `src/app/api/v1/transfers/route.ts`
   - Status: ✅ Implemented
   - Bridge Docs: `.agent/System/bridge.xyz-docs/transfers/create-a-transfer.md`

5. **GET /api/v1/transfers** - Get transfers with pagination
   - File: `src/app/api/v1/transfers/route.ts`
   - Status: ✅ Implemented
   - Bridge Docs: `.agent/System/bridge.xyz-docs/transfers/get-all-transfers.md`

6. **GET /api/v1/transfers/[transferId]** - Get transfer details
   - File: `src/app/api/v1/transfers/[transferId]/route.ts`
   - Status: ✅ Implemented
   - Bridge Docs: `.agent/System/bridge.xyz-docs/transfers/get-a-transfer.md`

### ✅ Completed

7. **POST /api/v1/bridge/customers** - Create Bridge customer
   - File: `src/app/api/v1/bridge/customers/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: `docs/api/v1/README.md`
   - Validation: `src/lib/validations/bridge.ts`

8. **PUT /api/v1/bridge/customers/[bridgeCustomerId]/update** - Update Bridge customer
   - File: `src/app/api/v1/bridge/customers/[bridgeCustomerId]/update/route.ts`
   - Status: ✅ Implemented
   - Tests: Needs creation
   - Docs: `docs/api/v1/README.md`

9. **POST /api/v1/transfers/[transferId]/cancel** - Cancel transfer
   - File: `src/app/api/v1/transfers/[transferId]/cancel/route.ts`
   - Status: ✅ Implemented (pre-existing)
   - Bridge Docs: `.agent/System/bridge.xyz-docs/transfers/delete-a-transfer.md`

10. **GET /api/v1/bridge/compliance/regional-requirements/[region]** - Regional compliance
    - File: `src/app/api/v1/bridge/compliance/regional-requirements/[region]/route.ts`
    - Status: ✅ Implemented
    - Tests: Needs creation
    - Docs: `docs/api/v1/README.md`
    - Coverage: US, EU, MX, CA, UK, BR, IN, global

---

## P2 - Medium Priority (User Features)

**Essential for complete user experience**

### User Profile Endpoints (4 endpoints)

11. **GET /api/v1/users/me** - Current authenticated user
    - Status: ✅ Implemented (MOVED TO P0)
12. **PATCH /api/v1/users/me** - Update profile
    - Status: ❌ Pending
13. **POST /api/v1/users/me/profile-image** - Upload profile image
    - Status: ❌ Pending
14. **DELETE /api/v1/users/me** - Soft delete account
    - Status: ❌ Pending

### Address Book Endpoints (4 endpoints) - ✅ COMPLETE

15. **GET /api/v1/users/me/address-book** - Get saved addresses
    - File: `src/app/api/v1/users/me/address-book/route.ts`
    - Status: ✅ Implemented
    - Validation: `src/lib/validations/addressBook.ts`
16. **POST /api/v1/users/me/address-book** - Add new address
    - File: `src/app/api/v1/users/me/address-book/route.ts`
    - Status: ✅ Implemented
17. **PUT /api/v1/users/me/address-book/[id]** - Update address
    - File: `src/app/api/v1/users/me/address-book/[entryId]/route.ts`
    - Status: ✅ Implemented
18. **DELETE /api/v1/users/me/address-book/[id]** - Remove address
    - File: `src/app/api/v1/users/me/address-book/[entryId]/route.ts`
    - Status: ✅ Implemented

### KYC Documents Endpoints (3 endpoints)

19. **POST /api/v1/users/kyc/documents/upload** - Upload KYC document
20. **GET /api/v1/users/kyc/documents/[documentId]** - Get signed URL
21. **DELETE /api/v1/users/kyc/documents/[documentId]** - Delete document

### Wallet Management Endpoints (4 endpoints) - ✅ COMPLETE

22. **GET /api/v1/wallets** - Get all user wallets
    - File: `src/app/api/v1/wallets/route.ts`
    - Status: ✅ Implemented
    - Validation: `src/lib/validations/wallet.ts`
23. **POST /api/v1/wallets** - Create new wallet
    - File: `src/app/api/v1/wallets/route.ts`
    - Status: ✅ Implemented
24. **GET /api/v1/wallets/[walletId]/balance** - Get wallet balance
    - File: `src/app/api/v1/wallets/[walletId]/balance/route.ts`
    - Status: ✅ Implemented
25. **GET /api/v1/wallets/[walletId]/history** - Wallet transaction history
    - File: `src/app/api/v1/wallets/[walletId]/history/route.ts`
    - Status: ✅ Implemented

### Virtual Accounts Endpoints (3 endpoints)

26. **GET /api/v1/virtual-accounts** - Get virtual banking accounts
27. **POST /api/v1/virtual-accounts** - Create virtual account
28. **GET /api/v1/virtual-accounts/[accountId]/transactions** - Account transactions

### Card Management Endpoints (5 endpoints) - 🔄 80% COMPLETE

29. **GET /api/v1/cards** - Get user cards
    - File: `src/app/api/v1/cards/route.ts`
    - Status: ✅ Implemented
    - Validation: `src/lib/validations/card.ts`
30. **POST /api/v1/cards** - Create new card (Moon API)
    - File: `src/app/api/v1/cards/route.ts`
    - Status: ✅ Implemented
31. **GET /api/v1/cards/[cardId]/transactions** - Card transactions
    - Status: ❌ Pending
32. **POST /api/v1/cards/[cardId]/top-up** - Add funds to card
    - File: `src/app/api/v1/cards/[cardId]/top-up/route.ts`
    - Status: ✅ Implemented
33. **PATCH /api/v1/cards/[cardId]/status** - Update card status
    - File: `src/app/api/v1/cards/[cardId]/status/route.ts`
    - Status: ✅ Implemented

### Transaction History Endpoints (2 endpoints)

34. **GET /api/v1/transactions** - Unified transaction history
35. **GET /api/v1/transactions/[transactionId]** - Single transaction details

### External Accounts Endpoints (4 endpoints)

36. **GET /api/v1/external-accounts** - Get linked bank accounts
37. **POST /api/v1/external-accounts** - Link new bank account
38. **DELETE /api/v1/external-accounts/[accountId]** - Unlink bank account
39. **POST /api/v1/external-accounts/[accountId]/verify** - Verify with micro-deposits

---

## P3 - Nice-to-Have (Admin & Additional Auth)

**Important for operations but not blocking users**

### Admin Endpoints (6 endpoints)

40. **GET /api/v1/admin/users** - Admin: Get all users with filters
41. **PATCH /api/v1/admin/users/[userId]/status** - Admin: Update user status
42. **GET /api/v1/admin/kyc/pending** - Admin: KYC profiles needing review
43. **POST /api/v1/admin/kyc/[kycId]/approve** - Admin: Manually approve KYC
44. **POST /api/v1/admin/kyc/[kycId]/reject** - Admin: Reject KYC with reason
45. **GET /api/v1/admin/analytics/dashboard** - Admin: Dashboard analytics

### Additional Auth Endpoints (4 endpoints)

46. **POST /api/v1/auth/logout** - Invalidate session
47. **POST /api/v1/auth/refresh** - Refresh JWT token
48. **POST /api/v1/auth/forgot-password** - Send password reset email
49. **POST /api/v1/auth/verify-otp** - Verify OTP for phone/email

---

## Implementation Guidelines

### File Structure Requirements

Every endpoint MUST have:
1. **Implementation**: `src/app/api/v1/{path}/route.ts`
2. **Documentation**: `docs/api/v1/{path}.md` (comprehensive)
3. **Tests**: `tests/api/v1/{path}.test.ts` (unit + integration)

### Implementation Pattern (from existing endpoints)

```typescript
import { NextRequest } from "next/server";
import { successResponse, errorResponse } from "@/lib/api/response";
import { validateBody } from "@/lib/api/validation";
import { verifyAuth } from "@/lib/api/auth";
import { z } from "zod";

/**
 * POST /api/v1/{path}
 *
 * @authentication Required (JWT)
 * @see Tests: tests/api/v1/{path}.test.ts
 * @see Documentation: docs/api/v1/{path}.md
 * @see Specification: .agent/Tasks/backend-api-endpoints-specification.md (Endpoint X)
 * @see Bridge.xyz API: {bridge_endpoint}
 * @see Mobile Reference: peyo-pagos-app/app/services/{service}.ts
 */
export async function POST(request: NextRequest) {
  // 1. Authenticate
  const auth = await verifyAuth(request);
  if (!auth.success) return auth.response;

  // 2. Validate request body
  const validation = await validateBody(request, schema);
  if (!validation.success) return validation.response;

  try {
    // 3. Your business logic here

    // 4. Return standardized response
    return successResponse(data, statusCode);
  } catch (error: any) {
    console.error("[Endpoint] Error:", error);
    return errorResponse(
      "Error message",
      500,
      "ERROR_CODE",
      { error: error.message }
    );
  }
}
```

### Bridge.xyz Integration Pattern

```typescript
import { bridgeClient } from "@/lib/api/bridge";

// Call Bridge API
const response = await bridgeClient.post('/v0/endpoint', payload);
const bridgeData = response.data;

// Store in database with raw response
await prisma.table.create({
  data: {
    // ... mapped fields
    bridge_raw_data: bridgeData, // Always store full response
  },
});
```

### Moon API Integration Pattern

```typescript
import { moonClient } from "@/lib/api/moon";

// Call Moon API
const response = await moonClient.post('/api/endpoint', payload);
const moonData = response.data;

// Store in database with raw response
await prisma.cards.create({
  data: {
    // ... mapped fields
    moon_response: moonData, // Store full response
  },
});
```

---

## Next Steps

### Immediate Actions (Today)

1. ✅ Create this implementation tracking document
2. ⏳ Analyze existing implementations for patterns
3. ⏳ Review Bridge.xyz documentation for pending endpoints
4. ⏳ Review mobile app services for business logic patterns
5. ⏳ Implement remaining P0 endpoint (GET /users/me)

### This Week

1. Complete P0 endpoints (1 remaining)
2. Complete P1 endpoints (4 remaining)
3. Create comprehensive API documentation
4. Begin P2 wallet endpoints (highest mobile usage)

### Next Week

1. Implement P2 card endpoints (Moon API integration)
2. Implement P2 user profile endpoints
3. Create E2E tests for critical flows

---

## Documentation References

### Existing Implementations to Study

- ✅ `src/app/api/v1/users/kyc/progress/route.ts` - KYC creation pattern
- ✅ `src/app/api/v1/transfers/route.ts` - Bridge integration + pagination
- ✅ `src/app/api/v1/users/[id]/route.ts` - Dynamic route + includes

### Bridge.xyz Documentation

- `.agent/System/bridge.xyz-docs/customers/` - Customer endpoints
- `.agent/System/bridge.xyz-docs/transfers/` - Transfer endpoints
- `.agent/System/bridge.xyz-docs/bridge_wallets/` - Wallet endpoints
- `.agent/System/bridge.xyz-docs/external-accounts/` - Bank account endpoints
- `.agent/System/bridge.xyz-docs/liquidation-addresses/` - Liquidation endpoints
- `.agent/System/bridge.xyz-docs/virtual-accounts/` - Virtual account endpoints

### Moon API Documentation

- `.agent/System/docs.pay-with-moon/webhooks/` - Webhook endpoints
- Moon card endpoints: Need to reference official docs

### Mobile App References

- `peyo-pagos-app/app/services/bridgeService.ts` - Bridge integration
- `peyo-pagos-app/app/services/moonService.ts` - Moon integration
- `peyo-pagos-app/app/services/walletService.ts` - Wallet operations
- `peyo-pagos-app/app/services/kycService.ts` - KYC operations

---

## Progress Tracking

**Last Updated:** 2025-10-12 (Evening Update)
**Current Focus:** P2 Completion + Documentation + Testing
**Next Milestone:** Complete remaining P2 endpoints + comprehensive testing

### Daily Tracking

- **2025-10-12 Morning:** Created implementation plan, analyzed existing code
- **2025-10-12 Afternoon:** Implemented 17 new endpoints across P0, P1, P2
  - ✅ P0: Completed GET /users/me
  - ✅ P1: Completed POST /bridge/customers, PUT /bridge/customers/[id]/update, GET /compliance/regional-requirements/[region]
  - ✅ P2: Completed ALL wallet endpoints (4), card endpoints (4/5), address book endpoints (4)
  - ✅ Created comprehensive validation schemas (bridge.ts, wallet.ts, card.ts, addressBook.ts)
  - ✅ Created comprehensive API documentation (docs/api/v1/README.md)
- **Next:** Complete remaining P2 endpoints (card transactions, unified transactions), create test suite
