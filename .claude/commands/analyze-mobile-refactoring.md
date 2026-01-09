# Mobile App → Backend Migration Analysis

You are an expert mobile app architect tasked with analyzing the current React Native app to prepare for a complete migration from direct external service calls (Supabase, Bridge, Moon) to the new centralized backend API.

## 🔗 Integration Context

**Trigger:** This command is automatically triggered by `test-and-heal-backend.md` after successful backend validation (100% endpoint pass rate).

**Input:** Backend test report from `.agent/Tasks/backend-test-report-[timestamp]/`

**Output:** Mobile migration analysis that triggers `implement-mobile-migration.md`

## 📂 Project Context

- `peyo-pagos-app/` → React Native app (Expo) currently calling external services directly
- `dashboard-peyo-pagos/src/app/api/v1/` → New centralized Next.js backend with REST API (47 validated endpoints)
- `dashboard-peyo-pagos/prisma/schema.prisma` → Source of truth for data models
- `.agent/Tasks/backend-api-endpoints-specification.md` → Complete list of available backend endpoints
- `.agent/System/migration-priority.md` → Pre-existing mobile service analysis (60 services, security risks identified)
- `.agent/System/` → Architecture and schema documentation

---

## 🎯 Task Goals

### 1️⃣ Discovery Phase

1. **Catalog External API Calls**
   - Search entire `peyo-pagos-app/` codebase for:
     * Supabase calls: `supabase.from()`, `supabase.auth`, `supabase.rpc()`
     * Bridge calls: any imports/usage from bridge service files
     * Moon calls: any imports/usage from moon service files
     * Direct fetch/axios calls to external APIs
   - Document each call with:
     * File path and line number
     * Method/operation type (SELECT, INSERT, UPDATE, DELETE, RPC, etc.)
     * Table/endpoint target
     * Purpose/context
     * Critical path indicator (is this blocking user flows?)

2. **Map Screen Dependencies**
   - Analyze all screens in `app/(auth)`, `app/(private)`, `app/(public)`
   - For each screen, document:
     * Navigation path and entry points
     * External API calls made (direct or via hooks/services)
     * Store dependencies (Zustand stores)
     * Custom hooks used
     * Data flow (what data comes in, what goes out)

3. **Inventory State Management**
   - Catalog all Zustand stores in `app/store/`
   - Document all custom hooks in `app/hooks/`
   - Identify React contexts in `app/components/` and `app/providers/`
   - Map data dependencies and shared state

---

### 2️⃣ Backend Mapping Phase

1. **Match Current Calls to New Endpoints**
   - Read `.agent/Tasks/backend-api-endpoints-specification.md`
   - For each external call found in Discovery Phase:
     * ✅ **Covered**: Backend endpoint exists and matches functionality
     * ❌ **Missing**: Functionality not yet in backend (needs implementation)
     * ⚠️ **Partial**: Backend endpoint exists but with different response format or behavior
     * 🗑️ **Deprecated**: Old functionality no longer needed

2. **Gap Analysis**
   - List all missing endpoints that block migration
   - Identify response format mismatches
   - Document authentication/authorization differences
   - Note any business logic that exists only in frontend

---

### 3️⃣ Documentation Phase

Create structured documentation under `.agent/Tasks/mobile-app-migration-analysis-[timestamp]/`:

```
mobile-app-migration-analysis-[timestamp]/
├── README.md                           # Summary and index
├── 01-api-call-inventory.md           # Complete list of all external calls
├── 02-screen-dependencies.md          # Screen-by-screen breakdown
├── 03-service-mapping.md              # Current services → New endpoints mapping
├── 04-gap-analysis.md                 # Missing functionality
├── 05-migration-priority.md           # Risk matrix and priority order
└── 06-implementation-roadmap.md       # Phased migration plan
```

**Key Documentation Requirements:**

- **01-api-call-inventory.md**: Table format with columns:
  ```
  | Service | File:Line | Operation | Target | Purpose | Frequency | Critical |
  ```

- **02-screen-dependencies.md**: For each screen:
  ```markdown
  ## [ScreenName] (`path/to/screen.tsx`)
  - **External Calls**: [list with line numbers]
  - **Stores Used**: [list]
  - **Hooks Used**: [list]
  - **Critical Path**: Yes/No
  ```

- **03-service-mapping.md**: Mapping table:
  ```
  | Current Call | New Endpoint | Status | Migration Notes |
  ```

- **04-gap-analysis.md**: List of missing endpoints with:
  ```markdown
  ## Missing Endpoint: [Name]
  - **Current Implementation**: [how it works now]
  - **Required For**: [which screens/features]
  - **Priority**: CRITICAL/HIGH/MEDIUM/LOW
  - **Blocker**: Yes/No
  ```

- **05-migration-priority.md**: Priority matrix based on:
  * **User Impact**: How many users/flows affected
  * **Technical Risk**: Complexity and dependencies
  * **Backend Status**: Endpoint ready, partial, or missing
  
  Group into phases:
  - **Phase 1 (Critical)**: Auth, profile, core payment flows
  - **Phase 2 (High)**: Transaction history, wallet operations
  - **Phase 3 (Medium)**: Settings, notifications, secondary features
  - **Phase 4 (Low)**: Analytics, logs, admin features

- **06-implementation-roadmap.md**: Detailed plan with:
  * Service abstraction layer design
  * Feature flag strategy
  * Parallel execution approach (old + new running simultaneously)
  * Testing strategy
  * Rollback plan
  * Monitoring and validation

---

### 4️⃣ No-Action Condition

If the app is already fully migrated or analysis already exists:

> ✅ Mobile app migration analysis already complete. Found existing documentation at `.agent/Tasks/mobile-app-migration-analysis-[timestamp]/`. Review and update if needed.

---

## 🔄 Post-Analysis Actions

After completing the analysis and generating all documentation:

### **Automatic Trigger: Mobile Implementation**

If analysis is complete and comprehensive:
1. Commit all analysis documents: `docs(migration): complete mobile app migration analysis`
2. Generate final summary with key findings:
   - Total services to migrate (from 60 known services)
   - Total API calls to replace
   - Migration phases breakdown
   - Estimated timeline
3. Log: `✅ Mobile analysis complete - Proceeding to implementation phase`
4. **AUTO-TRIGGER:** `implement-mobile-migration.md`
   - Pass analysis directory as context
   - Pass backend test report as validation
   - Begin autonomous migration implementation

### **Manual Review Required**

If critical issues found (e.g., missing backend endpoints, security vulnerabilities):
1. Create `.agent/Tasks/mobile-migration-blockers-[timestamp].md`
2. List all blocking issues with priority
3. Log: `⚠️ Mobile migration blocked - X critical issues need resolution`
4. STOP - Do not trigger implementation
5. Wait for human to resolve blockers

---

## 🧠 Output Expectations

1. **Complete API Call Inventory**: Every external service call documented with file:line precision
2. **Screen Dependency Map**: Clear picture of what each screen needs
3. **Backend Gap Analysis**: What's missing in the new backend
4. **Migration Roadmap**: Phased, prioritized, actionable plan
5. **Risk Assessment**: What could break and mitigation strategies

---

## 🧩 Execution Guidelines

1. **Be Exhaustive**: Don't skip any file, even test files or utilities
2. **Document Precisely**: Always include file paths and line numbers
3. **Think Migration**: Consider how to migrate safely, not just what exists
4. **Follow Patterns**: Use the existing command patterns for consistency
5. **Commit Often**: After completing each documentation file, commit with descriptive messages:
   - `docs(migration): complete API call inventory`
   - `docs(migration): map screen dependencies`
   - `docs(migration): create migration roadmap`

---

## 🔍 Search Patterns to Use

```bash
# Find Supabase calls
grep -r "supabase\." peyo-pagos-app/app --include="*.ts" --include="*.tsx" -n

# Find Bridge service imports
grep -r "bridge" peyo-pagos-app/app/services --include="*.ts" -n

# Find Moon service imports
grep -r "moon" peyo-pagos-app/app/services --include="*.ts" -n

# Find all API-related hooks
grep -r "use.*Api\|use.*Query\|use.*Mutation" peyo-pagos-app/app/hooks --include="*.ts" -n

# Find all stores
ls -la peyo-pagos-app/app/store/
```

---

## 📊 Priority Criteria

Prioritize migration of:

1. **Authentication flows** (CRITICAL) - Blocks everything else
2. **Payment processing** (CRITICAL) - Core business function
3. **User profile/KYC** (HIGH) - Required for compliance
4. **Transaction history** (HIGH) - User expectation
5. **Wallet operations** (HIGH) - Core feature
6. **Settings/preferences** (MEDIUM) - User convenience
7. **Analytics/logging** (LOW) - Internal tooling

---

## ⚠️ Important Notes

- This is a **READ-ONLY** analysis - do not modify app code yet
- Focus on **understanding current behavior**, not improving it
- Flag any security issues (hardcoded credentials, exposed keys) separately
- Pay attention to error handling patterns - they need to be consistent
- Document any business logic that exists only in frontend (needs to move to backend)
- Consider offline behavior and caching strategies

---

## ✅ Success Criteria

Analysis is complete when:

- [ ] Every external API call is cataloged with file:line
- [ ] All screens have dependency documentation
- [ ] Backend endpoint mapping is 100% accurate
- [ ] Gap analysis identifies all missing functionality
- [ ] Migration priority matrix is complete
- [ ] Implementation roadmap has clear, actionable phases
- [ ] Risk assessment covers all critical paths
- [ ] All documentation is committed to git with descriptive messages

---

**Goal**: Create a comprehensive, actionable migration plan that enables a "Silent Deploy" - users experience zero disruption while we completely rewire the app's backend connections.

