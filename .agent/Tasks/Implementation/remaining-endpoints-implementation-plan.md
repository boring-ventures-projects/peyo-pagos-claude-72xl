# Remaining Endpoints Implementation Plan

**Created:** 2025-10-12
**Updated:** 2025-10-12 (Verification Complete)
**Status:** In Progress
**Goal:** Complete all remaining P3 authentication endpoints (4 total)

---

## Overview

This document tracks the implementation of the final 4 authentication endpoints needed to complete the backend API before moving to the testing phase.

**VERIFICATION COMPLETE:** All P0, P1, and P2 endpoints (43 total) are already implemented. Only 4 P3 auth endpoints remain.

**Total Endpoints to Implement:** 4
- **P3 (Nice-to-Have):** 4 authentication endpoints

**Estimated Time:** 2-3 hours
**Target Completion:** 2025-10-12

---

## Implementation Status Summary

### ✅ Already Implemented (43/43 P0, P1, P2 endpoints)

All profile, wallet, virtual account, transaction, card, and document management endpoints are **complete**.

Verified implementations include:
- ✅ PATCH /api/v1/users/me - Profile updates (lines 156-277)
- ✅ DELETE /api/v1/users/me - Account deletion (lines 291-339)
- ✅ POST /api/v1/users/me/profile-image - Profile image upload
- ✅ POST /api/v1/wallets - Wallet creation (lines 34-168)
- ✅ GET /api/v1/virtual-accounts - List virtual accounts (lines 56-219)
- ✅ POST /api/v1/virtual-accounts - Create virtual account (lines 235-378)
- ✅ GET /api/v1/virtual-accounts/{accountId}/transactions - Virtual account activity
- ✅ GET /api/v1/transactions - Unified transaction history (lines 21-259)
- ✅ GET /api/v1/transactions/{transactionId} - Transaction details
- ✅ GET /api/v1/cards/{cardId}/transactions - Card transactions
- ✅ POST /api/v1/users/kyc/documents/upload - Document upload
- ✅ GET /api/v1/users/kyc/documents/{documentId} - Document retrieval
- ✅ DELETE /api/v1/users/kyc/documents/{documentId} - Document deletion

**All P0, P1, and P2 endpoints are production-ready.**

---

## Implementation Checklist

### P3 - Authentication Endpoints (4 endpoints - REMAINING)

#### 14. POST /api/v1/auth/logout ⏳
- [ ] Create route handler: `src/app/api/v1/auth/logout/route.ts`
- [ ] Implement Supabase Auth logout
- [ ] Clear session data
- [ ] Test endpoint
- [ ] Document endpoint

**Database Tables:** `user_sessions` (optional)
**External APIs:** Supabase Auth
**Priority:** LOW

---

#### 15. POST /api/v1/auth/refresh ⏳
- [ ] Create route handler: `src/app/api/v1/auth/refresh/route.ts`
- [ ] Implement Supabase Auth token refresh
- [ ] Return new access token
- [ ] Test endpoint
- [ ] Document endpoint

**Database Tables:** None
**External APIs:** Supabase Auth
**Priority:** LOW

---

#### 16. POST /api/v1/auth/forgot-password ⏳
- [ ] Create route handler: `src/app/api/v1/auth/forgot-password/route.ts`
- [ ] Implement Supabase Auth password reset email
- [ ] Test endpoint
- [ ] Document endpoint

**Database Tables:** None
**External APIs:** Supabase Auth
**Priority:** LOW

---

#### 17. POST /api/v1/auth/verify-otp ⏳
- [ ] Create route handler: `src/app/api/v1/auth/verify-otp/route.ts`
- [ ] Implement Supabase Auth OTP verification
- [ ] Test endpoint
- [ ] Document endpoint

**Database Tables:** None
**External APIs:** Supabase Auth
**Priority:** LOW

---

## Implementation Order

### Phase 1: P3 Authentication Endpoints (Today)
1. POST /api/v1/auth/logout
2. POST /api/v1/auth/refresh
3. POST /api/v1/auth/forgot-password
4. POST /api/v1/auth/verify-otp

**Target:** 4 endpoints (2-3 hours)
**Status:** Ready to implement

---

## Technical Requirements

### Authentication
- All endpoints require JWT authentication via `verifyAuth(request)`
- User ownership verification for user-specific resources
- Admin role check for admin endpoints (N/A for these endpoints)

### Validation
- Use Zod schemas for all request validation
- Validate file uploads (size, type, content)
- Validate pagination parameters
- Validate query filters

### Error Handling
- Use standardized error response format
- Proper HTTP status codes
- Detailed error messages for validation failures
- Log all errors

### Database Operations
- Use Prisma for all database operations
- Use transactions for multi-table operations
- Store raw API responses in JSON fields
- Proper indexing for query performance

### External API Integration
- Bridge.xyz: Use `bridgeClient` from `lib/api/bridge.ts`
- Moon API: Use `moonClient` from `lib/api/moon.ts`
- Supabase Storage: Use `supabaseAdmin` for server-side operations
- Timeout handling (30 seconds)
- Request/response logging

### File Upload Requirements
- **Profile Images:**
  - Max size: 5MB
  - Allowed types: jpg, png, jpeg
  - Storage bucket: `profile-images`
  - Generate thumbnail (optional)

- **KYC Documents:**
  - Max size: 10MB
  - Allowed types: jpg, png, pdf
  - Storage bucket: `kyc-documents`
  - Secure access (signed URLs)

---

## Documentation Requirements

For each endpoint, create:
1. **Route Handler** - Complete implementation with JSDoc comments
2. **Validation Schema** - Zod schema with all validations
3. **API Documentation** - Request/response examples, error codes
4. **Bridge/Moon Reference** - Link to official API docs (if applicable)

---

## Testing Checklist

For each endpoint:
- [ ] Test with valid request
- [ ] Test with invalid authentication
- [ ] Test with invalid validation
- [ ] Test with missing required fields
- [ ] Test error scenarios
- [ ] Test with Postman/curl
- [ ] Verify database updates
- [ ] Verify external API calls

---

## Success Criteria

- [ ] All 4 P3 auth endpoints implemented
- [ ] All endpoints have validation schemas
- [ ] All endpoints properly authenticated (where applicable)
- [ ] All endpoints documented
- [ ] Supabase Auth integration working correctly
- [ ] TypeScript compilation successful
- [ ] No linting errors
- [ ] Manual testing completed
- [ ] Documentation updated to show 100% completion (56/56 endpoints)

---

## Related Documentation

- **Bridge.xyz API Docs:** `.agent/System/bridge.xyz-docs/`
- **Moon API Docs:** `.agent/System/docs.pay-with-moon/`
- **Database Schema:** `dashboard-peyo-pagos/prisma/schema.prisma`
- **Existing Endpoints:** Check other route files for patterns
- **Validation Patterns:** `src/lib/validations/`
- **API Client Patterns:** `src/lib/api/`

---

**Status:** Ready to begin implementation
**Next Step:** Start with Phase 1 high-priority endpoints
**Estimated Completion:** 2025-10-14
