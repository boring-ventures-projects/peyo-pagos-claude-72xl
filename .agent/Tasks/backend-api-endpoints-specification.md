# Backend API Endpoints Specification

**Project:** Peyo Pagos Backend API
**Version:** 1.2.0
**Last Updated:** 2025-10-12
**Status:** Webhooks & Config Removed

## Overview

This document provides a comprehensive specification of all backend API endpoints required for the Peyo Pagos fintech application. The endpoints are organized by functional domain and prioritized based on business criticality.

The API follows RESTful conventions with versioned routes (`/api/v1/`), standardized response formats, JWT authentication, and Zod validation schemas.

### Mobile App Alignment (Updated 2025-10-12)

This specification has been validated against the mobile app codebase analysis:
- **Total Endpoints Specified:** 56 (reduced from 64)
- **Mobile Bridge.xyz Endpoints Used:** 24 unique endpoints
- **Mobile Moon API Integration:** 3+ endpoints
- **Removed:** Webhooks (2) + Config endpoints (3) = 5 total removed

**Key Finding:** Mobile app directly queries Supabase for configuration data (countries, economic activities) rather than calling backend API endpoints. These have been removed from the specification.

**Reference:** See `.agent/Analysis/peyo-app-api-usage-analysis.md` for complete mobile service analysis.

---

## Table of Contents

- [A. Core KYC Flow Endpoints](#a-core-kyc-flow-endpoints)
- [B. Bridge.xyz Customer Management](#b-bridgexyz-customer-management)
- [C. User Profile & Data Management](#c-user-profile--data-management)
- [D. KYC Document Management](#d-kyc-document-management)
- [E. Address Book Management](#e-address-book-management)
- [F. User Authentication & Session](#f-user-authentication--session)
- [G. Bridge Compliance & International](#g-bridge-compliance--international)
- [H. Wallet Management](#h-wallet-management)
- [I. Virtual Accounts](#i-virtual-accounts)
- [J. Cards Management](#j-cards-management)
- [K. Transfers & Transactions](#k-transfers--transactions)
- [L. Transaction History & Sync](#l-transaction-history--sync)
- [M. External Accounts](#m-external-accounts)
- [N. Admin & Dashboard Endpoints](#n-admin--dashboard-endpoints)
- [O. Utility & Health Endpoints](#o-utility--health-endpoints)
- [Priority Matrix](#priority-matrix)
- [Implementation Guidelines](#implementation-guidelines)

---

## A. Core KYC Flow Endpoints

### 1. POST /api/v1/users/kyc/progress
**Purpose:** Create initial KYC profile after Supabase Auth registration
**Authentication:** Required (JWT)
**Use Case:** Links authenticated user with KYC profile, initializes KYC flow
**Request Body:**
```json
{
  "userId": "uuid",
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phone": "string",
  "step": 0
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "kycProfileId": "uuid",
    "currentStep": 0,
    "createdAt": "ISO8601"
  }
}
```
**Related Database Tables:** `kyc_profiles`, `profiles`
**Bridge.xyz Reference:** Customer creation prerequisite

---

### 2. PUT /api/v1/users/kyc/progress/{id}
**Purpose:** Update KYC progress after each step completion
**Authentication:** Required (JWT)
**Use Case:** Step-by-step data collection (steps 1-7 in KYC flow)
**Request Body (varies by step):**
```json
{
  "step": 1,
  "data": {
    // Step 1: Personal Info
    "firstName": "string",
    "lastName": "string",
    "birthDate": "YYYY-MM-DD",
    "nationality": "string"
  }
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "kycProfileId": "uuid",
    "currentStep": 1,
    "nextStep": 2,
    "updatedAt": "ISO8601"
  }
}
```
**Related Database Tables:** `kyc_profiles`, `addresses`, `identifying_info`
**Bridge.xyz Reference:** Pre-submission data collection

---

### 3. POST /api/v1/users/{id}/kyc/submit
**Purpose:** Submit complete KYC to Bridge.xyz (final step)
**Authentication:** Required (JWT)
**Use Case:** Converts and uploads documents to Bridge, creates Bridge customer
**Request Body:**
```json
{
  "kycProfileId": "uuid"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "bridgeCustomerId": "string",
    "verificationStatus": "pending" | "active" | "rejected",
    "submittedAt": "ISO8601"
  }
}
```
**Related Database Tables:** `kyc_profiles`, `profiles`
**Bridge.xyz Reference:** POST /v0/customers

---

### 4. GET /api/v1/users/{id}
**Purpose:** Get user profile + KYC status
**Authentication:** Required (JWT)
**Use Case:** Mobile app re-entry to determine next screen, dashboard user details
**Query Parameters:**
- `include`: `kyc`, `bridge`, `wallets` (comma-separated)
**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "kycStatus": "not_started" | "in_progress" | "completed" | "rejected",
    "currentKycStep": 0-7,
    "bridgeCustomerId": "string" | null,
    "createdAt": "ISO8601"
  }
}
```
**Related Database Tables:** `profiles`, `kyc_profiles`

---

### 5. GET /api/v1/users
**Purpose:** Paginated list of all users (dashboard)
**Authentication:** Required (Admin JWT)
**Use Case:** Dashboard user management, search, filtering
**Query Parameters:**
- `page`: number (default: 1)
- `limit`: number (default: 20, max: 100)
- `status`: `active` | `inactive` | `suspended` | `deleted`
- `kycStatus`: `not_started` | `in_progress` | `completed` | `rejected`
- `search`: string (searches email, name, phone)
- `sortBy`: `createdAt` | `email` | `kycStatus`
- `sortOrder`: `asc` | `desc`

**Response:**
```json
{
  "success": true,
  "data": {
    "users": [...],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8
    }
  }
}
```
**Related Database Tables:** `profiles`, `kyc_profiles`

---

## B. Bridge.xyz Customer Management

### 6. POST /api/v1/bridge/customers
**Purpose:** Create Bridge customer (proxied from Bridge API)
**Authentication:** Required (Server-side, internal call)
**Use Case:** Called internally after KYC completion
**Request Body:**
```json
{
  "type": "individual",
  "email": "string",
  "first_name": "string",
  "last_name": "string",
  "phone": "string",
  "residential_address": {
    "street_line_1": "string",
    "street_line_2": "string",
    "city": "string",
    "subdivision": "string",
    "postal_code": "string",
    "country": "string"
  },
  "identifying_info": {
    "type": "national_id",
    "issuing_country": "string",
    "number": "string",
    "image_front": "base64",
    "image_back": "base64"
  }
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "id": "bridge_customer_id",
    "verification_status": "pending",
    "requirements_due": []
  }
}
```
**Bridge.xyz Reference:** POST /v0/customers

---

### 7. PUT /api/v1/bridge/customers/{bridgeCustomerId}
**Purpose:** Update Bridge customer information
**Authentication:** Required (JWT)
**Use Case:** Update customer details post-creation
**Request Body:**
```json
{
  "email": "string",
  "phone": "string",
  "residential_address": { ... }
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "id": "bridge_customer_id",
    "updated_at": "ISO8601"
  }
}
```
**Bridge.xyz Reference:** PATCH /v0/customers/{id}

---

### 8. GET /api/v1/bridge/customers/{bridgeCustomerId}
**Purpose:** Get Bridge customer details
**Authentication:** Required (JWT)
**Use Case:** Sync Bridge status with local database
**Response:**
```json
{
  "success": true,
  "data": {
    "id": "bridge_customer_id",
    "verification_status": "active",
    "kyc_status": "approved",
    "requirements_due": [],
    "created_at": "ISO8601"
  }
}
```
**Bridge.xyz Reference:** GET /v0/customers/{id}

---

### 9. GET /api/v1/bridge/customers/{bridgeCustomerId}/transfers
**Purpose:** Get all transfers for a Bridge customer
**Authentication:** Required (JWT)
**Use Case:** Transfer history, transaction reconciliation
**Query Parameters:**
- `limit`: number (default: 20)
- `starting_after`: cursor for pagination
- `ending_before`: cursor for pagination
- `state`: `awaiting_funds` | `processing` | `completed` | `failed`
- `tx_hash`: transaction hash filter

**Response:**
```json
{
  "success": true,
  "data": {
    "transfers": [...],
    "pagination": {
      "has_more": true,
      "starting_after": "cursor",
      "ending_before": "cursor"
    }
  }
}
```
**Bridge.xyz Reference:** GET /v0/customers/{id}/transfers

---

### 10. GET /api/v1/bridge/customers/{bridgeCustomerId}/tos-acceptance-link
**Purpose:** Request Terms of Service acceptance link
**Authentication:** Required (JWT)
**Use Case:** Customers needing TOS compliance
**Response:**
```json
{
  "success": true,
  "data": {
    "url": "https://bridge.xyz/tos/...",
    "expires_at": "ISO8601"
  }
}
```
**Bridge.xyz Reference:** POST /v0/customers/{id}/tos_acceptance_link

---

## C. User Profile & Data Management

### 11. GET /api/v1/users/me
**Purpose:** Get current authenticated user's profile
**Authentication:** Required (JWT)
**Use Case:** Profile screen, dashboard header
**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "email": "string",
    "firstName": "string",
    "lastName": "string",
    "phone": "string",
    "profileImageUrl": "string",
    "kycStatus": "completed",
    "bridgeCustomerId": "string",
    "createdAt": "ISO8601"
  }
}
```

---

### 12. PATCH /api/v1/users/me
**Purpose:** Update current user's profile information
**Authentication:** Required (JWT)
**Use Case:** Edit profile screen
**Request Body:**
```json
{
  "firstName": "string",
  "lastName": "string",
  "phone": "string",
  "preferences": {
    "language": "en",
    "currency": "USD",
    "notifications": true
  }
}
```

---

### 13. POST /api/v1/users/me/profile-image
**Purpose:** Upload user profile image to Supabase Storage
**Authentication:** Required (JWT)
**Use Case:** Profile picture update
**Request Body:** multipart/form-data
- `file`: image file (max 5MB, jpg/png)

**Response:**
```json
{
  "success": true,
  "data": {
    "profileImageUrl": "https://storage.supabase.co/..."
  }
}
```

---

### 14. DELETE /api/v1/users/me
**Purpose:** Soft delete user account
**Authentication:** Required (JWT)
**Use Case:** Account deletion, GDPR compliance
**Response:**
```json
{
  "success": true,
  "message": "Account deleted successfully"
}
```
**Note:** Soft delete - updates status to 'deleted', retains data for compliance

---

## D. KYC Document Management

### 15. POST /api/v1/users/kyc/documents/upload
**Purpose:** Upload KYC documents to Supabase Storage
**Authentication:** Required (JWT)
**Use Case:** ID front, ID back, selfie upload during KYC flow
**Request Body:** multipart/form-data
- `document_type`: `id_front` | `id_back` | `selfie`
- `file`: image file (max 10MB, jpg/png/pdf)

**Response:**
```json
{
  "success": true,
  "data": {
    "documentId": "uuid",
    "storageUrl": "string",
    "documentType": "id_front",
    "uploadedAt": "ISO8601"
  }
}
```
**Validation:**
- File type: jpg, png, pdf
- Max size: 10MB
- Basic image quality check

---

### 16. GET /api/v1/users/kyc/documents/{documentId}
**Purpose:** Get signed URL for document access
**Authentication:** Required (Admin JWT)
**Use Case:** Compliance review, admin verification
**Response:**
```json
{
  "success": true,
  "data": {
    "signedUrl": "https://storage.supabase.co/...",
    "expiresAt": "ISO8601"
  }
}
```
**Note:** Time-limited access URL (15 minutes)

---

### 17. DELETE /api/v1/users/kyc/documents/{documentId}
**Purpose:** Delete document from storage
**Authentication:** Required (JWT)
**Use Case:** Re-upload scenarios, document replacement
**Response:**
```json
{
  "success": true,
  "message": "Document deleted successfully"
}
```

---

## E. Address Book Management

### 18. GET /api/v1/users/me/address-book
**Purpose:** Get user's saved crypto addresses and contacts
**Authentication:** Required (JWT)
**Use Case:** Quick transfer destination selection
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "label": "Mom's wallet",
      "address": "0x...",
      "currency": "ETH",
      "network": "ethereum",
      "createdAt": "ISO8601"
    }
  ]
}
```

---

### 19. POST /api/v1/users/me/address-book
**Purpose:** Add new address to address book
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "label": "string",
  "address": "string",
  "currency": "ETH" | "BTC" | "USDC",
  "network": "ethereum" | "bitcoin" | "polygon"
}
```

---

### 20. PUT /api/v1/users/me/address-book/{id}
**Purpose:** Update address book entry
**Authentication:** Required (JWT)

---

### 21. DELETE /api/v1/users/me/address-book/{id}
**Purpose:** Remove address from address book
**Authentication:** Required (JWT)

---

## F. User Authentication & Session

### 22. POST /api/v1/auth/register
**Purpose:** Create Supabase Auth user + initial profile
**Authentication:** None (public endpoint)
**Use Case:** User registration flow
**Request Body:**
```json
{
  "email": "string",
  "password": "string",
  "firstName": "string",
  "lastName": "string",
  "phone": "string"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "email": "string",
    "accessToken": "jwt",
    "refreshToken": "jwt"
  }
}
```
**Side Effect:** Triggers POST /users/kyc/progress internally

---

### 23. POST /api/v1/auth/login
**Purpose:** Authenticate user with Supabase
**Authentication:** None (public endpoint)
**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "accessToken": "jwt",
    "refreshToken": "jwt",
    "expiresAt": "ISO8601"
  }
}
```

---

### 24. POST /api/v1/auth/logout
**Purpose:** Invalidate session
**Authentication:** Required (JWT)

---

### 25. POST /api/v1/auth/refresh
**Purpose:** Refresh expired JWT token
**Authentication:** Required (Refresh Token)
**Request Body:**
```json
{
  "refreshToken": "jwt"
}
```

---

### 26. POST /api/v1/auth/forgot-password
**Purpose:** Send password reset email via Supabase
**Authentication:** None (public endpoint)
**Request Body:**
```json
{
  "email": "string"
}
```

---

### 27. POST /api/v1/auth/verify-otp
**Purpose:** Verify OTP for phone/email verification
**Authentication:** None (public endpoint)
**Use Case:** Registration flow OTP verification
**Request Body:**
```json
{
  "email": "string",
  "otp": "string"
}
```

---

## G. Bridge Compliance & International

### 28. POST /api/v1/bridge/compliance/check
**Purpose:** Perform compliance check for international transfer
**Authentication:** Required (JWT)
**Use Case:** Pre-transfer KYC, sanctions, AML screening
**Request Body:**
```json
{
  "customerId": "string",
  "amount": "string",
  "sourceCurrency": "usd",
  "destinationCurrency": "mxn",
  "paymentRail": "spei",
  "destination": {
    "address": { ... }
  }
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "overallStatus": "compliant" | "non_compliant" | "requires_review",
    "checks": [
      {
        "checkType": "kyc" | "sanctions" | "aml",
        "status": "passed" | "failed" | "requires_review",
        "riskScore": 25,
        "findings": []
      }
    ],
    "reviewRequired": false,
    "blockedReasons": []
  }
}
```

---

### 29. GET /api/v1/bridge/compliance/{transferId}/status
**Purpose:** Get compliance status for existing transfer
**Authentication:** Required (JWT)

---

### 30. GET /api/v1/bridge/compliance/regional-requirements/{region}
**Purpose:** Get regional compliance requirements
**Authentication:** Required (JWT)
**Path Parameters:**
- `region`: `us` | `eu` | `mx` | `ca` | `uk` | `br` | `in` | `global`

**Response:**
```json
{
  "success": true,
  "data": {
    "region": "us",
    "requirements": {
      "kycLevel": "full",
      "documentsRequired": ["Government ID", "Proof of Address"],
      "reportingThreshold": {
        "amount": "10000",
        "currency": "usd"
      }
    },
    "restrictions": {
      "blockedCountries": ["IR", "KP"],
      "restrictedAmounts": {
        "minimum": "10",
        "maximum": "100000"
      }
    }
  }
}
```

---

## H. Wallet Management

### 31. GET /api/v1/wallets
**Purpose:** Get all user wallets (crypto + fiat)
**Authentication:** Required (JWT)
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "walletId": "uuid",
      "currency": "ETH",
      "network": "ethereum",
      "balance": "1.25",
      "bridgeWalletId": "string",
      "address": "0x...",
      "type": "hot" | "cold"
    }
  ]
}
```

---

### 32. POST /api/v1/wallets
**Purpose:** Create new wallet for user
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "currency": "ETH" | "BTC" | "USDC",
  "network": "ethereum" | "bitcoin" | "polygon",
  "type": "hot" | "cold"
}
```

---

### 33. GET /api/v1/wallets/{walletId}/balance
**Purpose:** Get current wallet balance
**Authentication:** Required (JWT)
**Response:**
```json
{
  "success": true,
  "data": {
    "balance": "1.25",
    "balanceUsd": "2500.00",
    "lastUpdated": "ISO8601"
  }
}
```

---

### 34. GET /api/v1/wallets/{walletId}/history
**Purpose:** Get wallet transaction history
**Authentication:** Required (JWT)
**Query Parameters:**
- `page`: number
- `limit`: number
- `dateFrom`: ISO8601
- `dateTo`: ISO8601
- `type`: `deposit` | `withdrawal` | `transfer`

---

## I. Virtual Accounts

### 35. GET /api/v1/virtual-accounts
**Purpose:** Get user's virtual banking accounts
**Authentication:** Required (JWT)
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "accountId": "uuid",
      "accountNumber": "string",
      "routingNumber": "string",
      "iban": "string",
      "currency": "usd",
      "balance": "1000.00",
      "status": "active"
    }
  ]
}
```

---

### 36. POST /api/v1/virtual-accounts
**Purpose:** Create new virtual account
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "currency": "usd" | "eur" | "gbp",
  "accountType": "checking" | "savings"
}
```

---

### 37. GET /api/v1/virtual-accounts/{accountId}/transactions
**Purpose:** Get virtual account transactions
**Authentication:** Required (JWT)

---

## J. Cards Management

### 38. GET /api/v1/cards
**Purpose:** Get user's virtual/physical cards
**Authentication:** Required (JWT)
**Response:**
```json
{
  "success": true,
  "data": [
    {
      "cardId": "uuid",
      "last4": "1234",
      "brand": "visa",
      "type": "virtual" | "physical",
      "status": "active" | "frozen" | "cancelled",
      "balance": "500.00",
      "expiryDate": "MM/YY"
    }
  ]
}
```

---

### 39. POST /api/v1/cards
**Purpose:** Create new card via Moon API
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "type": "virtual" | "physical",
  "spendingLimits": {
    "daily": "1000",
    "monthly": "5000"
  }
}
```

---

### 40. GET /api/v1/cards/{cardId}/transactions
**Purpose:** Get card transaction history
**Authentication:** Required (JWT)

---

### 41. POST /api/v1/cards/{cardId}/top-up
**Purpose:** Add funds to card
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "amount": "100.00",
  "sourceWalletId": "uuid"
}
```

---

### 42. PATCH /api/v1/cards/{cardId}/status
**Purpose:** Update card status
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "action": "freeze" | "unfreeze" | "cancel"
}
```

---

## K. Transfers & Transactions

### 43. POST /api/v1/transfers
**Purpose:** Create new transfer (crypto-fiat or fiat-crypto)
**Authentication:** Required (JWT)
**Use Case:** Bridge.xyz transfer creation with compliance check
**Request Body:**
```json
{
  "source": {
    "type": "wallet" | "external_account",
    "id": "uuid"
  },
  "destination": {
    "type": "wallet" | "external_account" | "crypto_address",
    "id": "uuid",
    "address": "0x..."
  },
  "amount": "100.00",
  "currency": "usd"
}
```
**Response:**
```json
{
  "success": true,
  "data": {
    "transferId": "uuid",
    "state": "awaiting_funds",
    "estimatedCompletionTime": "ISO8601",
    "fees": "2.50"
  }
}
```

---

### 44. GET /api/v1/transfers/{transferId}
**Purpose:** Get transfer details and status
**Authentication:** Required (JWT)
**Response:**
```json
{
  "success": true,
  "data": {
    "transferId": "uuid",
    "state": "awaiting_funds" | "processing" | "completed" | "failed",
    "amount": "100.00",
    "currency": "usd",
    "createdAt": "ISO8601",
    "completedAt": "ISO8601"
  }
}
```

---

### 45. GET /api/v1/transfers
**Purpose:** Get user's transfer history
**Authentication:** Required (JWT)
**Query Parameters:**
- `status`: filter by state
- `dateFrom`, `dateTo`: date range
- `currency`: filter by currency

---

### 46. POST /api/v1/transfers/{transferId}/cancel
**Purpose:** Cancel pending transfer
**Authentication:** Required (JWT)
**Note:** Only for transfers in 'awaiting_funds' state

---

## L. Transaction History & Sync

### 47. GET /api/v1/transactions
**Purpose:** Get unified transaction history (all sources)
**Authentication:** Required (JWT)
**Use Case:** Combined wallet txs, card txs, transfers, deposits, withdrawals
**Query Parameters:**
- `page`, `limit`: pagination
- `type`: `all` | `wallet` | `card` | `transfer` | `deposit` | `withdrawal`
- `dateFrom`, `dateTo`: date range
- `search`: search by description, amount, recipient

**Response:**
```json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "id": "uuid",
        "type": "transfer",
        "amount": "100.00",
        "currency": "usd",
        "status": "completed",
        "description": "Transfer to wallet",
        "timestamp": "ISO8601"
      }
    ],
    "pagination": { ... }
  }
}
```

---

### 48. GET /api/v1/transactions/{transactionId}
**Purpose:** Get single transaction details
**Authentication:** Required (JWT)
**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "type": "transfer",
    "amount": "100.00",
    "currency": "usd",
    "fees": "2.50",
    "exchangeRate": "1.05",
    "source": { ... },
    "destination": { ... },
    "status": "completed",
    "timestamp": "ISO8601"
  }
}
```

---

## M. External Accounts

### 49. GET /api/v1/external-accounts
**Purpose:** Get user's linked bank accounts
**Authentication:** Required (JWT)

---

### 50. POST /api/v1/external-accounts
**Purpose:** Link new bank account via Bridge
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "accountNumber": "string",
  "routingNumber": "string",
  "accountType": "checking" | "savings",
  "bankName": "string"
}
```

---

### 51. DELETE /api/v1/external-accounts/{accountId}
**Purpose:** Unlink bank account
**Authentication:** Required (JWT)

---

### 52. POST /api/v1/external-accounts/{accountId}/verify
**Purpose:** Verify bank account with micro-deposits
**Authentication:** Required (JWT)
**Request Body:**
```json
{
  "amount1": "0.12",
  "amount2": "0.34"
}
```

---

## N. Admin & Dashboard Endpoints

### 53. GET /api/v1/admin/users
**Purpose:** Admin-only: Get all users with filters
**Authentication:** Required (Admin JWT)
**Query Parameters:** Enhanced search, bulk operations

---

### 54. PATCH /api/v1/admin/users/{userId}/status
**Purpose:** Admin-only: Update user status
**Authentication:** Required (Admin JWT)
**Request Body:**
```json
{
  "action": "disable" | "enable" | "flag_for_review",
  "reason": "string"
}
```

---

### 55. GET /api/v1/admin/kyc/pending
**Purpose:** Admin-only: Get KYC profiles needing review
**Authentication:** Required (Admin JWT)

---

### 56. POST /api/v1/admin/kyc/{kycId}/approve
**Purpose:** Admin-only: Manually approve KYC
**Authentication:** Required (Admin JWT)

---

### 57. POST /api/v1/admin/kyc/{kycId}/reject
**Purpose:** Admin-only: Reject KYC with reason
**Authentication:** Required (Admin JWT)
**Request Body:**
```json
{
  "reason": "string",
  "requiresResubmission": true
}
```

---

### 58. GET /api/v1/admin/analytics/dashboard
**Purpose:** Admin-only: Dashboard analytics
**Authentication:** Required (Admin JWT)
**Response:**
```json
{
  "success": true,
  "data": {
    "totalUsers": 1500,
    "kycCompletionRate": 85.5,
    "transactionVolume": "150000.00",
    "activeCards": 450
  }
}
```

---

## O. Utility & Health Endpoints

### 59. GET /api/v1/health
**Purpose:** Health check endpoint
**Authentication:** None (public endpoint)
**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "database": "connected",
    "bridge": "connected",
    "moon": "connected",
    "timestamp": "ISO8601"
  }
}
```

---

## ~~Q. Config Endpoints~~ **REMOVED**

**Note:** Config endpoints (countries, currencies, economic-activities) have been removed from the specification based on mobile app analysis (2025-10-12).

**Reason:** Mobile app directly queries Supabase tables for this data:
- Countries: `countries` table
- Economic Activities: `economic_activities` table
- Currencies: Hardcoded in mobile app

No backend API endpoints needed for this data.

---

## Priority Matrix

### P0 - Critical (Core KYC Flow)
Must be implemented first for MVP functionality:
- Endpoints 1-5: Core KYC flow
- Endpoints 22-23: Auth (register, login)
- Endpoint 61: Health check

**Estimated Development Time:** 2-3 weeks

---

### P1 - High Priority (Bridge Integration)
Required for core fintech functionality:
- Endpoints 6-10: Bridge customer management
- Endpoints 28-30: Compliance checks
- Endpoints 43-46: Transfers

**Estimated Development Time:** 2-3 weeks

---

### P2 - Medium Priority (User Features)
Essential for complete user experience:
- Endpoints 11-21: Profile & address book
- Endpoints 31-42: Wallets & cards
- Endpoints 47-52: Transaction history & external accounts
- Endpoints 15-17: Document management

**Estimated Development Time:** 4-5 weeks

---

### P3 - Nice-to-Have (Admin & Advanced)
Important for operations but not blocking users:
- Endpoints 53-58: Admin dashboard
- Endpoints 24-27: Additional auth features (logout, refresh, forgot password)

**Estimated Development Time:** 2-3 weeks

**Note:** Config endpoints (62-64) removed as mobile uses Supabase directly

---

## Implementation Guidelines

### Standard Response Format
All endpoints should return responses in this format:

```json
{
  "success": true,
  "data": { ... },
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message",
    "details": { ... }
  }
}
```

### Authentication
- Use Supabase JWT tokens in Authorization header
- Format: `Authorization: Bearer {token}`
- Validate JWT on all protected endpoints
- Implement role-based access control (RBAC) for admin endpoints

### Validation
- Use Zod schemas for all request validation
- Store schemas in `src/lib/validations/`
- Return detailed validation errors with field-level messages

### Error Handling
- Use standardized error codes (see error code table)
- Log all errors to monitoring system
- Never expose sensitive information in error messages

### Rate Limiting
- Implement rate limiting per endpoint
- Public endpoints: 100 requests/15 minutes per IP
- Authenticated endpoints: 1000 requests/15 minutes per user
- Admin endpoints: 5000 requests/15 minutes per admin

### Documentation
- Each endpoint must have OpenAPI/Swagger documentation
- Include request/response examples
- Document all error scenarios
- Maintain Postman collection

### Testing
- Unit tests for all business logic
- Integration tests for all endpoints
- E2E tests for critical user flows
- Minimum 80% code coverage

### Versioning
- All endpoints use `/api/v1/` prefix
- Breaking changes require new version (`/api/v2/`)
- Maintain previous version for 6 months after new version release

### Bridge.xyz Proxy Pattern
For Bridge-related endpoints, follow this pattern:
1. Validate request on backend
2. Perform compliance checks if needed
3. Proxy request to Bridge.xyz with service role key
4. Store response in database
5. Return sanitized response to client

### Database Operations
- Use Prisma for all database operations
- Implement database transactions for multi-table operations
- Use connection pooling (via `DATABASE_URL`)
- Use direct connections for migrations (via `DIRECT_URL`)

---

## Related Documentation

- [Bridge.xyz API Documentation](.agent/System/bridge.xyz-docs/)
- [Mobile App Analysis](.agent/Analysis/peyo-app-api-usage-analysis.md)
- [Documentation Cleanup Report](.agent/Analysis/documentation-cleanup-report.md)
- [Database Schema](.agent/System/database_schema.md)
- [Project Architecture](.agent/System/project_architecture.md)
- [Implementation Status](.agent/IMPLEMENTATION_STATUS.md)

---

## Endpoint Count Summary

### By Priority

| Priority | Endpoints | Status | Notes |
|----------|-----------|--------|-------|
| **P0** | 9 | ✅ Nearly Complete (8/9) | Core KYC + Auth + Health |
| **P1** | 10 | 🔄 Partial (6/10) | Bridge integration, needs validation |
| **P2** | 27 | ❌ Pending | User features, wallets, cards |
| **P3** | 10 | ❌ Pending | Admin + additional auth |
| **Removed** | 5 | N/A | Webhooks (2) + Config endpoints (3) |
| **Total** | **56** | 25% (14/56) | Active development |

### By Category

| Category | Endpoints | Mobile Usage | Priority |
|----------|-----------|--------------|----------|
| KYC Flow | 5 | ✅ Critical | P0 |
| Authentication | 6 | ✅ Critical | P0, P3 |
| Bridge Customers | 5 | ✅ High | P1 |
| User Profile | 4 | ✅ Medium | P2 |
| Address Book | 4 | ✅ Medium | P2 |
| KYC Documents | 3 | ✅ Medium | P2 |
| Bridge Compliance | 3 | ⚠️ Used indirectly | P1 |
| Wallets | 4 | ✅ High | P2 |
| Virtual Accounts | 3 | ✅ High | P2 |
| Cards (Moon) | 5 | ✅ High | P2 |
| Transfers | 4 | ✅ High | P1 |
| Transactions | 2 | ✅ High | P2 |
| External Accounts | 4 | ✅ High | P2 |
| ~~Webhooks~~ | ~~2~~ | ❌ Removed | N/A |
| Admin | 6 | ⚠️ Dashboard only | P3 |
| Utility | 1 | ✅ Critical | P0 |
| ~~Config~~ | ~~3~~ | ❌ Removed | N/A |

---

## Changes from v1.0.0

### Removed (v1.2.0 - 2025-10-12)

**Webhooks (2 endpoints):**
1. **POST /api/v1/webhooks/bridge** (Endpoint 53)
   - **Reason:** Webhooks are configured via Bridge dashboard, not via backend API
   - **Impact:** None - webhook handlers managed separately from API endpoints

2. **POST /api/v1/webhooks/moon** (Endpoint 54)
   - **Reason:** Webhooks are configured via Moon dashboard, not via backend API
   - **Impact:** None - webhook handlers managed separately from API endpoints

**Config Endpoints (3 endpoints):**
3. **GET /api/v1/config/countries** (Endpoint 62)
   - **Reason:** Mobile app queries Supabase `countries` table directly
   - **Impact:** None - endpoint was never called from mobile

4. **GET /api/v1/config/currencies** (Endpoint 63)
   - **Reason:** Not used by mobile app
   - **Impact:** None - currencies hardcoded in mobile

5. **GET /api/v1/config/economic-activities** (Endpoint 64)
   - **Reason:** Mobile app queries Supabase `economic_activities` table directly
   - **Impact:** None - endpoint was never called from mobile

### Updated (v1.2.0)

- Priority matrix to reflect removal of webhook + config endpoints
- Total endpoint count: 64 → 56 (removed 5 + renumbered remaining)
- P1 endpoints: 15 → 10 (removed 2 webhooks + renumbered)
- Added note about webhook configuration via dashboards
- Updated related documentation links

---

## Next Steps

### Immediate Actions

1. ✅ **Specification Updated** - Webhooks + config endpoints removed (v1.2.0)
2. ✅ **IMPLEMENTATION_STATUS.md Updated** - Removed webhook endpoints from P1
3. ⏳ **Focus P1 Development** - Complete remaining 4 Bridge customer + 3 compliance endpoints
4. ⏳ **Begin P2 Planning** - Wallet and card management endpoints

### Development Recommendations

Based on mobile app analysis:

1. **Prioritize Bridge Integration** (P1)
   - Complete remaining 4 Bridge customer management endpoints
   - Complete 3 compliance check endpoints
   - These are heavily used by 13 mobile services
   - Security risk: API keys currently exposed in mobile

2. **Implement Moon Card Endpoints** (P2)
   - 5 card management endpoints needed
   - 3 Moon services in mobile need migration
   - Security risk: API keys currently exposed

3. **Skip Unnecessary Endpoints**
   - ✅ Webhooks - configured via Bridge/Moon dashboards, not API
   - ✅ Config endpoints - mobile uses Supabase directly
   - Saves significant development time

4. **Review Admin Endpoints** (P3)
   - Consider if all 6 admin endpoints are needed
   - May be overkill for MVP
   - Focus on core operations first

---

**End of Specification**

**Version:** 1.1.0
**Last Updated:** 2025-10-12
**Total Endpoints:** 56
**Status:** Validated Against Mobile App
