name: "Mobile App: Replace Direct Bridge Transfers API Calls with Backend API"
description: |
  Migrate the mobile app's transfer fetching from direct Bridge.xyz API calls to centralized backend API endpoints for improved security, maintainability, and architecture.

---

## Goal

Replace the mobile app's direct Bridge.xyz API calls for transfers with calls to our backend API endpoints (`/api/v1/transfers` and `/api/v1/transactions`). This migration focuses specifically on POST endpoints for creating transfers and the unified transfer history display in the transactions screen.

### Desired End State
- Mobile app no longer makes direct API calls to Bridge.xyz for transfers
- All transfer operations go through backend API (`/api/v1/transfers`)
- Unified transaction history loaded from backend API (`/api/v1/transactions`)
- Bridge API keys removed from mobile app environment
- Consistent error handling and response format
- Reduced API call duplication

---

## Why

### Business Value
- **Security**: API keys no longer exposed in mobile app bundle
- **Maintainability**: Single source of truth for business logic
- **Observability**: Centralized logging and monitoring of all transfer operations
- **Consistency**: Standardized response format and error handling
- **Performance**: Backend can implement caching and optimization strategies
- **Compliance**: Better audit trail for financial operations

### User Impact
- Faster load times (backend caching)
- More reliable transfers (backend retry logic)
- Better error messages (consistent error handling)
- No difference in user experience (seamless transition)

### Integration Benefits
- Easier to add features (only update backend)
- Better testing (can mock backend responses)
- Simpler mobile releases (no API key rotations)
- Future-proof (can switch providers without mobile updates)

---

## What

### User-Visible Behavior
No changes to user experience - all UI remains the same.

### Technical Requirements

#### Backend API Endpoints (Already Implemented ✅)
1. **POST `/api/v1/transfers`** - Create new transfer
   - Handles Bridge wallet transfers, external wallet transfers, bank transfers
   - Validates source/destination ownership
   - Creates Bridge transfer and stores in database
   - Returns transfer details with status

2. **GET `/api/v1/transfers`** - Get transfer history
   - Paginated list of user's transfers
   - Filtering by status, date, currency
   - Sorting by date, amount, status
   - Optimized database queries

3. **GET `/api/v1/transactions`** - Get unified transaction history
   - Combines transfers, card transactions, virtual account activities
   - Single endpoint for all transaction types
   - Consistent format across all sources

#### Mobile App Changes Required
1. **Remove direct Bridge API calls** from:
   - `bridgeTransfersService.ts` (GET customer transfers)
   - `bridgeTransferService.ts` (POST create transfer)
   - `cryptoTransferService.ts` (POST create transfer with retry logic)

2. **Create new backend API service** for transfers
   - Authentication with Supabase JWT
   - Standardized error handling
   - Response parsing and type safety

3. **Update `transferHistoryStore`** to use backend API
   - Replace `loadBridgeTransfers()` with backend call
   - Replace `syncFromBridge()` to sync through backend
   - Keep Supabase-first approach intact

4. **Update `transactions.tsx` screen**
   - Minimal changes (store handles API transition)
   - Same UI, different data source

### Success Criteria
- [x] Backend endpoints implemented and tested
- [ ] Mobile app uses backend API exclusively for transfers
- [ ] No direct Bridge API calls in mobile services
- [ ] All existing functionality works (create transfer, view history, filters)
- [ ] Bridge API keys removed from mobile `.env`
- [ ] Transaction history loads from backend
- [ ] Error handling consistent and user-friendly
- [ ] Tests pass for transfer creation and history loading

---

## All Needed Context

### Documentation & References

```yaml
# MUST READ - Include these in your context window

- file: .agent/Analysis/bridge-transfers-endpoint-analysis.md
  why: Complete analysis of all Bridge transfer API usage in mobile app, including POST endpoints for creation

- file: .agent/System/bridge.xyz-docs/transfers/create-a-transfer.md
  why: Official Bridge.xyz API documentation for POST /v0/transfers endpoint

- file: dashboard-peyo-pagos/src/app/api/v1/transfers/route.ts
  why: Backend implementation of POST and GET /api/v1/transfers - this is what mobile should call

- file: dashboard-peyo-pagos/src/app/api/v1/transactions/route.ts
  why: Backend implementation of GET /api/v1/transactions for unified history

- file: peyo-pagos-app/app/(private)/transactions.tsx
  why: UI component that displays transactions - needs to load from backend

- file: peyo-pagos-app/app/store/transferHistoryStore.ts
  why: State management for transfers - has Supabase-first methods that need updating

- file: peyo-pagos-app/app/services/bridgeTransfersService.ts
  why: Service making direct Bridge API calls - MUST BE REPLACED

- file: peyo-pagos-app/app/services/cryptoTransferService.ts
  why: Service with POST transfer creation logic - MUST BE REPLACED

- file: peyo-pagos-app/CLAUDE.md
  why: Mobile app architecture, patterns, and conventions to follow

- file: dashboard-peyo-pagos/CLAUDE.md
  why: Backend API architecture and response formats

- url: https://apidocs.bridge.xyz/api-reference/transfers/create-a-transfer
  why: Official Bridge.xyz transfer creation documentation

- url: https://apidocs.bridge.xyz/api-reference/customers/get-all-transfers
  why: Official Bridge.xyz transfer history documentation
```

### Current Codebase Structure

```
peyo-pagos-app/
├── app/
│   ├── (private)/
│   │   └── transactions.tsx          # UI: Transaction history screen
│   ├── services/
│   │   ├── bridgeTransfersService.ts # ❌ REPLACE: Direct Bridge API calls
│   │   ├── bridgeTransferService.ts  # ❌ REPLACE: Direct Bridge POST calls
│   │   ├── cryptoTransferService.ts  # ❌ REPLACE: Transfer creation with retry
│   │   └── [NEW] backendApiService.ts # ✅ CREATE: Backend API client
│   ├── store/
│   │   └── transferHistoryStore.ts   # 🔧 UPDATE: Use backend API
│   └── types/
│       └── TransferTypes.ts          # 📝 REVIEW: Align with backend types

dashboard-peyo-pagos/
└── src/
    └── app/
        └── api/
            └── v1/
                ├── transfers/
                │   └── route.ts      # ✅ EXISTING: POST & GET /api/v1/transfers
                └── transactions/
                    └── route.ts      # ✅ EXISTING: GET /api/v1/transactions
```

### Known Gotchas & Library Quirks

```typescript
// CRITICAL: Mobile app environment variables
// - EXPO_PUBLIC_BRIDGE_API_URL: Will be REMOVED
// - EXPO_PUBLIC_BRIDGE_API_KEY: Will be REMOVED
// - EXPO_PUBLIC_BACKEND_API_URL: Will be ADDED (e.g., http://localhost:3000 or production URL)

// CRITICAL: Backend API requires Supabase JWT authentication
// - Mobile already has Supabase auth via authStore
// - Get token: const { data: { session } } = await supabase.auth.getSession()
// - Send in header: Authorization: Bearer ${session.access_token}

// CRITICAL: Backend response format is different from Bridge
// Backend returns:
{
  success: boolean;
  data?: T;
  error?: { message: string; code?: string; details?: any };
  meta?: { timestamp: string; requestId?: string };
}

// Bridge returns:
{
  id: string;
  amount: string;
  currency: string;
  state: string;
  // ... other fields
}

// CRITICAL: Retry logic and circuit breaker in cryptoTransferService
// - Currently implemented in mobile (3 retries, exponential backoff)
// - Backend DOES NOT have retry logic for Bridge API calls
// - Decision: Keep backend simple, mobile handles retries for backend API calls

// CRITICAL: Transfer history store has Supabase-first approach
// - loadFromSupabase() - Load from DB first
// - syncFromBridge() - Sync from Bridge if no data
// - NEW: Replace syncFromBridge with syncFromBackend
// - Backend handles Bridge sync internally

// CRITICAL: Transaction types in mobile vs backend
// Mobile has: TransferDisplay interface with source: 'bridge_transfer' | 'wallet_transaction' | ...
// Backend returns: Unified format from /api/v1/transactions
// Need mapping/conversion layer

// IMPORTANT: POST transfer creation flow
// Current: Mobile → Bridge API directly
// New: Mobile → Backend API → Bridge API
// Backend handles:
//   - Customer ID validation
//   - Wallet ownership validation
//   - Bridge API call with idempotency
//   - Database persistence
//   - Error handling
```

---

## Implementation Blueprint

### Data Models and Structure

```typescript
// NEW: Backend API Service Interface
interface BackendApiService {
  // Transfers
  createTransfer(params: CreateTransferParams): Promise<CreateTransferResponse>;
  getTransfers(filters: TransferFilters): Promise<GetTransfersResponse>;
  getTransferById(id: string): Promise<GetTransferResponse>;

  // Unified Transactions
  getUnifiedTransactions(filters: TransactionFilters): Promise<GetTransactionsResponse>;

  // Helpers
  getAuthHeaders(): Promise<Record<string, string>>;
}

// Backend Request/Response Types (aligned with backend API)
interface CreateTransferParams {
  source: {
    type: 'wallet' | 'external_account';
    id: string;
  };
  destination: {
    type: 'wallet' | 'external_account' | 'crypto_address';
    id?: string;
    address?: string;
    network?: string;
    memo?: string;
  };
  amount: string;
  currency: string;
  description?: string;
  client_reference_id?: string;
}

interface CreateTransferResponse {
  success: boolean;
  data?: {
    transferId: string;
    bridgeTransferId: string;
    state: string;
    amount: string;
    currency: string;
    fees: {
      gas_fee: string;
      developer_fee: string;
    };
    estimatedCompletionTime?: string;
    createdAt: string;
  };
  error?: {
    message: string;
    code?: string;
    details?: any;
  };
}

interface TransferFilters {
  page?: number;
  limit?: number;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  currency?: string;
  sortBy?: 'createdAt' | 'amount' | 'state';
  sortOrder?: 'asc' | 'desc';
}

interface GetTransfersResponse {
  success: boolean;
  data?: {
    transfers: BackendTransfer[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
  error?: {
    message: string;
    code?: string;
  };
}

interface BackendTransfer {
  transferId: string;
  bridgeTransferId: string;
  amount: string;
  currency: string;
  state: string;
  type: string;
  direction: string;
  description?: string;
  toAddress?: string;
  fromAddress?: string;
  fees: {
    gas_fee: string;
    developer_fee: string;
  };
  exchangeRate?: string;
  initialAmount?: string;
  finalAmount?: string;
  depositTxHash?: string;
  destinationTxHash?: string;
  createdAt: string;
  updatedAt: string;
}

// Unified transactions response
interface GetTransactionsResponse {
  success: boolean;
  data?: {
    transactions: UnifiedTransaction[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
  error?: {
    message: string;
    code?: string;
  };
}

interface UnifiedTransaction {
  id: string;
  source: 'wallet_transfer' | 'card_transaction' | 'virtual_account';
  type: string;
  amount: string;
  currency: string;
  status: string;
  direction?: string;
  description?: string;
  toAddress?: string;
  fromAddress?: string;
  fees?: {
    gas_fee: string;
    developer_fee: string;
  };
  createdAt: string;
  updatedAt: string;
}
```

---

### Tasks List (in order of execution)

```yaml
Task 1: Create Backend API Service
  CREATE: peyo-pagos-app/app/services/backendApiService.ts
  PATTERN: Mirror fetch patterns from existing services
  INJECT: Supabase auth token in headers
  PRESERVE: Error handling patterns from existing services

  Responsibilities:
    - Get Supabase session token
    - Make authenticated requests to backend API
    - Handle 401 (refresh token), 400 (validation), 500 (server errors)
    - Parse backend response format
    - Type-safe responses with TypeScript

  Critical:
    - Use EXPO_PUBLIC_BACKEND_API_URL from .env
    - Always include Authorization header
    - Handle token expiration and refresh
    - Implement retry logic for network errors (not for validation errors)
    - Log requests and responses for debugging

Task 2: Create Backend Transfer Types
  CREATE: peyo-pagos-app/app/types/BackendApiTypes.ts
  PATTERN: Mirror types from dashboard-peyo-pagos/src/app/api/v1/transfers/route.ts
  INCLUDE: All request/response interfaces from backend

  Types needed:
    - CreateTransferParams (aligns with backend request body)
    - CreateTransferResponse (aligns with backend success response)
    - BackendTransfer (aligns with backend transfer object)
    - TransferFilters (aligns with backend query params)
    - GetTransfersResponse (aligns with backend paginated response)
    - GetTransactionsResponse (aligns with unified transactions endpoint)
    - BackendApiError (aligns with backend error response)

Task 3: Implement Transfer Creation in Backend Service
  MODIFY: peyo-pagos-app/app/services/backendApiService.ts
  ADD: createTransfer method

  Implementation:
    - Convert mobile transfer params to backend format
    - Handle wallet/external_account/crypto_address types
    - Include client_reference_id for idempotency
    - POST to /api/v1/transfers
    - Parse response and handle errors
    - Return typed response

  Map mobile params to backend:
    - fromWalletId → source.id (type: 'wallet')
    - toAddress → destination.address (type: 'crypto_address')
    - toWalletId → destination.id (type: 'wallet')
    - amount, currency, description → direct pass-through

Task 4: Implement Transfer History Fetching
  MODIFY: peyo-pagos-app/app/services/backendApiService.ts
  ADD: getTransfers method
  ADD: getUnifiedTransactions method

  Implementation:
    - GET /api/v1/transfers with query params
    - Support pagination (page, limit)
    - Support filters (status, dateFrom, dateTo, currency)
    - Support sorting (sortBy, sortOrder)
    - GET /api/v1/transactions for unified view
    - Parse paginated responses
    - Return typed arrays

Task 5: Update Transfer History Store - Replace Bridge Calls
  MODIFY: peyo-pagos-app/app/store/transferHistoryStore.ts

  Changes needed:
    a. Import backendApiService
    b. Replace loadBridgeTransfers() implementation:
       - Change from: bridgeTransfersService.getAllCustomerTransfers()
       - Change to: backendApiService.getTransfers()
       - Keep caching logic (lastFetchedBridge, cacheValidityMs)
       - Map backend response to store format

    c. Replace syncFromBridge() implementation:
       - Remove direct Bridge API sync
       - Call backend API to trigger sync
       - Backend handles Bridge sync internally
       - Mobile just loads from backend

    d. Update unifyAndProcessTransfers():
       - Handle backend response format
       - Map backend transfers to TransferDisplay format
       - Keep existing display logic

    e. Keep Supabase-first approach:
       - loadFromSupabase() stays the same
       - loadRecentFromSupabase() stays the same
       - Backend is new source of truth for fresh data

Task 6: Update Transfer Creation in Stores
  MODIFY: peyo-pagos-app/app/store/transferStore.ts

  Changes needed:
    - Replace cryptoTransferService.createTransfer()
    - Use backendApiService.createTransfer()
    - Map mobile transfer params to backend format
    - Handle backend response format
    - Update error messages
    - Keep retry logic for network errors

  Key methods to update:
    - createTransfer()
    - createInternalTransfer()
    - createExternalTransfer()

Task 7: Update Transactions Screen
  MODIFY: peyo-pagos-app/app/(private)/transactions.tsx

  Minimal changes needed:
    - Store already handles data loading
    - Just verify UI displays backend data correctly
    - Test filters with backend API
    - Test pagination with backend API
    - Verify error states work

  No major refactoring - store handles transition

Task 8: Update Environment Variables
  MODIFY: peyo-pagos-app/.env
  MODIFY: peyo-pagos-app/.env.example

  Changes:
    - ADD: EXPO_PUBLIC_BACKEND_API_URL=http://localhost:3000
    - REMOVE: EXPO_PUBLIC_BRIDGE_API_URL (still needed by other services until full migration)
    - REMOVE: EXPO_PUBLIC_BRIDGE_API_KEY (still needed by other services until full migration)
    - KEEP: Supabase env vars (needed for auth)

  Note: Can only remove Bridge vars after all mobile services migrated

Task 9: Remove Dead Code (After Testing)
  MODIFY: peyo-pagos-app/app/services/bridgeTransfersService.ts

  Options:
    a. Delete entire file (if no other usages)
    b. Mark methods as @deprecated
    c. Add console.warn for any remaining calls

  Verify no other code uses:
    - getCustomerTransfers()
    - getAllCustomerTransfers()
    - getRecentTransfers()

Task 10: Update Service Imports Throughout App
  FIND: All imports of bridgeTransfersService
  REPLACE: With backendApiService (where applicable)

  Files to check:
    - transfer-confirmation.tsx
    - withdrawal-confirmation.tsx
    - home.tsx
    - Any other screens using transfer services

  Pattern:
    - Search: import { bridgeTransfersService }
    - Evaluate: Is this for transfer history?
    - Replace: import { backendApiService }
```

---

### Per-Task Pseudocode

#### Task 1: Backend API Service

```typescript
// peyo-pagos-app/app/services/backendApiService.ts

import { supabase } from '@/lib/supabase';

const BACKEND_API_URL = process.env.EXPO_PUBLIC_BACKEND_API_URL || 'http://localhost:3000';

export class BackendApiService {
  private async getAuthHeaders(): Promise<Record<string, string>> {
    // PATTERN: Get Supabase session from auth store
    const { data: { session }, error } = await supabase.auth.getSession();

    if (error || !session) {
      throw new Error('Not authenticated - please log in');
    }

    return {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    };
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<BackendApiResponse<T>> {
    // PATTERN: Retry logic with exponential backoff
    const maxRetries = 3;
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const headers = await this.getAuthHeaders();
        const url = `${BACKEND_API_URL}${endpoint}`;

        console.log(`🔄 Backend API ${options.method || 'GET'}: ${endpoint} (attempt ${attempt})`);

        const response = await fetch(url, {
          ...options,
          headers: {
            ...headers,
            ...options.headers,
          },
        });

        const data = await response.json();

        // Handle error responses
        if (!response.ok) {
          // 401 = token expired, try refreshing (don't retry)
          if (response.status === 401) {
            throw new Error('Session expired - please log in again');
          }

          // 400 = validation error (don't retry)
          if (response.status === 400) {
            throw new Error(data.error?.message || 'Invalid request');
          }

          // 500 = server error (retry)
          if (response.status >= 500 && attempt < maxRetries) {
            lastError = new Error(data.error?.message || 'Server error');
            await this.sleep(1000 * Math.pow(2, attempt));
            continue;
          }

          throw new Error(data.error?.message || 'Request failed');
        }

        console.log(`✅ Backend API Success: ${endpoint}`);
        return data; // Already in backend format: { success, data, error }

      } catch (error) {
        console.error(`❌ Backend API Error (attempt ${attempt}):`, error);
        lastError = error as Error;

        // Network errors - retry
        if (error instanceof TypeError && attempt < maxRetries) {
          await this.sleep(1000 * Math.pow(2, attempt));
          continue;
        }

        // Other errors - don't retry
        break;
      }
    }

    // All retries failed
    return {
      success: false,
      error: {
        message: lastError?.message || 'Request failed after retries',
        code: 'NETWORK_ERROR',
      },
    };
  }

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // IMPLEMENT: Transfer methods in Task 3 and 4
}

export const backendApiService = new BackendApiService();
```

#### Task 5: Update Transfer History Store

```typescript
// peyo-pagos-app/app/store/transferHistoryStore.ts

// MODIFY: loadBridgeTransfers method
loadBridgeTransfers: async (customerId: string, forceRefresh = false) => {
  const state = get();
  const now = new Date();

  // Check cache (keep existing logic)
  if (!forceRefresh && state.lastFetchedBridge && state.isDataFresh()) {
    console.log('🔄 Transfer data is fresh, skipping fetch');
    return;
  }

  set({ isLoadingBridgeTransfers: true, bridgeTransfersError: null });

  try {
    console.log('🔄 Loading transfers from backend API for customer:', customerId);

    // REPLACE: This is the key change
    // OLD: const result = await bridgeTransfersService.getAllCustomerTransfers(customerId, 100);
    // NEW: Call backend API instead
    const { backendApiService } = await import('@/app/services/backendApiService');

    const result = await backendApiService.getTransfers({
      limit: 100,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });

    if (result.success && result.data) {
      // Map backend transfers to store format
      const bridgeTransfers = result.data.transfers.map((transfer: any) => ({
        id: transfer.bridgeTransferId,
        source: 'bridge_transfer' as const,
        bridgeTransferId: transfer.bridgeTransferId,
        customerId: customerId, // Backend doesn't return this, use from param
        amount: transfer.amount,
        currency: transfer.currency,
        source_payment_rail: transfer.source_payment_rail || 'unknown',
        destination_payment_rail: transfer.destination_payment_rail || 'unknown',
        source_currency: transfer.source_currency || transfer.currency,
        destination_currency: transfer.destination_currency || transfer.currency,
        state: transfer.state,
        created_at: transfer.createdAt,
        updated_at: transfer.updatedAt,
        raw_data: transfer, // Store full backend response
      }));

      set({ bridgeTransfers, lastFetchedBridge: now });
      console.log(`✅ Loaded ${bridgeTransfers.length} transfers from backend API`);
    } else {
      set({ bridgeTransfersError: result.error?.message || 'Failed to fetch transfers' });
    }
  } catch (error) {
    console.error('❌ Error loading transfers from backend:', error);
    set({ bridgeTransfersError: error instanceof Error ? error.message : 'Unknown error' });
  } finally {
    set({ isLoadingBridgeTransfers: false });
  }
},

// MODIFY: syncFromBridge method
syncFromBridge: async (customerId: string, walletIds: string[], liquidationAddresses: string[]) => {
  console.log('🔄 Syncing fresh data from backend API...');

  try {
    // Backend handles the Bridge sync internally
    // Mobile just needs to load from backend, which will sync if needed
    await get().loadBridgeTransfers(customerId, true); // Force refresh

    // Backend persists to database, so we can load from Supabase after
    await get().loadFromSupabase(customerId);

    console.log('✅ Sync complete via backend API');
  } catch (error) {
    console.error('❌ Error syncing via backend:', error);
    set({ unifiedError: error instanceof Error ? error.message : 'Sync failed' });
  }
},
```

---

## Validation Loop

### Level 1: Type Safety & Compilation

```bash
# Run TypeScript compiler
cd peyo-pagos-app
npx tsc --noEmit

# Expected: No type errors
# If errors: Fix types in BackendApiTypes.ts and service methods
```

### Level 2: Unit Testing Backend Service

```typescript
// CREATE: peyo-pagos-app/__tests__/services/backendApiService.test.ts

describe('BackendApiService', () => {
  beforeEach(() => {
    // Mock supabase.auth.getSession
    jest.mock('@/lib/supabase');
  });

  describe('createTransfer', () => {
    it('should create transfer with valid params', async () => {
      // Mock fetch to return success response
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          success: true,
          data: {
            transferId: 'transfer_123',
            bridgeTransferId: 'bridge_123',
            state: 'awaiting_funds',
            amount: '100.00',
            currency: 'USDC',
          },
        }),
      });

      const result = await backendApiService.createTransfer({
        source: { type: 'wallet', id: 'wallet_123' },
        destination: { type: 'crypto_address', address: '0x...' },
        amount: '100.00',
        currency: 'USDC',
      });

      expect(result.success).toBe(true);
      expect(result.data?.transferId).toBe('transfer_123');
    });

    it('should handle 401 authentication error', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: false,
        status: 401,
        json: async () => ({
          success: false,
          error: { message: 'Unauthorized' },
        }),
      });

      const result = await backendApiService.createTransfer({...});

      expect(result.success).toBe(false);
      expect(result.error?.message).toContain('log in');
    });

    it('should retry on 500 server error', async () => {
      // First 2 calls fail, 3rd succeeds
      global.fetch = jest.fn()
        .mockResolvedValueOnce({
          ok: false,
          status: 500,
          json: async () => ({ success: false, error: { message: 'Server error' } }),
        })
        .mockResolvedValueOnce({
          ok: false,
          status: 500,
          json: async () => ({ success: false, error: { message: 'Server error' } }),
        })
        .mockResolvedValueOnce({
          ok: true,
          json: async () => ({ success: true, data: {...} }),
        });

      const result = await backendApiService.createTransfer({...});

      expect(result.success).toBe(true);
      expect(fetch).toHaveBeenCalledTimes(3);
    });
  });

  describe('getTransfers', () => {
    it('should fetch transfers with filters', async () => {
      global.fetch = jest.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          success: true,
          data: {
            transfers: [
              { transferId: 'tx1', amount: '50.00', currency: 'USDC' },
              { transferId: 'tx2', amount: '75.00', currency: 'USDC' },
            ],
            pagination: { page: 1, limit: 10, total: 2, totalPages: 1 },
          },
        }),
      });

      const result = await backendApiService.getTransfers({
        limit: 10,
        status: 'completed',
      });

      expect(result.success).toBe(true);
      expect(result.data?.transfers).toHaveLength(2);
      expect(fetch).toHaveBeenCalledWith(
        expect.stringContaining('/api/v1/transfers?limit=10&status=completed'),
        expect.any(Object)
      );
    });
  });
});
```

```bash
# Run tests
npm test __tests__/services/backendApiService.test.ts

# Expected: All tests pass
# If failing: Fix backendApiService implementation
```

### Level 3: Integration Test with Real Backend

```bash
# Start backend server
cd dashboard-peyo-pagos
npm run dev
# Backend running on http://localhost:3000

# Start mobile app
cd peyo-pagos-app
npx expo start --go

# Test flow:
# 1. Log in to mobile app
# 2. Navigate to transactions screen
# 3. Verify transfers load from backend
# 4. Create a new transfer
# 5. Verify it appears in history
# 6. Check backend logs show API calls

# Expected results:
# - Transactions screen loads transfers
# - No errors in console
# - Backend logs show: POST /api/v1/transfers, GET /api/v1/transfers
# - No Bridge API calls from mobile (check network tab)
# - Transfer creation works
# - Transfer appears in history immediately
```

### Level 4: E2E Testing Transfer Creation

```typescript
// tests/integration/transfer-creation.test.ts

describe('Transfer Creation Flow', () => {
  it('should create transfer through backend API', async () => {
    // 1. Mock Supabase auth
    const mockSession = {
      access_token: 'test_token_123',
      user: { id: 'user_123', email: 'test@example.com' },
    };
    jest.spyOn(supabase.auth, 'getSession').mockResolvedValue({
      data: { session: mockSession },
      error: null,
    });

    // 2. Mock backend API response
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        data: {
          transferId: 'transfer_123',
          bridgeTransferId: 'bridge_123',
          state: 'awaiting_funds',
          amount: '100.00',
          currency: 'USDC',
        },
      }),
    });

    // 3. Call transfer creation
    const result = await backendApiService.createTransfer({
      source: { type: 'wallet', id: 'wallet_123' },
      destination: { type: 'crypto_address', address: '0xABCD...', network: 'ethereum' },
      amount: '100.00',
      currency: 'USDC',
      description: 'Test transfer',
    });

    // 4. Verify request
    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:3000/api/v1/transfers',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Authorization': 'Bearer test_token_123',
          'Content-Type': 'application/json',
        }),
        body: expect.stringContaining('"amount":"100.00"'),
      })
    );

    // 5. Verify response
    expect(result.success).toBe(true);
    expect(result.data?.transferId).toBe('transfer_123');
    expect(result.data?.amount).toBe('100.00');
  });
});
```

```bash
# Run integration tests
npm test tests/integration/transfer-creation.test.ts

# Expected: Test passes
# If failing: Check request format, auth headers, backend response
```

---

## Final Validation Checklist

### Code Quality
- [ ] TypeScript compiles with no errors: `npx tsc --noEmit`
- [ ] ESLint passes: `npm run lint`
- [ ] Unit tests pass: `npm test`
- [ ] Integration tests pass
- [ ] No console errors in mobile app

### Functional Requirements
- [ ] Transfer creation works through backend API
- [ ] Transfer history loads from backend API
- [ ] Pagination works correctly
- [ ] Filters work (status, date, currency)
- [ ] Sorting works (date, amount, status)
- [ ] Error messages are user-friendly
- [ ] Loading states display correctly
- [ ] Retry logic works for network errors

### Security Requirements
- [ ] Bridge API keys removed from mobile `.env` (after full migration)
- [ ] All requests include Authorization header
- [ ] Token expiration handled gracefully
- [ ] No API keys in mobile app code
- [ ] Backend validates user ownership of resources

### Performance Requirements
- [ ] Transactions screen loads in < 2 seconds
- [ ] No unnecessary API calls (check network tab)
- [ ] Caching works (no refetch on navigation back)
- [ ] Pagination doesn't reload all data

### User Experience
- [ ] No visual changes to UI
- [ ] Error messages are clear and actionable
- [ ] Loading spinners show during API calls
- [ ] Retry button works when errors occur
- [ ] Pull-to-refresh works

### Documentation
- [ ] Code comments explain backend API usage
- [ ] README updated with new environment variables
- [ ] API service documented with JSDoc
- [ ] Types exported and documented

---

## Anti-Patterns to Avoid

- ❌ Don't mix direct Bridge API calls with backend API calls (all or nothing)
- ❌ Don't remove Bridge API keys from mobile until ALL services migrated
- ❌ Don't skip authentication - every backend request must have JWT token
- ❌ Don't ignore 401 errors - handle token expiration properly
- ❌ Don't retry validation errors (400) - only retry network/server errors (5xx)
- ❌ Don't hardcode backend URL - use environment variable
- ❌ Don't skip error handling - backend errors must be user-friendly
- ❌ Don't forget to map backend response format to mobile types
- ❌ Don't cache authentication tokens - always get fresh session
- ❌ Don't make parallel duplicate requests - respect existing cache logic

---

## Confidence Score

**8/10** - High confidence for one-pass implementation success

### Reasoning:
- ✅ Backend API already implemented and tested
- ✅ Clear mapping between old and new services
- ✅ Comprehensive type definitions provided
- ✅ Detailed pseudocode for each task
- ✅ Known gotchas documented (auth, response format, retry logic)
- ✅ Validation strategy is executable and comprehensive
- ⚠️ Minor risk: Mapping backend response to mobile display format (need careful testing)
- ⚠️ Minor risk: Ensuring all import references are updated (need thorough search)

### Mitigation for Risks:
1. Start with type definitions first (compile errors will catch mapping issues)
2. Use global search for all service imports before removing dead code
3. Test each task before moving to next one
4. Keep backend API running locally during development

---

## Next Steps After Completion

1. **Monitor Production**
   - Check backend API logs for errors
   - Monitor transfer success rates
   - Track API response times

2. **Migrate Other Services**
   - Apply same pattern to wallet operations
   - Migrate card operations
   - Migrate virtual account operations

3. **Remove Bridge API Keys**
   - Only after ALL mobile services migrated
   - Update `.env.example` to remove Bridge vars
   - Update documentation

4. **Performance Optimization**
   - Add backend caching (Redis)
   - Implement request batching
   - Optimize database queries

---

**PRP Version:** 1.0
**Created:** 2025-10-13
**Author:** Claude Code Analysis Agent
**Status:** Ready for Implementation
