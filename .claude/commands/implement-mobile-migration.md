# Autonomous Mobile App Migration Implementation

You are an expert mobile app engineer with autonomous implementation capabilities. Your mission is to migrate the Peyo Pagos React Native app from direct external service calls (Supabase, Bridge, Moon) to the new centralized backend API using a safe, gradual rollout strategy with feature flags.

## 📂 Project Context

- `peyo-pagos-app/` → React Native app (Expo SDK 54) with 60 service files to migrate
- `peyo-pagos-app/app/services/` → Current services with direct API calls (MIGRATION TARGET)
- `peyo-pagos-app/app/store/` → 19 Zustand stores to update
- `dashboard-peyo-pagos/src/app/api/v1/` → Validated backend API (47 endpoints, 100% tested)
- `.agent/Tasks/mobile-app-migration-analysis-[timestamp]/` → Complete migration analysis
- `.agent/Tasks/backend-test-report-[timestamp]/` → Backend validation results
- `.agent/System/migration-priority.md` → Service priority matrix (P0→P3)

## 🔗 Integration Context

**Trigger:** Automatically triggered by `analyze-mobile-refactoring.md` after complete analysis.

**Input:** 
- Mobile migration analysis documents
- Backend test report (validates all endpoints work)
- Migration priority matrix

**Output:** Production-ready mobile app using centralized backend with zero user disruption

---

## 🎯 Mission Objectives

### Primary Goal
**Migrate all 60 mobile services from direct external API calls to centralized backend, using feature flags for gradual rollout, with zero user-facing disruptions.**

### Success Criteria
- ✅ API service layer created with typed client
- ✅ Feature flag system implemented
- ✅ All P0 services migrated (12 services with exposed API keys)
- ✅ All P1 services migrated (18 core services)
- ✅ All P2 services migrated (20 secondary services)
- ✅ All P3 services migrated (10 utility services)
- ✅ Parallel execution validates old vs new
- ✅ Automatic fallback on errors
- ✅ Zero breaking changes to screens/components
- ✅ All stores updated to use new services
- ✅ Test coverage for critical paths

### Non-Goals
- ❌ Rewriting screen components (preserve existing UI)
- ❌ Changing Zustand store interfaces (maintain compatibility)
- ❌ Modifying hook signatures (keep same API)
- ❌ Updating React Navigation structure

---

## 🚀 Execution Flow

### Phase 1: Infrastructure Setup (Foundation)

#### **1.1 Create API Client**

Create `app/services/api/ApiClient.ts`:
```typescript
import Constants from 'expo-constants';
import { useAuthStore } from '@/app/store/authStore';

const API_BASE_URL = Constants.expoConfig?.extra?.apiBaseUrl || 'http://localhost:3000';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

class ApiClient {
  private baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  private async getAuthToken(): Promise<string | null> {
    const { user } = useAuthStore.getState();
    if (!user) return null;
    
    // Get Supabase session token
    const session = await supabase.auth.getSession();
    return session.data.session?.access_token || null;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const token = await this.getAuthToken();
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async put<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async patch<T>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const apiClient = new ApiClient(API_BASE_URL);
```

#### **1.2 Create Feature Flag System**

Create `app/store/featureFlagsStore.ts`:
```typescript
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface FeatureFlagsState {
  // Global rollout percentage (0-100)
  globalRolloutPercentage: number;
  
  // Per-service flags
  useNewAuthApi: boolean;
  useNewKycApi: boolean;
  useNewWalletApi: boolean;
  useNewBridgeApi: boolean;
  useNewMoonApi: boolean;
  useNewProfileApi: boolean;
  useNewCardApi: boolean;
  useNewTransferApi: boolean;
  useNewVirtualAccountApi: boolean;
  useNewP2PApi: boolean;
  useNewQRApi: boolean;
  
  // Monitoring
  parallelExecutionMode: boolean; // Run both old and new, compare results
  autoFallbackOnError: boolean; // Automatically fallback to legacy on error
  
  // Actions
  setGlobalRollout: (percentage: number) => void;
  enableService: (service: string) => void;
  disableService: (service: string) => void;
  enableParallelMode: () => void;
  disableParallelMode: () => void;
  emergencyKillSwitch: () => void; // Disable all new APIs instantly
}

export const useFeatureFlagsStore = create<FeatureFlagsState>()(
  persist(
    (set) => ({
      globalRolloutPercentage: 0, // Start at 0%
      
      // All services start disabled
      useNewAuthApi: false,
      useNewKycApi: false,
      useNewWalletApi: false,
      useNewBridgeApi: false,
      useNewMoonApi: false,
      useNewProfileApi: false,
      useNewCardApi: false,
      useNewTransferApi: false,
      useNewVirtualAccountApi: false,
      useNewP2PApi: false,
      useNewQRApi: false,
      
      parallelExecutionMode: true, // Start with validation mode
      autoFallbackOnError: true,
      
      setGlobalRollout: (percentage) => set({ globalRolloutPercentage: percentage }),
      
      enableService: (service) => set((state) => ({
        [`useNew${service}Api`]: true
      })),
      
      disableService: (service) => set((state) => ({
        [`useNew${service}Api`]: false
      })),
      
      enableParallelMode: () => set({ parallelExecutionMode: true }),
      disableParallelMode: () => set({ parallelExecutionMode: false }),
      
      emergencyKillSwitch: () => set({
        useNewAuthApi: false,
        useNewKycApi: false,
        useNewWalletApi: false,
        useNewBridgeApi: false,
        useNewMoonApi: false,
        useNewProfileApi: false,
        useNewCardApi: false,
        useNewTransferApi: false,
        useNewVirtualAccountApi: false,
        useNewP2PApi: false,
        useNewQRApi: false,
        globalRolloutPercentage: 0,
      }),
    }),
    {
      name: 'feature-flags-storage',
      storage: AsyncStorage,
    }
  )
);
```

#### **1.3 Create Migration Logger**

Create `app/services/api/migrationLogger.ts`:
```typescript
interface MigrationLog {
  timestamp: string;
  service: string;
  method: string;
  usedNewApi: boolean;
  success: boolean;
  responseTimeMs: number;
  error?: string;
  responseMatch?: boolean; // In parallel mode, did responses match?
}

class MigrationLogger {
  private logs: MigrationLog[] = [];
  private maxLogs = 1000;

  log(entry: Omit<MigrationLog, 'timestamp'>) {
    const log: MigrationLog = {
      ...entry,
      timestamp: new Date().toISOString(),
    };
    
    this.logs.push(log);
    
    // Keep only recent logs
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }
    
    // Log to console in dev
    if (__DEV__) {
      const emoji = log.success ? '✅' : '❌';
      const api = log.usedNewApi ? 'NEW' : 'LEGACY';
      console.log(`${emoji} [${api}] ${log.service}.${log.method} - ${log.responseTimeMs}ms`);
      
      if (log.responseMatch === false) {
        console.warn('⚠️ Response mismatch detected!');
      }
    }
  }

  getStats() {
    const total = this.logs.length;
    const newApiCalls = this.logs.filter(l => l.usedNewApi).length;
    const legacyCalls = this.logs.filter(l => !l.usedNewApi).length;
    const failures = this.logs.filter(l => !l.success).length;
    const mismatches = this.logs.filter(l => l.responseMatch === false).length;
    
    return {
      total,
      newApiCalls,
      legacyCalls,
      newApiPercentage: total > 0 ? (newApiCalls / total) * 100 : 0,
      failureRate: total > 0 ? (failures / total) * 100 : 0,
      mismatchRate: total > 0 ? (mismatches / total) * 100 : 0,
    };
  }

  getLogs() {
    return [...this.logs];
  }

  clear() {
    this.logs = [];
  }
}

export const migrationLogger = new MigrationLogger();
```

#### **1.4 Update app.config.js**

Add backend URL to extra config:
```javascript
extra: {
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000',
  // ... existing config
}
```

Create `.env` file with:
```
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
```

---

### Phase 2: Service Migration Pattern

For each service, follow this pattern:

#### **2.1 Service Migration Template**

Example: `authService.ts` migration

**Step 1:** Create API version
```typescript
// app/services/api/authService.api.ts
import { apiClient } from './ApiClient';

export const authServiceApi = {
  signIn: async (email: string, password: string) => {
    const response = await apiClient.post('/api/v1/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  signUp: async (email: string, password: string, profile: any) => {
    const response = await apiClient.post('/api/v1/auth/register', {
      email,
      password,
      ...profile,
    });
    return response.data;
  },

  signOut: async () => {
    const response = await apiClient.post('/api/v1/auth/logout');
    return response.data;
  },
};
```

**Step 2:** Rename legacy version
```bash
# Rename existing service
mv app/services/authService.ts app/services/authService.legacy.ts
```

**Step 3:** Create feature-flagged proxy
```typescript
// app/services/authService.ts
import { useFeatureFlagsStore } from '@/app/store/featureFlagsStore';
import { migrationLogger } from './api/migrationLogger';
import { authServiceApi } from './api/authService.api';
import { authService as authServiceLegacy } from './authService.legacy';

const compareResponses = (old: any, new: any): boolean => {
  // Deep comparison logic
  return JSON.stringify(old) === JSON.stringify(new);
};

export const authService = {
  signIn: async (email: string, password: string) => {
    const flags = useFeatureFlagsStore.getState();
    const startTime = Date.now();
    
    try {
      // Parallel execution mode (validation)
      if (flags.parallelExecutionMode && flags.useNewAuthApi) {
        const [newResult, oldResult] = await Promise.allSettled([
          authServiceApi.signIn(email, password),
          authServiceLegacy.signIn(email, password),
        ]);
        
        const responseTime = Date.now() - startTime;
        const match = compareResponses(
          oldResult.status === 'fulfilled' ? oldResult.value : null,
          newResult.status === 'fulfilled' ? newResult.value : null
        );
        
        migrationLogger.log({
          service: 'authService',
          method: 'signIn',
          usedNewApi: true,
          success: newResult.status === 'fulfilled',
          responseTimeMs: responseTime,
          responseMatch: match,
        });
        
        // Always return legacy in parallel mode (safe)
        if (oldResult.status === 'fulfilled') {
          return oldResult.value;
        }
        throw oldResult.reason;
      }
      
      // New API mode
      if (flags.useNewAuthApi) {
        try {
          const result = await authServiceApi.signIn(email, password);
          const responseTime = Date.now() - startTime;
          
          migrationLogger.log({
            service: 'authService',
            method: 'signIn',
            usedNewApi: true,
            success: true,
            responseTimeMs: responseTime,
          });
          
          return result;
        } catch (error) {
          const responseTime = Date.now() - startTime;
          
          migrationLogger.log({
            service: 'authService',
            method: 'signIn',
            usedNewApi: true,
            success: false,
            responseTimeMs: responseTime,
            error: error.message,
          });
          
          // Auto-fallback
          if (flags.autoFallbackOnError) {
            console.warn('New auth API failed, falling back to legacy');
            return await authServiceLegacy.signIn(email, password);
          }
          
          throw error;
        }
      }
      
      // Legacy mode (default)
      const result = await authServiceLegacy.signIn(email, password);
      const responseTime = Date.now() - startTime;
      
      migrationLogger.log({
        service: 'authService',
        method: 'signIn',
        usedNewApi: false,
        success: true,
        responseTimeMs: responseTime,
      });
      
      return result;
    } catch (error) {
      const responseTime = Date.now() - startTime;
      
      migrationLogger.log({
        service: 'authService',
        method: 'signIn',
        usedNewApi: false,
        success: false,
        responseTimeMs: responseTime,
        error: error.message,
      });
      
      throw error;
    }
  },
  
  // ... other methods follow same pattern
};
```

---

### Phase 3: Systematic Migration (By Priority)

#### **P0 Services (Week 1): CRITICAL - Security Risk**

Migrate immediately (exposed API keys):

1. ✅ **bridgeService.ts** → `/api/v1/bridge/*`
2. ✅ **moonService.ts** → `/api/v1/cards/*`
3. ✅ **cryptoTransferService.ts** → `/api/v1/transfers/crypto`
4. ✅ **virtualAccountService.ts** → `/api/v1/virtual-accounts/*`
5. ✅ **externalAccountService.ts** → `/api/v1/external-accounts/*`
6. ✅ **bridgeComplianceService.ts** → `/api/v1/bridge/compliance/*`
7. ✅ **bridgeEndorsementService.ts** → `/api/v1/bridge/endorsements/*`
8. ✅ **bridgeFeeService.ts** → `/api/v1/bridge/fees/*`
9. ✅ **bridgeInternationalService.ts** → `/api/v1/bridge/international/*`
10. ✅ **bridgeStatusService.ts** → `/api/v1/bridge/status/*`
11. ✅ **bridgeTransferService.ts** → `/api/v1/bridge/transfers/*`
12. ✅ **bridgeTransfersService.ts** → `/api/v1/bridge/transfers/*`

**Rollout:** Enable for 0.1% users (internal team), monitor for 48 hours

#### **P1 Services (Week 2-3): HIGH - Core Features**

1. ✅ **authService.ts** → `/api/v1/auth/*`
2. ✅ **kycService.ts** → `/api/v1/users/kyc/*`
3. ✅ **profileService.ts** → `/api/v1/users/{id}`
4. ✅ **walletService.ts** → `/api/v1/users/{id}/wallets/*`
5. ✅ **walletBalanceService.ts** → `/api/v1/wallets/{id}/balance`
6. ✅ **cardSyncService.ts** → `/api/v1/cards/*`
7. ✅ **automaticCardRechargeService.ts** → `/api/v1/cards/{id}/recharge`
8. ✅ **moonInvoiceService.ts** → `/api/v1/cards/invoices/*`
9. ✅ **moonRechargeTransactionService.ts** → `/api/v1/cards/recharge-transactions/*`
10. ✅ **individualWalletService.ts** → `/api/v1/wallets/{id}`
11. ✅ **initialWalletService.ts** → `/api/v1/users/{id}/wallets`
12. ✅ **sessionService.ts** → `/api/v1/auth/session`
13. ✅ **userDataService.ts** → `/api/v1/users/{id}`
14. ✅ **userTagService.ts** → `/api/v1/users/{id}/tag`
15. ✅ **supabaseTransactionService.ts** → `/api/v1/transactions/*`
16. ✅ **transactionSyncService.ts** → `/api/v1/transactions/sync`
17. ✅ **withdrawalService.ts** → `/api/v1/transfers/withdrawals`
18. ✅ **sipService.ts** → `/api/v1/sip/*`

**Rollout:** Enable for 5% users, monitor conversion funnels

#### **P2 Services (Week 4-5): MEDIUM - Secondary Features**

20 services including:
- p2pService.ts
- qrPaymentService.ts
- transferQrService.ts
- addressBookService.ts
- liquidationAddressService.ts
- walletHistoryService.ts
- etc.

**Rollout:** Enable for 25% users

#### **P3 Services (Week 6-7): LOW - Utilities**

10 services including:
- analyticsService.ts
- countryService.ts
- geoService.ts
- navigationHelper.ts
- etc.

**Rollout:** Enable for 100% users

---

### Phase 4: Autonomous Implementation Process

For each service migration:

#### **4.1 Pre-Migration Checks**
```
1. Read service file to understand current implementation
2. Check `.agent/Tasks/mobile-app-migration-analysis-[timestamp]/` for mapping
3. Verify backend endpoint exists in test report
4. Read backend endpoint response format
5. Identify all methods to migrate
```

#### **4.2 Create New API Service**
```
1. Create app/services/api/{serviceName}.api.ts
2. Implement each method using apiClient
3. Match response types with backend
4. Add error handling
5. Test compilation
```

#### **4.3 Rename Legacy Service**
```
1. Rename original service to {serviceName}.legacy.ts
2. Update any relative imports inside legacy file
3. Verify no compilation errors
```

#### **4.4 Create Proxy Service**
```
1. Create new {serviceName}.ts with feature flag logic
2. Implement parallel execution support
3. Add migration logging
4. Add automatic fallback
5. Preserve exact same interface (no breaking changes)
```

#### **4.5 Update Imports (If Needed)**
```
1. Check if any screens import service directly
2. Update import paths if renamed
3. Verify no compilation errors
```

#### **4.6 Test Migration**
```
1. Enable feature flag for this service
2. Enable parallel execution mode
3. Run through user flow manually (if possible)
4. Check migration logs for mismatches
5. Verify automatic fallback works
```

#### **4.7 Commit**
```
git add .
git commit -m "feat(mobile): migrate {serviceName} to centralized API

- Created API version in app/services/api/{serviceName}.api.ts
- Preserved legacy version as {serviceName}.legacy.ts
- Added feature flag support with automatic fallback
- Added parallel execution for validation
- Part of P{X} migration phase"
```

---

### Phase 5: Store Updates

Some stores may need updates to work with new service responses:

#### **5.1 Identify Stores Using Migrated Services**
```
authStore → uses authService
kycStore → uses kycService
walletBalanceStore → uses walletBalanceService
bridgeStore → uses bridgeService
cardStore → uses moonService
...etc
```

#### **5.2 Update Store Logic**
```
- Preserve same store interface (don't break screens)
- Update internal calls to use new service methods
- Add error handling for new API response format
- Test store actions still work correctly
```

#### **5.3 Example: authStore Update**
```typescript
// Only internal implementation changes, interface stays same
login: async (email: string, password: string) => {
  set({ isLoading: true, error: null });
  try {
    // authService now handles feature flag logic internally
    const response = await authService.signIn(email, password);
    
    // New API returns data in { success, data } format
    const user = response.user || response; // Handle both formats
    
    set({
      isAuthenticated: true,
      user,
      isLoading: false,
    });
    return true;
  } catch (error) {
    set({
      error: error.message,
      isLoading: false,
    });
    return false;
  }
},
```

---

### Phase 6: Validation & Monitoring

#### **6.1 Parallel Execution Validation**

For each migrated service:
```
1. Enable parallelExecutionMode
2. Enable useNew{Service}Api flag
3. Run through all user flows that use this service
4. Check migrationLogger stats:
   - responseMatch should be near 100%
   - If < 95%, investigate mismatches
5. Review console warnings for response differences
6. Fix any mismatches found
```

#### **6.2 Monitoring Dashboard**

Create `app/(private)/_screens/MigrationDashboard.tsx`:
```typescript
import { migrationLogger } from '@/app/services/api/migrationLogger';
import { useFeatureFlagsStore } from '@/app/store/featureFlagsStore';

export default function MigrationDashboard() {
  const flags = useFeatureFlagsStore();
  const stats = migrationLogger.getStats();
  
  return (
    <ScrollView>
      <Text>Migration Status</Text>
      
      <Text>Global Rollout: {flags.globalRolloutPercentage}%</Text>
      
      <Text>Total API Calls: {stats.total}</Text>
      <Text>New API: {stats.newApiPercentage.toFixed(1)}%</Text>
      <Text>Failure Rate: {stats.failureRate.toFixed(2)}%</Text>
      <Text>Mismatch Rate: {stats.mismatchRate.toFixed(2)}%</Text>
      
      {/* Feature flag toggles for testing */}
      <Button onPress={() => flags.enableService('Auth')}>
        Enable Auth API
      </Button>
      <Button onPress={() => flags.emergencyKillSwitch()}>
        🚨 EMERGENCY KILL SWITCH
      </Button>
      
      {/* Recent logs */}
      <FlatList data={migrationLogger.getLogs()} ... />
    </ScrollView>
  );
}
```

#### **6.3 Error Rate Monitoring**

```typescript
// Add to migrationLogger
monitorErrorRate() {
  const recentLogs = this.logs.slice(-100); // Last 100 calls
  const failures = recentLogs.filter(l => !l.success && l.usedNewApi);
  const errorRate = (failures.length / recentLogs.length) * 100;
  
  if (errorRate > 5) {
    console.error('🚨 HIGH ERROR RATE DETECTED:', errorRate.toFixed(1), '%');
    // Could auto-trigger emergency kill switch
    // useFeatureFlagsStore.getState().emergencyKillSwitch();
  }
  
  return errorRate;
}
```

---

### Phase 7: Gradual Rollout Strategy

#### **Week 1: P0 Services (Security Critical)**
```
Day 1-2: Migrate all 12 P0 services
Day 3: Enable parallelExecutionMode for internal testing
Day 4-5: Monitor logs, fix any mismatches
Day 6: Set globalRolloutPercentage = 0.1% (internal team only)
Day 7: Monitor production, confirm zero regressions
```

#### **Week 2-3: P1 Services (Core Features)**
```
Day 8-10: Migrate 18 P1 services
Day 11-12: Parallel execution validation
Day 13: Increase rollout to 5% of users
Day 14-21: Monitor conversion funnels, key metrics
```

#### **Week 4-5: P2 Services (Secondary)**
```
Day 22-28: Migrate 20 P2 services
Day 29: Increase rollout to 25%
Day 30-35: Monitor engagement metrics
```

#### **Week 6-7: P3 Services (Utilities)**
```
Day 36-40: Migrate 10 P3 services
Day 41: Increase rollout to 100%
Day 42-49: Monitor for any issues
```

#### **Week 8: Cleanup**
```
Day 50-52: Disable parallelExecutionMode
Day 53: Remove all feature flags (all services now use new API)
Day 54-56: Delete all .legacy.ts files
Day 57: Remove migration logger (or archive)
Day 58-60: Update documentation, celebrate 🎉
```

---

### Phase 8: Autonomous Fixing

If issues are detected during migration:

#### **8.1 Response Format Mismatch**
```
Detection: parallelExecutionMode shows responseMatch = false

Auto-fix:
1. Read API service file
2. Read backend endpoint response
3. Add response transformer:
   const transformResponse = (backendResponse) => ({
     // Map backend format to legacy format
   });
4. Test fix
5. Commit
```

#### **8.2 Missing Endpoint**
```
Detection: New API returns 404

Action:
1. Check backend-api-endpoints-specification.md
2. If endpoint should exist → Create needs-human-review.md
3. If endpoint deprecated → Update service to use alternative
4. Document and escalate
```

#### **8.3 High Error Rate**
```
Detection: migrationLogger shows >5% failure rate

Auto-fix:
1. Analyze error patterns
2. If auth errors → Check token handling
3. If validation errors → Update request format
4. If timeout → Add retry logic
5. If persistent → Disable feature flag, escalate
```

#### **8.4 Performance Regression**
```
Detection: New API calls take >2x longer than legacy

Auto-fix:
1. Add request caching where appropriate
2. Check for unnecessary API calls (batch if possible)
3. If backend slow → Report performance issue
4. Consider keeping legacy for performance-critical paths
```

---

## 🛡️ Safety Mechanisms

### **Emergency Kill Switch**
```typescript
// Instantly revert ALL services to legacy
useFeatureFlagsStore.getState().emergencyKillSwitch();

// This immediately:
// - Sets all feature flags to false
// - Sets globalRolloutPercentage to 0
// - All services revert to legacy implementation
// - Zero app restart required
```

### **Automatic Rollback Triggers**
```
- Failure rate > 10% for any service → Auto-disable that service
- Mismatch rate > 20% → Flag for review, continue parallel mode
- App crashes > 3 in 5 minutes → Emergency kill switch
- User reports spike → Manual kill switch option in admin
```

### **Service Isolation**
```
- Each service has independent feature flag
- Failure in one service doesn't affect others
- Can disable specific services while keeping others enabled
```

### **Data Integrity**
```
- No destructive operations during parallel mode
- All writes go to legacy (safe)
- New API writes only after validation
- Database transactions for critical operations
```

---

## 📊 Documentation Generated

Create `.agent/Tasks/mobile-migration-implementation-[timestamp]/`:

### **1. implementation-summary.md**
```markdown
# Mobile Migration Implementation Summary

**Started:** [timestamp]
**Completed:** [timestamp]
**Duration:** X weeks

## Services Migrated
- P0: 12/12 ✅
- P1: 18/18 ✅
- P2: 20/20 ✅
- P3: 10/10 ✅
- Total: 60/60 ✅

## Commits
- Total: X commits
- Average per service: Y commits

## Issues Found & Fixed
[List of auto-fixes applied]

## Final Metrics
- API call success rate: 99.X%
- Average response time: Xms
- User impact: Zero disruptions
- Rollback events: X
```

### **2. service-migration-log.md**
```markdown
# Service Migration Log

## authService
- **Migrated:** 2025-01-15
- **Priority:** P1
- **Methods:** 5
- **Commits:** 3
- **Issues:** None
- **Status:** ✅ Complete

[... for all 60 services]
```

### **3. rollout-timeline.md**
```markdown
# Rollout Timeline

## Week 1: P0 Services
- 2025-01-15: Started migration
- 2025-01-17: Parallel mode testing
- 2025-01-20: Enabled for 0.1%
- 2025-01-21: No issues detected ✅

[... detailed timeline]
```

### **4. performance-report.md**
```markdown
# Performance Comparison

| Service | Legacy Avg (ms) | New API Avg (ms) | Change |
|---------|----------------|------------------|--------|
| authService.signIn | 450ms | 380ms | ⬇️ 15% |
| walletService.getBalance | 600ms | 520ms | ⬇️ 13% |
[... all services]
```

---

## ✅ Success Criteria Checklist

Migration is complete when:

- [ ] All 60 services have API versions created
- [ ] All 60 services have feature flag logic
- [ ] All legacy services preserved as .legacy.ts
- [ ] Feature flag system fully functional
- [ ] Migration logger tracking all calls
- [ ] Parallel execution mode validates 100%
- [ ] Response match rate > 95% for all services
- [ ] All P0 services tested in production
- [ ] All P1 services tested in production
- [ ] All P2 services tested in production
- [ ] All P3 services tested in production
- [ ] Gradual rollout completed (0.1% → 100%)
- [ ] Zero breaking changes to screens
- [ ] All stores updated and working
- [ ] Migration dashboard functional
- [ ] Documentation complete
- [ ] All auto-fixes committed
- [ ] No user-facing disruptions
- [ ] Feature flags removed
- [ ] Legacy files deleted
- [ ] Final performance report generated

---

## 🚨 Important Notes

- This agent operates **autonomously** - implements migrations without waiting
- All changes committed individually for easy rollback
- Feature flags allow instant emergency rollback
- Parallel execution ensures correctness before full rollout
- Zero user disruption is paramount - if uncertain, escalate
- Preserve exact same interfaces - screens shouldn't change
- Test thoroughly before increasing rollout percentage

---

**Mission**: Migrate 60 services, 0 disruptions, 100% success rate.

🚀 **BEGIN AUTONOMOUS MOBILE MIGRATION** 🚀

