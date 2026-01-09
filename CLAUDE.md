# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## CRITICAL: Read This First

**BEFORE starting ANY task, you MUST:**
1. Read `.agent/README.md` - Complete documentation index
2. Read `.agent/System/project_architecture.md` - Comprehensive system architecture
3. Read relevant task documentation in `.agent/Tasks/` if implementing a feature
4. Consult `.agent/SOP/` for standard operating procedures

## Documentation Structure

All comprehensive documentation lives in the `.agent/` folder:

```
.agent/
├── README.md                          # Documentation index (START HERE)
├── System/                            # System architecture & design
│   ├── project_architecture.md        # Complete system architecture
│   ├── database_schema.md             # Database schema documentation
│   └── bridge.xyz-docs/               # Bridge.xyz API documentation
│       ├── bridge-postman-collection/ # Official Bridge API reference
│       └── [category]/[endpoint]/     # Peyo-specific Bridge docs
├── Tasks/                             # Feature PRDs & implementation plans
│   └── (populated during migration)   # Created by mobile-analyzer agent
└── SOP/                               # Standard Operating Procedures
    └── (to be populated)              # Common development tasks
```

**Key Documentation Files:**
- **`.agent/README.md`** - Your entry point. Read this to understand what documentation exists and where to find it
- **`.agent/System/project_architecture.md`** - Complete technical overview, tech stack, architecture patterns, integration points
- **`.agent/System/database_schema.md`** - All 36 database models, relationships, and migrations
- **`.agent/System/bridge.xyz-docs/`** - Bridge.xyz API endpoint documentation for implementation reference

**Documentation Workflow:**
1. **Before implementing features**: Check `.agent/Tasks/` for implementation plans
2. **After implementing features**: Update `.agent/Tasks/` and `.agent/System/` docs to reflect current state
3. **When analyzing mobile features**: Create implementation plan in `.agent/Tasks/`
4. **When building backend endpoints**: Reference implementation plans and Bridge docs

## CRITICAL: Database Schema Validation

**BEFORE writing ANY code that interacts with Prisma, you MUST:**

1. **Open** `dashboard-peyo-pagos/prisma/schema.prisma`
2. **Find the model** you'll be working with (use Ctrl+F)
3. **Identify ALL required fields** - fields WITHOUT `?` and WITHOUT `@default(...)`
4. **Check for `updatedAt`** - If the model has `updatedAt DateTime` without `@default`, you MUST include `updatedAt: new Date()`
5. **Verify enum values** - Ensure enum values match EXACTLY as defined in schema

### Common Required Fields by Model

**transactions** (Most Common):
```typescript
{
  id: crypto.randomUUID(),           // Required
  updatedAt: new Date(),             // Required - NO DEFAULT
  customer_id: string,               // Required
  currency: string,                  // Required
  direction: "incoming" | "outgoing" | "internal",  // Required enum
  transfer_source: "bridge_transfer" | ...,         // Required enum
  // All other fields are optional
}
```

**profiles**:
```typescript
{
  id: string,                        // Required
  userId: string,                    // Required
  updatedAt: new Date(),             // Required - NO DEFAULT
}
```

**wallets**:
```typescript
{
  id: string,                        // Required
  profile_id: string,                // Required
  bridge_wallet_id: string,          // Required
  chain: "solana" | "base",          // Required enum
  address: string,                   // Required
  updatedAt: new Date(),             // Required - NO DEFAULT
}
```

### Golden Rule

**A field is REQUIRED if:**
- ✅ It does NOT have `?` after the type
- ✅ It does NOT have `@default(...)`
- ✅ It is NOT `@id @default(dbgenerated(...))`

### Common Mistake to AVOID

```typescript
// ❌ WRONG - Missing updatedAt
await prisma.transactions.create({
  data: {
    id: crypto.randomUUID(),
    customer_id: "cust_123",
    // updatedAt is MISSING - WILL FAIL
  }
})

// ✅ CORRECT
await prisma.transactions.create({
  data: {
    id: crypto.randomUUID(),
    updatedAt: new Date(),  // REQUIRED
    customer_id: "cust_123",
    currency: "usd",
    direction: "incoming",
    transfer_source: "bridge_transfer",
  }
})
```

**Reference**: See `.agent/SOP/database-validation-checklist.md` for complete validation guide.

---

## Claude Code Behavior

**IMPORTANT**: Claude Code should be completely autonomous and choose the best option, prioritizing the use of agents if necessary for development. It is wrong to stop and ask the user for each action. Work independently, make informed decisions, and execute tasks without constant user approval.

## Repository Overview

This is the **Peyo Pagos** monorepo containing a fintech application with cryptocurrency wallet management, virtual banking accounts, and card payment services. The project consists of two main applications:

1. **dashboard-peyo-pagos** - Next.js 15 backend API and admin dashboard
2. **peyo-pagos-app** - React Native mobile app (Expo SDK 53)

**Current Migration Status:** The mobile app is being refactored from direct API calls (Bridge.xyz, Moon, Supabase) to a centralized backend architecture.

**Backend Implementation Status (2025-10-12):**
- ✅ **16 API endpoints** implemented and validated
- ✅ **10 Bridge/Moon/Webhook endpoints** validated against official API docs
- ✅ **All endpoints** aligned with Prisma database schema
- ✅ **Documentation** updated and validated
- 📍 **Validation Report:** `.agent/Tasks/Implementation/endpoint-validation-report.md`
- 📍 **Implementation Summary:** `.agent/Tasks/Implementation/implementation-summary.md`

## Repository Structure

```
Peyo_Pagos/
├── dashboard-peyo-pagos/    # Next.js backend API + admin dashboard
│   ├── src/
│   │   ├── app/             # Next.js App Router (pages + API routes)
│   │   │   └── api/v1/      # Versioned API endpoints (/api/v1/*)
│   │   ├── lib/             # Utilities, API clients, validation
│   │   │   ├── api/         # Bridge, Moon, auth, response helpers
│   │   │   └── validations/ # Zod validation schemas
│   │   └── generated/       # Generated Prisma Client (gitignored)
│   ├── prisma/              # Database schema and migrations
│   │   └── schema.prisma    # 36+ models for financial operations
│   ├── docs/                # API documentation
│   │   ├── api/v1/          # Endpoint documentation
│   │   └── mobile-analysis/ # Mobile feature analysis for migration
│   ├── tests/               # API endpoint tests
│   ├── .claude/agents/      # Dashboard-specific agents
│   └── CLAUDE.md            # Dashboard-specific guidance
│
├── peyo-pagos-app/          # React Native mobile app (Expo SDK 53)
│   ├── app/                 # Expo Router (screens + components)
│   │   ├── (auth)/          # KYC onboarding flow
│   │   ├── (private)/       # Authenticated screens
│   │   ├── (public)/        # Login/register screens
│   │   ├── components/      # UI components by domain
│   │   ├── services/        # 60+ service files with direct API calls
│   │   │   ├── bridge*.ts   # Bridge.xyz integrations (9 files)
│   │   │   ├── moon*.ts     # Moon API integrations (3 files)
│   │   │   ├── supabase*.ts # Direct Supabase operations
│   │   │   └── *.ts         # Other financial services
│   │   ├── store/           # Zustand state stores (19 stores)
│   │   ├── types/           # TypeScript definitions
│   │   └── generated/       # Generated Prisma types (for type safety)
│   ├── assets/              # Images, fonts, icons
│   ├── prisma/              # Prisma schema (for types only, no queries)
│   ├── .claude/agents/      # Mobile-specific agents
│   └── CLAUDE.md            # Mobile app-specific guidance
│
└── .claude/                 # Monorepo-level Claude configuration
    └── agents/              # Shared agents for monorepo workflows
        ├── backend-api-endpoint-creator.md
        └── mobile-analyzer.md
```

## Quick Start

### Dashboard (Backend + Admin)
```bash
cd dashboard-peyo-pagos
npm install
npm run dev          # Start Next.js with Turbopack on http://localhost:3000
npx prisma generate  # Generate Prisma Client after schema changes
```

### Mobile App
```bash
cd peyo-pagos-app
npm install
npx expo start --go  # Start Expo development server
npm run android      # Run on Android
npm run ios          # Run on iOS
```

## Tech Stack

### Shared Technologies
- **Language**: TypeScript (strict mode)
- **Database**: PostgreSQL via Supabase
- **ORM**: Prisma 6.x
- **Authentication**: Supabase Auth
- **External APIs**:
  - Bridge.xyz (virtual accounts, deposits/withdrawals)
  - Moon API (card issuing and management)

### Dashboard-Specific
- **Framework**: Next.js 15.5.4 with Turbopack
- **UI**: React 19.1.0 + Tailwind CSS 4.x
- **Validation**: Zod
- **API**: REST with versioned routes (/api/v1/)

### Mobile-Specific
- **Framework**: React Native + Expo SDK 54
- **Navigation**: Expo Router (file-based)
- **State**: Zustand stores
- **Data Fetching**: TanStack React Query
- **Forms**: Formik + Yup

## Architecture Overview

### Current Data Flow (In Migration)

```
Mobile App (peyo-pagos-app)
    ↓
    ├─→ [OLD] Direct calls to Bridge.xyz (9 services) ❌
    ├─→ [OLD] Direct calls to Moon API (3 services) ❌
    ├─→ [OLD] Direct calls to Supabase (multiple services) ⚠️
    │
    └─→ [NEW] Backend API (dashboard-peyo-pagos/src/app/api/v1/) ✅
            ↓
            ├──→ Supabase (Auth + PostgreSQL + Storage)
            ├──→ Bridge.xyz API (Financial operations)
            └──→ Moon API (Card management)
```

### Migration Strategy

The mobile app is being **actively refactored** from:

**BEFORE (Current State):**
- 60+ service files in peyo-pagos-app/app/services/
- Direct API calls to Bridge.xyz from 9 mobile services
- Direct API calls to Moon from 3 mobile services
- Direct Supabase queries from mobile app
- API keys exposed in mobile environment
- Business logic duplicated between mobile and future backend

**AFTER (Target State):**
- Centralized backend API with versioned endpoints (/api/v1/*)
- All API keys stored securely on backend
- Unified business logic and validation
- Standardized error handling and logging
- Consistent response format across all endpoints
- Mobile app only calls backend, not external APIs

**Benefits:**
- 🔒 **Security**: API keys never exposed to mobile app
- 🎯 **Consistency**: Single source of truth for business logic
- 🐛 **Debugging**: Centralized logging and error tracking
- ✅ **Validation**: Consistent Zod schemas across all operations
- 📊 **Analytics**: Track all API usage from one place
- 🔄 **Maintenance**: Update business logic without mobile app releases

**Migration Workflow:**
1. Use **mobile-analyzer** agent to document mobile feature
2. Use **backend-api-endpoint-creator** agent to build endpoint
3. Update mobile service to call new backend endpoint
4. Remove direct API calls from mobile
5. Test end-to-end flow
6. Deploy and monitor

## Development Workflow

### Working on Dashboard/Backend
```bash
cd dashboard-peyo-pagos
npm run dev                    # Start dev server
npm run lint                   # Run linting
npx prisma studio              # Open database GUI
npx prisma migrate dev         # Create migration
```

See `dashboard-peyo-pagos/CLAUDE.md` for detailed API development guidelines.

### Working on Mobile App
```bash
cd peyo-pagos-app
npx expo start --go            # Start with Expo Go
npm run android                # Android development
npm run ios                    # iOS development
npm run test                   # Run tests
```

See `peyo-pagos-app/CLAUDE.md` for detailed mobile development guidelines.

### Database Changes

The database schema is defined in `dashboard-peyo-pagos/prisma/schema.prisma`. After changes:

```bash
cd dashboard-peyo-pagos

# Development: Create and apply migration
npx prisma migrate dev --name description_of_change

# Regenerate Prisma Client (both projects)
npx prisma generate

# Optionally update mobile app types
cd ../peyo-pagos-app
npx prisma generate
```

**Important**: The mobile app uses Prisma for TypeScript types only (not for queries).

## Key Database Models

The Prisma schema includes 36+ models. Key tables:

- **profiles** - User profiles and metadata
- **kyc_profiles** - KYC verification data
- **addresses** - User address information
- **wallets** - Cryptocurrency wallets
- **cards** - Virtual/physical payment cards
- **transactions** - Transaction history
- **virtual_accounts** - Virtual banking accounts
- **address_book** - Saved crypto addresses
- **card_balance_additions** - Card top-up tracking
- **bridge_webhook_logs** - Bridge.xyz webhook events

## Environment Variables

Both projects require environment variables. See `.env.example` files:
- `dashboard-peyo-pagos/.env`
- `peyo-pagos-app/.env`

**Required variables:**
- `NEXT_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` / `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY` (backend only)
- `NEXT_PUBLIC_BRIDGE_API_URL` / `EXPO_PUBLIC_BRIDGE_API_URL`
- `NEXT_PUBLIC_BRIDGE_API_KEY` / `EXPO_PUBLIC_BRIDGE_API_KEY`
- `EXPO_PUBLIC_MOON_API_BASE_URL`
- `EXPO_PUBLIC_MOON_API_KEY`
- `DATABASE_URL` (backend only, pooled connection)
- `DIRECT_URL` (backend only, direct connection for migrations)

## Common Tasks

### Migrating a Mobile Feature to Backend

This is the primary workflow for refactoring the app. Follow these steps in order:

#### Phase 1: Analysis (Mobile Analyzer Agent)

```bash
cd dashboard-peyo-pagos

# Option A: Use the agent tool proactively
# The mobile-analyzer agent will:
# 1. Search peyo-pagos-app/ for the feature you specify
# 2. Trace complete data flow (UI → services → APIs)
# 3. Document validations, transformations, business logic
# 4. Identify all Bridge, Moon, and Supabase calls
# 5. Create comprehensive analysis in docs/mobile-analysis/{feature}.md
```

**Example prompt for Mobile Analyzer:**
> "Analyze the KYC verification feature from the mobile app. Focus on services in peyo-pagos-app/app/services/kycService.ts and related files."

**Agent Output:** `docs/mobile-analysis/kyc-verification.md`

#### Phase 2: Backend Implementation (Backend API Creator Agent)

```bash
# Still in dashboard-peyo-pagos/

# Option B: Use the backend-api-endpoint-creator agent
# The agent will:
# 1. Read the mobile analysis from Phase 1
# 2. Create production-ready API endpoint with auth & validation
# 3. Generate tests in tests/api/v1/{path}.test.ts
# 4. Create docs in docs/api/v1/{path}.md
# 5. Verify TypeScript compilation
```

**Example prompt for Backend Creator:**
> "Create POST /api/v1/users/kyc endpoint based on docs/mobile-analysis/kyc-verification.md"

**Agent Outputs:**
- `src/app/api/v1/users/kyc/route.ts` (endpoint)
- `src/lib/validations/kyc.ts` (Zod schemas)
- `docs/api/v1/users/kyc.md` (documentation)
- `tests/api/v1/users/kyc.test.ts` (test suite)

#### Phase 3: Mobile Refactoring

```bash
cd ../peyo-pagos-app

# Update the mobile service to call the new backend endpoint
# Example: app/services/kycService.ts

# OLD CODE (remove):
# const response = await bridgeClient.post('/v0/customers', data);
# await supabase.from('kyc_profiles').insert(...);

# NEW CODE (replace with):
# const response = await fetch(`${API_BASE_URL}/api/v1/users/kyc`, {
#   method: 'POST',
#   headers: {
#     'Authorization': `Bearer ${token}`,
#     'Content-Type': 'application/json'
#   },
#   body: JSON.stringify(data)
# });
```

#### Phase 4: Testing & Validation

```bash
# Test backend endpoint
cd dashboard-peyo-pagos
npm test tests/api/v1/users/kyc.test.ts

# Test mobile integration
cd ../peyo-pagos-app
npm run android  # or npm run ios

# Verify:
# ✅ Backend endpoint works with test data
# ✅ Mobile app successfully calls backend
# ✅ No direct Bridge/Moon/Supabase calls from mobile
# ✅ Error handling works correctly
# ✅ Response format matches mobile expectations
```

### Adding a New API Endpoint (From Scratch)

If you're NOT migrating from mobile, follow this simplified workflow:

```bash
cd dashboard-peyo-pagos

# 1. Create route handler
mkdir -p src/app/api/v1/{path}
# Create: src/app/api/v1/{path}/route.ts

# 2. Add validation schema
# Create: src/lib/validations/{name}.ts

# 3. Write tests
# Create: tests/api/v1/{path}.test.ts

# 4. Document endpoint
# Create: docs/api/v1/{path}.md

# 5. Verify
npx tsc --noEmit
npm run lint
npm test
```

### Testing Backend Endpoints

```bash
cd dashboard-peyo-pagos

# Run all tests
npm test

# Test specific endpoint
npm test tests/api/v1/users.test.ts

# With watch mode
npm test -- --watch
```

### Mobile Testing

```bash
cd peyo-pagos-app

# Run tests in watch mode
npm test

# Run on specific platform
npm run android
npm run ios
```

## API Versioning

All backend API endpoints are versioned:
- **Current**: `/api/v1/*`
- **Future**: `/api/v2/*`, etc.

Always version endpoints from the start. Example:
- `/api/v1/users/kyc`
- `/api/v1/cards/create`
- `/api/v1/transactions/history`

## Authentication

### Backend API
- Uses **Supabase JWT** authentication
- Protected routes validate JWT in request headers
- Admin operations use service role key (server-side only)

### Mobile App
- Authenticates via Supabase Auth
- Stores session in secure storage
- Sends JWT in Authorization header to backend

## Mobile Services to Migrate

The mobile app currently has **60+ service files** that need migration. They are organized by feature:

### Bridge.xyz Services (High Priority - 9 files)
- `bridgeService.ts` - Core Bridge API client
- `bridgeComplianceService.ts` - KYC/compliance operations
- `bridgeEndorsementService.ts` - Account endorsement
- `bridgeFeeService.ts` - Fee calculations
- `bridgeInternationalService.ts` - International payments
- `bridgeStatusService.ts` - Transaction status checks
- `bridgeTransferService.ts` - Money transfers
- `bridgeTransfersService.ts` - Transfer history
- `externalAccountService.ts` - Bank account linking

### Moon API Services (High Priority - 3 files)
- `moonService.ts` - Core Moon API client
- `moonInvoiceService.ts` - Card invoice management
- `moonRechargeTransactionService.ts` - Card recharge tracking

### Wallet & Crypto Services (Medium Priority - 8 files)
- `walletService.ts` - Wallet management
- `walletBalanceService.ts` - Balance tracking
- `walletHistoryService.ts` - Transaction history
- `walletTransactionsService.ts` - Transaction operations
- `cryptoTransferService.ts` - Crypto transfers
- `individualWalletService.ts` - Individual wallet ops
- `initialWalletService.ts` - Wallet initialization
- `liquidationAddressService.ts` - Liquidation addresses

### KYC & Profile Services (Medium Priority - 4 files)
- `kycService.ts` - KYC verification
- `profileService.ts` - User profiles
- `userDataService.ts` - User data management
- `addressBookService.ts` - Contact management

### Card Services (Medium Priority - 2 files)
- `cardSyncService.ts` - Card synchronization
- `automaticCardRechargeService.ts` - Auto-recharge logic

### Payment Services (Medium Priority - 7 files)
- `qrPaymentService.ts` - QR code payments
- `qrPaymentCompletionService.ts` - Payment completion
- `qrAutomaticTransferService.ts` - Auto transfers via QR
- `transferQrService.ts` - QR transfer generation
- `p2pService.ts` - P2P transfers
- `p2pWebSocketService.ts` - Real-time P2P
- `sipService.ts` - SIP payments

### Transaction & History Services (Medium Priority - 5 files)
- `transactionSyncService.ts` - Transaction sync
- `supabaseTransactionService.ts` - Transaction DB ops
- `transferHistoryStore.ts` - Transfer history
- `unifiedTransferHistoryService.ts` - Unified history
- `liquidationHistoryService.ts` - Liquidation history

### Virtual Account Services (Low Priority - 2 files)
- `virtualAccountService.ts` - Virtual account management
- `externalAccountPersistenceService.ts` - Account persistence

### Support Services (Low Priority - 13 files)
- `authService.ts` - Authentication helpers
- `biometricService.ts` - Biometric auth
- `sessionService.ts` - Session management
- `eventService.ts` - Event logging
- `eventQueueService.ts` - Event queue
- `analyticsService.ts` - Analytics tracking
- `geoService.ts` - Geolocation services
- `countryService.ts` - Country data
- `economicActivityService.ts` - Economic activity data
- `userTagService.ts` - User tags
- `backgroundSyncCoordinator.ts` - Background sync
- `incrementalSyncService.ts` - Incremental sync
- `webhookService.ts` - Webhook handling

### Supabase Direct Operations
Multiple services make direct Supabase calls that should go through the backend:
- Direct database queries (SELECT, INSERT, UPDATE, DELETE)
- Real-time subscriptions (should be replaced with polling or WebSocket from backend)
- Storage operations (file uploads for KYC documents)

## Backend Endpoint Validation

**CRITICAL**: All backend endpoints have been validated against official API documentation and database schema.

### Validation Requirements

Before implementing or modifying any endpoint that interacts with Bridge.xyz or Moon API:

1. **Check Official Documentation**
   - Bridge.xyz docs: `.agent/System/bridge.xyz-docs/`
   - Moon API docs: `.agent/System/docs.pay-with-moon/`

2. **Verify Database Schema Alignment**
   - Prisma schema: `dashboard-peyo-pagos/prisma/schema.prisma`
   - Ensure all fields from external APIs map to existing database columns
   - Store complete API responses in `*_raw_data` or `*_raw_response` JSON fields

3. **Update Documentation**
   - API docs: `dashboard-peyo-pagos/docs/api/v1/README.md`
   - Implementation docs: `.agent/Tasks/Implementation/`

4. **Common Bridge.xyz API Corrections**
   - ✅ TOS Link: Use `POST /v0/customers/tos_links` with `customer_id` in body
   - ✅ Transfer Creation: Use `POST /v0/transfers` with `customer_id` in body (NOT in URL path)
   - ✅ Transfer Cancellation: Use `DELETE /v0/transfers/{id}` (NOT POST with `/cancel`)
   - ✅ Customer Status: Bridge returns `status` field (map to `kyc_status` enum in DB)
   - ✅ Capabilities: Bridge returns `capabilities` object (store individual fields in DB)

### Last Validation

- **Date:** 2025-10-12
- **Endpoints Validated:** 16 total (10 Bridge/Moon/Webhook)
- **Issues Fixed:** 4 critical Bridge API mismatches
- **Status:** ✅ All endpoints validated and corrected
- **Reports:**
  - `.agent/Tasks/Implementation/endpoint-validation-report.md`
  - `.agent/Tasks/Implementation/endpoint-fixes-completed.md`

## Important Notes

- **Security**: Never expose service role keys or API keys to the mobile app
- **Bridge/Moon branding**: Don't mention Bridge or Moon in user-facing text (logs/warnings OK). Use "Peyo" or "blockchain processing times" instead
- **Path aliases**: Both projects use `@/*` for imports
  - Dashboard: `@/*` → `./src/*`
  - Mobile: `@/*` → `./*`
- **Turbopack**: Dashboard uses Turbopack for faster builds
- **Strict TypeScript**: Both projects use strict mode
- **CORS**: Backend middleware enables CORS for API routes
- **Migration Priority**: Start with Bridge and Moon services (highest security risk), then wallet/KYC features (most used)
- **API Validation**: Always validate Bridge/Moon endpoints against official docs before implementation
- **Development Mode - Disabling JWT Authentication**: When creating test scripts, disable JWT auth in endpoints:
  ```typescript
  // ⚠️ DEVELOPMENT MODE: Authentication temporarily disabled
  // TODO: Re-enable authentication for production
  // const auth = await verifyAuth(request);
  // if (!auth.success) return auth.response;
  ```
  - **ONLY comment out JWT verification** - nothing else
  - **DO NOT add hardcoded email lookups** - let the endpoint work with data from request
  - Update `@authentication` JSDoc to: "DISABLED for development (TODO: Re-enable JWT auth for production)"
  - See examples: `src/app/api/v1/transfers/route.ts` and `src/app/api/v1/transactions/route.ts`
  - Scripts should make normal HTTP requests with required data in body/query params

## Documentation

- **Dashboard API**: See `dashboard-peyo-pagos/CLAUDE.md` for detailed backend patterns
- **Mobile App**: See `peyo-pagos-app/CLAUDE.md` for detailed mobile patterns
- **API Endpoints**: See `dashboard-peyo-pagos/docs/api/v1/`
- **Mobile Analysis**: See `dashboard-peyo-pagos/docs/mobile-analysis/`

## External Resources

- **Next.js**: https://nextjs.org/docs
- **Expo**: https://docs.expo.dev
- **Prisma**: https://www.prisma.io/docs
- **Supabase**: https://supabase.com/docs
- **Bridge.xyz**: https://apidocs.bridge.xyz
- **Moon**: https://docs.paywithmoon.com
- **React Native**: https://reactnative.dev/docs
- **Expo Router**: https://docs.expo.dev/router/introduction/
- Claude Code should be completely autonomous and choose the best option, prioritizing the use of agents if necessary for development, but it is wrong to stop and ask the user for each action.
- Just go one by one, i dont have to review the fixes that u have made, just continue one after another. Just that, dont stop, dont ask questions like this anymore