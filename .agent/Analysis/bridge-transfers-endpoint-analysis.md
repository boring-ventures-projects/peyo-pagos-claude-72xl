# Bridge `/transfers` Endpoint Analysis Report

**Date:** 2025-10-13
**Project:** Peyo Pagos Mobile App (React Native)
**Scope:** Analysis of all references to Bridge.xyz `/transfers` endpoint in the mobile application

---

## Executive Summary

This report provides a comprehensive analysis of all references to the Bridge.xyz `/transfers` endpoint within the Peyo Pagos mobile application codebase. The analysis identifies **4 main service files**, **2 state management stores**, **7+ UI components**, and **1 comprehensive type definition file** that interact with the `/transfers` API endpoint.

### Key Findings

- **Total Services Using `/transfers`:** 4 services
- **Direct API Calls:** 9 distinct API operations
- **Store Integrations:** 2 Zustand stores
- **UI Components:** 7+ screens/components
- **Transfer Types Supported:**
  - Internal transfers (between Peyo users)
  - External transfers (to blockchain addresses)
  - International transfers (ACH, IBAN, CLABE)
  - Bank withdrawals
  - Cross-chain transfers

---

## 1. Service Layer Analysis

### 1.1 Bridge Transfer Service
**File:** `peyo-pagos-app/app/services/bridgeTransferService.ts`

#### Primary Functions

1. **`createTransfer(params)`** - Line 95-150
   ```typescript
   POST /transfers
   ```
   - Creates transfers from Bridge wallet to external account
   - Used for bank withdrawals (ACH, IBAN, CLABE)
   - Maps destination types: US, EU, MX
   - Generates idempotency keys
   - Parameters:
     - `customerId`: Bridge customer ID
     - `sourceWalletId`: Bridge wallet ID
     - `externalAccountId`: Destination bank account
     - `amount`: Transfer amount
     - `destinationType`: 'us' | 'eu' | 'mx'

2. **`getTransfer(transferId)`** - Line 155-157
   ```typescript
   GET /transfers/{transferId}
   ```
   - Retrieves single transfer by ID
   - Returns transfer details and status

3. **`listTransfers(customerId)`** - Line 162-168
   ```typescript
   GET /transfers?on_behalf_of={customerId}
   ```
   - Lists all transfers for a customer
   - Returns array of transfer objects

#### API Configuration
- **Base URL:** `Constants.expoConfig?.extra?.EXPO_PUBLIC_BRIDGE_API_URL` or `https://api.bridge.xyz/v0`
- **Authentication:** API-Key header
- **Idempotency:** Generated per request

---

### 1.2 Bridge Transfers Service (Customer Transfers API)
**File:** `peyo-pagos-app/app/services/bridgeTransfersService.ts`

#### Primary Functions

1. **`getCustomerTransfers(customerId, limit, startingAfter)`** - Line 114-135
   ```typescript
   GET /customers/{customerId}/transfers?limit={limit}&starting_after={token}
   ```
   - Fetches transfers for a specific customer
   - Supports pagination with cursor-based navigation
   - Default limit: 50, max: 100

2. **`getAllCustomerTransfers(customerId, maxTransfers)`** - Line 143-209
   ```typescript
   GET /customers/{customerId}/transfers (with auto-pagination)
   ```
   - Automatically handles pagination to fetch all transfers
   - Implements retry logic and cursor management
   - Default max: 100 transfers
   - Returns consolidated array of transfers

3. **`getTransfer(customerId, transferId)`** - Line 217-230
   ```typescript
   GET /customers/{customerId}/transfers/{transferId}
   ```
   - Retrieves specific transfer by customer and transfer ID

4. **`getRecentTransfers(customerId, limit)`** - Line 238-268
   ```typescript
   GET /customers/{customerId}/transfers (filtered by 30 days)
   ```
   - Fetches transfers from last 30 days
   - Default limit: 20 transfers

#### Response Format
```typescript
interface BridgeTransfersListResponse {
  data: BridgeTransferResponse[];
  has_next_page: boolean;
  next_page_token?: string;
}
```

---

### 1.3 Bridge International Service
**File:** `peyo-pagos-app/app/services/bridgeInternationalService.ts`

#### Primary Functions

1. **`createInternationalTransfer(request)`** - Line 271-373
   ```typescript
   POST /transfers
   ```
   - Creates international transfers with complex routing
   - Supports multiple payment rails:
     - ACH (US)
     - SEPA (EU)
     - SPEI (Mexico)
     - SWIFT (International)
   - Converts request format to Bridge API spec
   - Handles currency conversion and exchange rates

2. **`getInternationalTransfer(transferId)`** - Line 378-407
   ```typescript
   GET /transfers/{transferId}
   ```
   - Retrieves international transfer details
   - Includes exchange rate and fee information

3. **`getInternationalTransfers(customerId, options)`** - Line 412-468
   ```typescript
   GET /transfers?customer_id={id}&status={}&payment_rail={}...
   ```
   - Queries international transfers with filters
   - Supports filtering by:
     - Status
     - Payment rail
     - Currency
     - Date range
   - Returns paginated results

#### Special Features
- Fee calculation for international transfers
- Transfer limit validation
- Compliance status checking
- Multi-currency support (USD, EUR, MXN, GBP, CAD)

---

### 1.4 Crypto Transfer Service (Main Service)
**File:** `peyo-pagos-app/app/services/cryptoTransferService.ts`

This is the **primary service** that wraps all transfer operations with additional features like retry logic, circuit breaker pattern, and comprehensive error handling.

#### Primary Functions

1. **`createTransfer(request)`** - Line 353-412
   ```typescript
   POST /transfers
   ```
   - Main transfer creation endpoint
   - Comprehensive request validation
   - Retry logic with exponential backoff (max 3 retries)
   - Circuit breaker pattern implementation
   - Validates:
     - `on_behalf_of` (customer ID)
     - Source `bridge_wallet_id` or `virtual_account_id`
     - Destination `payment_rail` for external transfers
     - Required currency fields

2. **`getTransfers(options)`** - Line 418-461
   ```typescript
   GET /transfers?limit={}&offset={}&status={}&type={}...
   ```
   - Fetches transfers with comprehensive filtering
   - Query parameters:
     - `limit`, `offset` (pagination)
     - `status`, `type`, `currency`
     - `startDate`, `endDate`
     - `customerId`
     - `sortBy`, `sortOrder`

3. **`getTransfer(transferId)`** - Line 467-496
   ```typescript
   GET /transfers/{transferId}
   ```
   - Retrieves single transfer

4. **`updateTransfer(transferId, updates)`** - Line 502-536
   ```typescript
   PUT /transfers/{transferId}
   ```
   - Updates transfer metadata
   - Supports description and metadata updates

5. **`cancelTransfer(transferId)`** - Line 542-574
   ```typescript
   DELETE /transfers/{transferId}
   ```
   - Cancels/deletes a transfer

6. **`transferBetweenCustomers(params)`** - Line 612-685
   - **High-level wrapper** for internal transfers
   - Creates transfer between two Peyo Pagos users
   - Uses `bridge_wallet_id` for both source and destination
   - Handles chain mapping (Solana, Ethereum, Base, etc.)
   - **Source payment_rail:** "bridge_wallet"
   - **Destination payment_rail:** Actual blockchain (e.g., "solana")

7. **`transferToExternalWallet(params)`** - Line 690-780
   - **High-level wrapper** for external transfers
   - Transfers to external blockchain addresses
   - Two modes:
     - **Same-chain crypto-to-crypto:** Uses wallet addresses
     - **Cross-chain or managed:** Uses `bridge_wallet_id`
   - Supports memo for memo-based chains (Stellar)

#### Advanced Features

**Retry Configuration:**
```typescript
maxRetries: 3
baseDelay: 1000ms
maxDelay: 10000ms
exponentialBase: 2
```

**Circuit Breaker:**
- Failure threshold: 5 failures
- Reset timeout: 30 seconds
- States: closed, open, half-open
- Automatic recovery

**Chain Mapping:**
Maps wallet chains to Bridge payment rails:
- `solana` → `'solana'`
- `ethereum` → `'ethereum'`
- `base` → `'base'`
- `polygon` → `'polygon'`
- `arbitrum` → `'arbitrum'`
- etc.

---

## 2. State Management Analysis

### 2.1 Transfer Store
**File:** `peyo-pagos-app/app/store/transferStore.ts`

#### Store State
```typescript
interface TransferState {
  transfers: Transfer[];
  pendingTransfers: Transfer[];
  completedTransfers: Transfer[];
  selectedTransfer: Transfer | null;

  isLoadingTransfers: boolean;
  transfersError: string | null;

  isCreatingTransfer: boolean;
  createTransferError: string | null;
  lastCreatedTransfer: Transfer | null;

  calculatedFees: TransferFees | null;
  addressValidation: AddressValidationResult | null;
  savedRecipients: TransferRecipient[];
  recentRecipients: TransferRecipient[];
  transferLimits: TransferLimits | null;
}
```

#### Key Actions Using `/transfers`

1. **`loadTransfers(customerId, options)`** - Line 217-271
   - Calls `cryptoTransferService.getTransfers()`
   - Converts Bridge transfers to local format
   - Separates by status (pending/completed)

2. **`createTransfer(request)`** - Line 273-321
   - Calls `cryptoTransferService.createTransfer()`
   - Adds to store on success
   - Updates `lastCreatedTransfer`

3. **`createInternalTransfer(params)`** - Line 323-366
   - Calls `cryptoTransferService.transferBetweenCustomers()`
   - Adds recipient to recent recipients

4. **`createExternalTransfer(params)`** - Line 368-412
   - Calls `cryptoTransferService.transferToExternalWallet()`
   - Manages external address recipients

5. **`updateTransfer(transferId, updates)`** - Line 414-448
   - Calls `cryptoTransferService.updateTransfer()`
   - Updates transfer in store

6. **`cancelTransfer(transferId)`** - Line 450-477
   - Calls `cryptoTransferService.cancelTransfer()`
   - Removes from pending transfers

#### Persistence
- Uses Zustand persist middleware
- Stores last 30 transfers
- Saves recipients (10 saved, 5 recent)
- AsyncStorage for React Native

---

### 2.2 Transfer History Store
**File:** `peyo-pagos-app/app/store/transferHistoryStore.ts`

#### Store State
```typescript
interface TransferHistoryState {
  bridgeTransfers: BridgeTransfer[];
  walletTransactions: WalletTransaction[];
  liquidationDrains: LiquidationDrain[];
  qrTransactions: QRTransaction[];
  cardRechargeTransactions: CardRechargeTransaction[];

  unifiedTransfers: TransferDisplay[];
  filteredTransfers: TransferDisplay[];
  recentTransfers: TransferDisplay[]; // Last 5
}
```

#### Key Actions Using Transfers API

1. **`loadBridgeTransfers(customerId, forceRefresh)`** - Line 414-460
   - Calls `bridgeTransfersService.getAllCustomerTransfers()`
   - Fetches up to 100 transfers
   - **Endpoint:** `GET /customers/{customerId}/transfers`
   - Caches for 5 minutes

2. **`unifyAndProcessTransfers()`** - Line 774-1087
   - Processes all transfer sources
   - Creates unified display format
   - Handles direction logic (incoming/outgoing)
   - Deduplicates transfers
   - Applies formatting and icons

3. **`loadFromSupabase(customerId, limit)`** - Line 296-329
   - NEW: Loads from database first
   - Falls back to Bridge API if needed

4. **`syncFromBridge(customerId, walletIds, liquidationAddresses)`** - Line 388-412
   - Syncs fresh data from Bridge
   - Persists to Supabase database
   - Reloads unified view

---

## 3. UI Component Integration

### 3.1 Transfer Confirmation Screen
**File:** `peyo-pagos-app/app/(private)/transfer/transfer-confirmation.tsx`

#### Usage Pattern
```typescript
// Line 29
import { cryptoTransferService } from '@/app/services/cryptoTransferService';

// Line 42-45
const {
  createInternalTransfer,
  createExternalTransfer,
} = useTransferStore();

// Line 156-179: Internal Transfer
if (recipient.type === 'internal_user') {
  const transferParams: InternalTransferParams = {
    fromCustomerId: bridgeCustomerId,
    toCustomerId: recipient.customerId,
    fromWalletId: userWallet.bridgeWalletId,
    toWalletId: recipient.walletId,
    fromWalletChain: userWallet.chain,
    amount: parseFloat(amount),
    currency,
  };
  success = await createInternalTransfer(transferParams);
}

// Line 180-203: External Transfer
else if (recipient.type === 'external_address') {
  const transferParams: ExternalTransferParams = {
    fromCustomerId: bridgeCustomerId,
    fromWalletId: userWallet.bridgeWalletId,
    fromWalletChain: userWallet.chain,
    toAddress: recipient.address,
    amount: parseFloat(amount),
    currency,
    paymentRail,
  };
  success = await createExternalTransfer(transferParams);
}
```

**Features:**
- Displays transfer summary and confirmation
- Validates wallet selection
- Handles both internal and external transfers
- Shows fees breakdown
- Security warnings
- Error handling

---

### 3.2 Other Components Using Transfers

1. **`withdrawal-confirmation.tsx`**
   - Uses `bridgeTransferService.createTransfer()`
   - Bank withdrawal flows

2. **`transfer-qr.tsx`**
   - QR-based transfer initiation
   - Links to transfer services

3. **`transactions.tsx`**
   - Displays transfer history
   - Uses `transferHistoryStore`

4. **`home.tsx`**
   - Shows recent transfers
   - Summary dashboard

5. **`transfer-amount.tsx`**
   - Transfer amount input
   - Fee calculation

6. **`transfer-success.tsx`**
   - Post-transfer confirmation
   - Transaction details

---

## 4. Type Definitions

### 4.1 Transfer Types
**File:** `peyo-pagos-app/app/types/TransferTypes.ts`

#### Core Types

```typescript
// Bridge Transfer Request (Line 89-103)
interface BridgeTransferRequest {
  on_behalf_of?: string;
  source: BridgeTransferRequestEndpoint;
  destination: BridgeTransferRequestEndpoint;
  amount: string;
  currency?: BridgeTransferCurrency | 'usd' | 'eur' | 'mxn';
  description?: string;
  metadata?: Record<string, any>;
  developer_fee_percent?: string;
}

// Transfer Endpoint (Line 60-86)
interface BridgeTransferRequestEndpoint {
  // Bridge wallet
  bridge_wallet_id?: string;

  // External address
  from_address?: string;
  to_address?: string;

  // Virtual account
  virtual_account_id?: string;

  // Payment rail
  payment_rail?: BridgePaymentRail;
  currency?: BridgeTransferCurrency;
  memo?: string;

  // Bank account fields
  account_number?: string;
  routing_number?: string;
  iban?: string;
  swift_code?: string;
}

// Bridge Transfer Response (Line 106-140)
interface BridgeTransfer {
  id: string;
  source: BridgeTransferEndpoint;
  destination: BridgeTransferEndpoint;
  amount: string;
  currency: BridgeTransferCurrency;
  status: BridgeTransferStatus;
  type: BridgeTransferType;
  fee?: { amount: string; currency: string };
  exchange_rate?: {...};
  created_at: string;
  updated_at: string;
  completed_at?: string;
  failed_at?: string;
  blockchain_tx_id?: string;
  confirmation_count?: number;
}
```

#### Transfer Status Enum
```typescript
type BridgeTransferStatus =
  | 'pending'
  | 'processing'
  | 'completed'
  | 'failed'
  | 'cancelled';
```

#### Transfer Type Enum
```typescript
type BridgeTransferType =
  | 'internal_customer'
  | 'external_wallet'
  | 'bridge_wallet'
  | 'virtual_account';
```

#### Supported Currencies
```typescript
type BridgeTransferCurrency =
  | 'usdc' | 'usdt' | 'dai' | 'usdb' | 'pyusd'
  | 'eurc' | 'btc' | 'eth' | 'sol';
```

#### Payment Rails
```typescript
type BridgePaymentRail =
  | 'ethereum' | 'polygon' | 'arbitrum' | 'optimism'
  | 'base' | 'avalanche_c_chain' | 'solana'
  | 'stellar' | 'tron' | 'bitcoin';
```

---

## 5. Transfer Flow Diagrams

### 5.1 Internal Transfer Flow

```
User (UI)
    ↓
transfer-confirmation.tsx
    ↓
transferStore.createInternalTransfer()
    ↓
cryptoTransferService.transferBetweenCustomers()
    ↓
cryptoTransferService.createTransfer()
    ↓
POST /transfers
    {
      on_behalf_of: fromCustomerId,
      source: {
        bridge_wallet_id: fromWalletId,
        payment_rail: "bridge_wallet",
        currency: "usdc"
      },
      destination: {
        bridge_wallet_id: toWalletId,
        payment_rail: "solana",
        currency: "usdc"
      },
      amount: "100.00"
    }
    ↓
Bridge API
    ↓
Response with transfer ID
    ↓
Store updates (lastCreatedTransfer)
    ↓
Navigate to success screen
```

### 5.2 External Transfer Flow

```
User (UI)
    ↓
transfer-confirmation.tsx
    ↓
transferStore.createExternalTransfer()
    ↓
cryptoTransferService.transferToExternalWallet()
    ↓
[Decision: Same-chain or Cross-chain?]
    ↓
    ├─ Same-chain:
    │  POST /transfers
    │  {
    │    source: { from_address: "..." },
    │    destination: { to_address: "..." }
    │  }
    │
    └─ Cross-chain:
       POST /transfers
       {
         source: { bridge_wallet_id: "..." },
         destination: { to_address: "..." }
       }
    ↓
Bridge API
    ↓
Response with transfer ID
    ↓
Store updates
    ↓
Navigate to success screen
```

### 5.3 Transfer History Flow

```
User opens Transactions screen
    ↓
transferHistoryStore.loadFromSupabase()
    ↓
[Check: Data in Supabase?]
    ↓
    ├─ YES: Load from database
    │    ↓
    │    Display transfers
    │
    └─ NO: Sync from Bridge
         ↓
         bridgeTransfersService.getAllCustomerTransfers()
         ↓
         GET /customers/{customerId}/transfers?limit=100
         ↓
         [Auto-pagination if has_next_page]
         ↓
         unifyAndProcessTransfers()
         ↓
         syncToDatabase()
         ↓
         Display unified transfers
```

---

## 6. API Endpoint Usage Summary

### 6.1 All `/transfers` Endpoints Used

| Endpoint | Method | Service(s) | Purpose | Lines |
|----------|--------|------------|---------|-------|
| `/transfers` | POST | bridgeTransferService<br>cryptoTransferService<br>bridgeInternationalService | Create transfer | bridgeTransferService:132<br>cryptoTransferService:384<br>bridgeInternationalService:298 |
| `/transfers/{id}` | GET | bridgeTransferService<br>cryptoTransferService<br>bridgeInternationalService | Get transfer | bridgeTransferService:156<br>cryptoTransferService:473<br>bridgeInternationalService:382 |
| `/transfers` | GET | cryptoTransferService<br>bridgeInternationalService | List transfers | cryptoTransferService:440<br>bridgeInternationalService:433 |
| `/transfers/{id}` | PUT | cryptoTransferService | Update transfer | cryptoTransferService:509 |
| `/transfers/{id}` | DELETE | cryptoTransferService | Cancel transfer | cryptoTransferService:548 |
| `/customers/{id}/transfers` | GET | bridgeTransfersService | Customer transfers | bridgeTransfersService:133 |
| `/customers/{id}/transfers/{tid}` | GET | bridgeTransfersService | Get customer transfer | bridgeTransfersService:228 |

### 6.2 Request Headers

All requests include:
```typescript
headers: {
  'Api-Key': BRIDGE_API_KEY,
  'Content-Type': 'application/json',
  'Idempotency-Key': generateIdempotencyKey() // For POST/PUT/DELETE
}
```

### 6.3 Common Query Parameters

```typescript
// Transfer filtering
?limit=50
&offset=0
&status=pending
&type=external_wallet
&currency=usdc
&customer_id=cus_xxx
&start_date=2024-01-01
&end_date=2024-12-31
&sort_by=created_at
&sort_order=desc

// Pagination
&starting_after=tra_xxx
&has_next_page=true
```

---

## 7. Data Flow Architecture

### 7.1 Layer Overview

```
┌─────────────────────────────────────────┐
│         UI Components (React Native)     │
│  transfer-confirmation.tsx, home.tsx     │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│      State Management (Zustand)         │
│  transferStore, transferHistoryStore    │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│         Service Layer                   │
│  cryptoTransferService (main)           │
│  bridgeTransferService                  │
│  bridgeTransfersService                 │
│  bridgeInternationalService             │
└─────────────────┬───────────────────────┘
                  │
┌─────────────────▼───────────────────────┐
│        Bridge.xyz API                   │
│     POST/GET/PUT/DELETE /transfers      │
└─────────────────────────────────────────┘
```

### 7.2 Data Transformation Pipeline

```
1. User Input (UI)
   ↓
2. Form Validation
   ↓
3. Type Conversion (TransferParams → BridgeTransferRequest)
   ↓
4. Service Layer Processing
   - Validation
   - Chain mapping
   - Fee calculation
   ↓
5. API Request Construction
   - Headers (API-Key, Idempotency)
   - Body formatting
   - Retry logic
   ↓
6. Bridge API Call
   ↓
7. Response Processing
   - Error handling
   - Circuit breaker
   ↓
8. Store Update (BridgeTransfer → Transfer)
   ↓
9. Database Sync (Optional)
   ↓
10. UI Update
```

---

## 8. Error Handling & Resilience

### 8.1 Retry Logic

**Implementation:** `cryptoTransferService.ts:199-295`

```typescript
Retry Configuration:
- Max retries: 3
- Base delay: 1000ms
- Max delay: 10000ms
- Exponential backoff with jitter

Retryable errors:
- NETWORK_ERROR
- HTTP_429 (Rate limiting)
- HTTP_5xx (Server errors)
- Timeout errors
```

### 8.2 Circuit Breaker

**Implementation:** `cryptoTransferService.ts:130-168`

```typescript
Circuit Breaker:
- Failure threshold: 5 failures
- Reset timeout: 30 seconds
- States: closed → open → half-open

Behavior:
- CLOSED: Normal operation
- OPEN: Rejects all requests (30s)
- HALF-OPEN: Allows test request
```

### 8.3 Error Types

```typescript
// API Errors
{
  code: "BRIDGE_API_KEY_MISSING" | "NETWORK_ERROR" |
        "CIRCUIT_BREAKER_OPEN" | "HTTP_4xx" | "HTTP_5xx",
  message: string,
  details?: any
}

// Validation Errors
- "on_behalf_of (customer_id) is required"
- "Source bridge_wallet_id required"
- "Destination payment_rail required"
- "Invalid address format"

// Business Logic Errors
- "Minimum transfer amount is $1.00 USDC"
- "Daily limit exceeded"
- "Insufficient funds"
```

---

## 9. Security Considerations

### 9.1 API Key Management

```typescript
// Environment-based configuration
const BRIDGE_API_KEY =
  Constants.expoConfig?.extra?.EXPO_PUBLIC_BRIDGE_API_KEY ||
  process.env.EXPO_PUBLIC_BRIDGE_API_KEY;

// WARNING: API key exposed in mobile app
// Should be migrated to backend API
```

**Risk:** API keys are exposed in the mobile application environment variables, which can be extracted from the app bundle.

**Recommendation:** Migrate to backend-first architecture where the mobile app calls a secure backend API that holds the Bridge API keys.

### 9.2 Idempotency

All mutating operations (POST, PUT, DELETE) include idempotency keys:

```typescript
const generateIdempotencyKey = (): string => {
  return `transfer-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
```

### 9.3 Validation

**Pre-API Validation:**
- Customer ID presence
- Wallet availability
- Amount minimums ($1.00 for internal transfers)
- Address format validation
- Payment rail compatibility

---

## 10. Performance Optimization

### 10.1 Caching Strategy

**Transfer History Store:**
```typescript
cacheValidityMs: 5 * 60 * 1000 // 5 minutes

isDataFresh(): boolean {
  const now = new Date().getTime();
  return (now - lastFetched) < cacheValidityMs;
}
```

### 10.2 Pagination

**Bridge Transfers Service:**
- Automatic pagination for large datasets
- Cursor-based navigation (`starting_after`, `next_page_token`)
- Configurable page size (default 50, max 100)

### 10.3 Data Deduplication

**Transfer History Store:**
```typescript
deduplicateTransfers(transfers: TransferDisplay[]): TransferDisplay[]
```
- Removes duplicate bridge transactions
- Hides bridge transfers related to card recharges
- Ensures single view of each transaction

---

## 11. Migration Recommendations

### 11.1 Backend API Integration

**Current State:** Mobile app makes direct calls to Bridge.xyz API

**Recommended State:** Mobile app → Backend API → Bridge.xyz

**Benefits:**
- Secure API key storage
- Centralized business logic
- Better error tracking
- Rate limiting control
- Webhook integration
- Transaction logging

### 11.2 Suggested Backend Endpoints

```typescript
POST /api/v1/transfers/create
POST /api/v1/transfers/internal
POST /api/v1/transfers/external
GET  /api/v1/transfers/list
GET  /api/v1/transfers/:id
PUT  /api/v1/transfers/:id
DELETE /api/v1/transfers/:id/cancel
GET  /api/v1/transfers/history
```

### 11.3 Migration Priority

1. **High Priority:**
   - Transfer creation (POST /transfers)
   - Transfer listing (GET /customers/{id}/transfers)

2. **Medium Priority:**
   - Transfer retrieval (GET /transfers/{id})
   - Transfer updates (PUT /transfers/{id})

3. **Low Priority:**
   - Transfer cancellation (DELETE /transfers/{id})
   - Static templates

---

## 12. Code Quality Observations

### 12.1 Strengths

✅ **Comprehensive type definitions** - Full TypeScript coverage
✅ **Error handling** - Retry logic and circuit breaker
✅ **Separation of concerns** - Service layer abstraction
✅ **State management** - Well-structured Zustand stores
✅ **Validation** - Pre-API and post-API validation
✅ **Logging** - Console logging for debugging
✅ **Idempotency** - Prevents duplicate transfers

### 12.2 Areas for Improvement

⚠️ **API key security** - Keys exposed in mobile app
⚠️ **No request throttling** - Could hit rate limits
⚠️ **Limited unit tests** - No test coverage visible
⚠️ **Hardcoded values** - Some magic numbers and strings
⚠️ **No analytics** - Missing transfer analytics tracking

---

## 13. Testing Recommendations

### 13.1 Unit Tests

```typescript
// Service tests
describe('cryptoTransferService', () => {
  it('should create internal transfer', async () => {});
  it('should create external transfer', async () => {});
  it('should handle API errors gracefully', async () => {});
  it('should retry on network failure', async () => {});
  it('should open circuit breaker after 5 failures', async () => {});
});

// Store tests
describe('transferStore', () => {
  it('should update lastCreatedTransfer on success', () => {});
  it('should add transfer to pending list', () => {});
  it('should move transfer to completed on status change', () => {});
});
```

### 13.2 Integration Tests

```typescript
describe('Transfer Flow', () => {
  it('should complete internal transfer end-to-end', async () => {});
  it('should complete external transfer end-to-end', async () => {});
  it('should sync transfer history correctly', async () => {});
});
```

### 13.3 E2E Tests

```typescript
describe('Transfer UI Flow', () => {
  it('should create transfer from confirmation screen', async () => {});
  it('should display transfer in history', async () => {});
  it('should show correct fees', async () => {});
});
```

---

## 14. Appendices

### Appendix A: File Reference Index

| File Path | Description | LOC |
|-----------|-------------|-----|
| `app/services/bridgeTransferService.ts` | Basic transfer operations | 172 |
| `app/services/bridgeTransfersService.ts` | Customer transfers API | 272 |
| `app/services/bridgeInternationalService.ts` | International transfers | 1328 |
| `app/services/cryptoTransferService.ts` | Main transfer service | 1144 |
| `app/store/transferStore.ts` | Transfer state management | 935 |
| `app/store/transferHistoryStore.ts` | Transfer history state | 1699 |
| `app/types/TransferTypes.ts` | Type definitions | 471 |
| `app/(private)/transfer/transfer-confirmation.tsx` | Transfer UI | 695 |

### Appendix B: API Endpoint Summary Table

| Endpoint | Methods | Services | Purpose |
|----------|---------|----------|---------|
| `/transfers` | POST, GET | 4 | Create/list transfers |
| `/transfers/{id}` | GET, PUT, DELETE | 3 | CRUD operations |
| `/customers/{id}/transfers` | GET | 1 | Customer-scoped transfers |
| `/customers/{id}/transfers/{tid}` | GET | 1 | Get specific customer transfer |

### Appendix C: Transfer Type Matrix

| Transfer Type | Source | Destination | Service Method |
|---------------|--------|-------------|----------------|
| Internal | bridge_wallet_id | bridge_wallet_id | transferBetweenCustomers |
| External (same-chain) | from_address | to_address | transferToExternalWallet |
| External (cross-chain) | bridge_wallet_id | to_address | transferToExternalWallet |
| Bank withdrawal | bridge_wallet_id | external_account_id | createTransfer |
| International | bridge_wallet_id | bank account | createInternationalTransfer |

---

## 15. Conclusion

The Peyo Pagos mobile application has a **robust and well-architected transfer system** built on top of Bridge.xyz's `/transfers` API. The codebase demonstrates:

- ✅ **Comprehensive coverage** of transfer operations
- ✅ **Strong type safety** with TypeScript
- ✅ **Resilient error handling** with retry and circuit breaker patterns
- ✅ **Clean architecture** with proper separation of concerns
- ✅ **User-friendly** UI flows

### Critical Next Steps

1. **Migrate to backend-first architecture** - Remove direct Bridge API calls from mobile
2. **Implement comprehensive testing** - Unit, integration, and E2E tests
3. **Add analytics tracking** - Monitor transfer success rates and failures
4. **Optimize performance** - Reduce redundant API calls
5. **Enhance security** - Move API keys to secure backend

### Impact Assessment

- **4 service files** managing transfer operations
- **9 distinct API operations** on `/transfers` endpoint
- **2 state stores** managing transfer state and history
- **7+ UI components** providing user interface
- **471 lines** of type definitions ensuring type safety

This comprehensive integration makes the `/transfers` endpoint the **backbone of Peyo Pagos' financial operations**, handling internal transfers, external transfers, bank withdrawals, and international payments.

---

**Report Generated:** 2025-10-13
**Analysis Version:** 1.0
**Codebase Version:** Current main branch
**Analyst:** Claude Code Analysis Agent
