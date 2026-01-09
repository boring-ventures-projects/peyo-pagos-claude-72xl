# Endpoint Validation & Comparison Report

**Date:** 2025-10-12
**Status:** Analysis Complete - Implementation Fixes Required

---

## Overview

This document compares the implemented backend endpoints with official Bridge.xyz and Moon API documentation, and validates against the Prisma schema to ensure data consistency.

---

## Bridge.xyz Endpoints Analysis

### 1. Bridge Customer Endpoints

#### GET/PUT `/api/v1/bridge/customers/[bridgeCustomerId]`
**File:** `src/app/api/v1/bridge/customers/[bridgeCustomerId]/route.ts`
**Bridge Docs:**
- GET: `.agent/System/bridge.xyz-docs/customers/get-a-single-customer-object.md`
- PUT: `.agent/System/bridge.xyz-docs/customers/update-a-single-customer-object.md`

**Issues to Fix:**
1. ❌ **Missing Response Fields**: Bridge returns `status`, `capabilities`, `requirements_due`, `future_requirements_due`, `rejection_reasons`, `has_accepted_terms_of_service`, `endorsements` - not all mapped correctly
2. ❌ **Incomplete Sync Logic**: Only updates basic fields in `kyc_profiles`, missing verification_status mapping
3. ❌ **PUT Request Body**: Should accept `residential_address` object (not just phone/email) per Bridge docs
4. ⚠️ **Database Schema Mismatch**:
   - `verification_status` field exists in `kyc_profiles` but not properly synced
   - Missing `status` field (uses `kyc_status` instead)
   - `capabilities` stored as separate boolean fields (payin_crypto, payout_crypto, etc.)

**Bridge API Response Structure (from docs):**
```json
{
  "id": "cust_ind",
  "first_name": "John",
  "last_name": "Doe",
  "email": "johndoe@johndoe.com",
  "status": "active",
  "type": "individual",
  "has_accepted_terms_of_service": true,
  "capabilities": {
    "payin_crypto": "active",
    "payout_crypto": "active",
    "payin_fiat": "active",
    "payout_fiat": "active"
  },
  "requirements_due": ["external_account"],
  "future_requirements_due": ["id_verification"],
  "rejection_reasons": [],
  "endorsements": [
    {
      "name": "base",
      "status": "approved"
    }
  ],
  "created_at": "2020-01-01T00:00:00.000Z",
  "updated_at": "2020-01-02T00:00:00.000Z"
}
```

**Prisma Schema Fields:**
```prisma
model kyc_profiles {
  id                      String
  profile_id              String
  bridge_customer_id      String?
  kyc_status              kyc_status_enum  // NOT 'status'
  verification_status     String?          // EXISTS in schema
  requirements_due        Json?
  future_requirements_due Json?
  payin_crypto            String?          // Individual capability fields
  payin_fiat              String?
  payout_crypto           String?
  payout_fiat             String?
  kyc_approved_at         DateTime?
  kyc_rejected_at         DateTime?
  bridge_raw_response     Json?
  ...
}
```

**Recommended Fixes:**
- ✅ Map Bridge `status` to `kyc_profiles.kyc_status` with proper enum conversion
- ✅ Sync `verification_status` field from Bridge response
- ✅ Store full Bridge response in `bridge_raw_response` for reference
- ✅ Add `residential_address` support in PUT endpoint
- ✅ Return complete customer object with all Bridge fields

---

#### GET `/api/v1/bridge/customers/[bridgeCustomerId]/transfers`
**File:** `src/app/api/v1/bridge/customers/[bridgeCustomerId]/transfers/route.ts`
**Bridge Docs:** `.agent/System/bridge.xyz-docs/customers/get-all-transfers.md`

**Status:** ✅ **Correctly Implemented**
- Properly forwards pagination parameters to Bridge API
- Correctly handles cursor-based pagination (starting_after, ending_before)
- Validates query parameters with Zod
- Returns Bridge response directly

**No fixes needed.**

---

#### GET `/api/v1/bridge/customers/[bridgeCustomerId]/tos-acceptance-link`
**File:** `src/app/api/v1/bridge/customers/[bridgeCustomerId]/tos-acceptance-link/route.ts`
**Bridge Docs:** `.agent/System/bridge.xyz-docs/customers/request-a-hosted-url-for-tos-acceptance-for-new-customer-creation.md`

**Issues to Fix:**
1. ⚠️ **Endpoint Method Mismatch**:
   - Bridge API: **POST** `/v0/customers/tos_links` (body: `{customer_id}`)
   - Implementation: GET request to `/v0/customers/${bridgeCustomerId}/tos_acceptance_link`
2. ❌ **Incorrect Bridge API Call**: Using wrong endpoint path

**Bridge API Specification (from docs):**
- **Method:** POST
- **Path:** `/v0/customers/tos_links`
- **Body:** `{ "customer_id": "cust_..." }`
- **Response:**
```json
{
  "url": "https://bridge.xyz/tos/...",
  "expires_at": "2025-10-12T12:00:00Z",
  "signed_agreement_id": "sa_..."
}
```

**Recommended Fixes:**
- ✅ Change Bridge API call to POST `/v0/customers/tos_links`
- ✅ Pass customer_id in request body
- ✅ Update database sync logic if needed

---

### 2. Transfer Endpoints

#### POST `/api/v1/transfers`
**File:** `src/app/api/v1/transfers/route.ts`
**Bridge Docs:** `.agent/System/bridge.xyz-docs/transfers/create-a-transfer.md`

**Issues to Fix:**
1. ⚠️ **Incorrect Bridge API Endpoint**:
   - Implementation: POST `/v0/customers/${customerId}/transfers`
   - Bridge API: POST `/v0/transfers` (no customer_id in path)
2. ❌ **Request Body Structure**: Bridge expects different structure
3. ⚠️ **Database Field Mismatch**:
   - Using `state` field (correct per Bridge)
   - Using `status` field (duplicate of state?)
   - `bridge_transaction_id` should map to Bridge's `id`

**Bridge API Request Structure (from docs):**
```json
{
  "source": {
    "payment_rail": "ach",
    "external_account_id": "ea_..."
  },
  "destination": {
    "payment_rail": "polygon",
    "to_address": "0x...",
    "currency": "usdc"
  },
  "amount": "100.00"
}
```

**Current Implementation Issues:**
- Using `/v0/customers/${customerId}/transfers` instead of `/v0/transfers`
- Bridge needs `customer_id` in request body, not URL path
- Source/destination structure differs from Bridge spec

**Recommended Fixes:**
- ✅ Change endpoint to POST `/v0/transfers`
- ✅ Add `customer_id` to request body
- ✅ Update source/destination structure to match Bridge API
- ✅ Review validation schema for transfer creation

---

#### GET `/api/v1/transfers/[transferId]`
**File:** `src/app/api/v1/transfers/[transferId]/route.ts`
**Bridge Docs:** `.agent/System/bridge.xyz-docs/transfers/get-a-transfer.md`

**Status:** ✅ **Mostly Correct**
- Uses correct Bridge endpoint: GET `/v0/transfers/{transferID}`
- Properly syncs response to database

**Minor Improvements:**
- ⚠️ Could store more complete Bridge response fields
- ✅ Add bridge_raw_data storage for complete response

---

#### GET `/api/v1/transfers` (List)
**File:** `src/app/api/v1/transfers/route.ts`
**Bridge Docs:** `.agent/System/bridge.xyz-docs/transfers/get-all-transfers.md`

**Issues to Fix:**
1. ❌ **Not Using Bridge API**: Implementation queries local database only
2. ❌ **Missing Bridge Sync**: Should fetch from Bridge and sync to local DB
3. ⚠️ **Pagination**: Uses offset-based (page/limit), Bridge uses cursor-based

**Bridge API:**
- **Method:** GET
- **Path:** `/v0/transfers`
- **Query Params:** `limit`, `starting_after`, `ending_before`

**Recommended Fixes:**
- ✅ Add option to fetch from Bridge API
- ✅ Sync Bridge transfers to local database
- ✅ Consider hybrid approach: local DB for speed + Bridge sync button

---

#### POST `/api/v1/transfers/[transferId]/cancel`
**File:** `src/app/api/v1/transfers/[transferId]/cancel/route.ts`
**Bridge Docs:** `.agent/System/bridge.xyz-docs/transfers/delete-a-transfer.md`

**Issues to Fix:**
1. ⚠️ **Endpoint Method**: Bridge uses DELETE, not POST with `/cancel` suffix
2. ❌ **Incorrect Bridge API Call**: Using `/cancel` path which doesn't exist

**Bridge API Specification:**
- **Method:** DELETE (not POST)
- **Path:** `/v0/transfers/{transferID}`
- **No Body Required**

**Current Implementation:**
```typescript
await bridgeClient.post(`/v0/transfers/${transfer.bridge_transaction_id}/cancel`, {...})
```

**Recommended Fixes:**
- ✅ Change to: `bridgeClient.delete(\`/v0/transfers/${transfer.bridge_transaction_id}\`)`
- ✅ Remove request body (reason field)
- ✅ Keep user-facing endpoint as POST for semantic clarity

---

### 3. Webhook Endpoints

#### POST `/api/v1/webhooks/bridge`
**File:** `src/app/api/v1/webhooks/bridge/route.ts`
**Bridge Docs:** `.agent/System/bridge.xyz-docs/webhooks/` (multiple docs)

**Status:** ✅ **Well Implemented**
- Proper HMAC-SHA256 signature verification
- Duplicate event detection
- Event processing with database updates
- Audit trail in `bridge_webhook_logs`

**Minor Improvements:**
- ⚠️ Could add more event types as Bridge adds them
- ✅ Consider adding webhook retry logic for failed events

---

#### POST `/api/v1/webhooks/moon`
**File:** `src/app/api/v1/webhooks/moon/route.ts`
**Moon Docs:** `.agent/System/docs.pay-with-moon/webhooks/`

**Status:** ✅ **Well Implemented**
- Proper HMAC-SHA256 signature verification
- Processes 8 event types
- Updates `cards` and `card_recharge_transactions` tables

**No critical fixes needed.**

---

## Database Schema Validation

### Issues Found:

1. **kyc_profiles Table:**
   - ✅ Has all necessary Bridge customer fields
   - ✅ Has `verification_status` (not being used in GET endpoint)
   - ✅ Has individual capability fields (payin_crypto, etc.)
   - ⚠️ `kyc_status` enum might not match Bridge `status` enum exactly

2. **transactions Table:**
   - ✅ Has `bridge_transaction_id` for Bridge transfers
   - ✅ Has `state` field (matches Bridge terminology)
   - ⚠️ Has `status` field - potential duplication with `state`?
   - ✅ Has `bridge_raw_data` for complete response storage
   - ✅ Has `deposit_tx_hash`, `destination_tx_hash` fields

3. **cards Table:**
   - ✅ Has `moon_card_id` for Moon integration
   - ✅ Has balance fields
   - ✅ Has status fields (frozen, terminated, is_active)

---

## Priority Fixes

### P0 - Critical (Breaking Issues)

1. **Fix TOS Acceptance Link Endpoint**
   - Change to POST `/v0/customers/tos_links`
   - Pass customer_id in body

2. **Fix Transfer Creation Endpoint**
   - Change to POST `/v0/transfers`
   - Update request body structure
   - Add customer_id to payload

3. **Fix Transfer Cancellation**
   - Change to DELETE method for Bridge API call
   - Remove /cancel suffix in Bridge API call

### P1 - High Priority (Missing Features)

4. **Improve Customer GET Endpoint**
   - Return complete Bridge customer object
   - Sync verification_status field
   - Map status correctly to kyc_status

5. **Improve Customer PUT Endpoint**
   - Add residential_address support
   - Sync more fields from Bridge response

6. **Add Bridge Sync to Transfer List**
   - Option to fetch from Bridge API
   - Sync transfers to local database

### P2 - Medium Priority (Enhancements)

7. **Add More Bridge Raw Data Storage**
   - Store complete Bridge responses in bridge_raw_response/bridge_raw_data
   - Useful for debugging and future feature additions

8. **Improve Error Messages**
   - Return more descriptive error messages from Bridge API failures

---

## Implementation Plan

1. **Fix TOS Link Endpoint** (15 min)
2. **Fix Transfer Creation** (30 min)
3. **Fix Transfer Cancellation** (15 min)
4. **Improve Customer Endpoints** (30 min)
5. **Add Bridge Sync to Transfers** (45 min)
6. **Test All Endpoints** (30 min)

**Total Estimated Time:** 2.5 hours

---

## Next Steps

1. Update endpoints based on priority fixes
2. Test with Bridge sandbox API
3. Update API documentation
4. Run TypeScript compilation check
5. Update implementation summary

**Status:** Ready for implementation
