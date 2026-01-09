# Bridge.xyz API Documentation Index

This directory contains comprehensive Bridge API documentation extracted from the official Bridge Postman Collection, organized for Peyo's backend implementation needs.

## Documentation Files

### 1. Quick Reference Guide
**File:** [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)

A condensed guide showing all Bridge API endpoints organized by priority (High/Medium/Low) based on Peyo mobile app usage. Perfect for quick lookups during development.

**Use this when:**
- You need to quickly find which endpoint handles a specific operation
- You're planning which endpoints to implement next
- You need the Bridge docs URL for a specific endpoint

### 2. Documentation Checklist
**File:** [BRIDGE_API_CHECKLIST.md](./BRIDGE_API_CHECKLIST.md)

A comprehensive checklist of all 73 Bridge API endpoints across 17 categories. Use this to track which endpoints have been documented with Peyo-specific implementation notes.

**Use this when:**
- Documenting a new Bridge endpoint
- Tracking documentation progress
- Planning documentation sprints
- Creating custom docs in `.agent/System/bridge.xyz-docs/[category]/[endpoint].md`

**Features:**
- Markdown checkboxes to track completion
- Links to official Bridge documentation
- File paths for custom documentation
- Documentation template included
- Summary table by category

### 3. Extraction Summary
**File:** [EXTRACTION_SUMMARY.md](./EXTRACTION_SUMMARY.md)

Statistical analysis and methodology for the Bridge API extraction process.

**Contents:**
- Total endpoint counts and statistics
- Breakdown by HTTP method (GET, POST, PUT, DELETE)
- Endpoints ranked by category size
- Priority guide for documentation
- Next steps and workflow guidance

### 4. Complete JSON Export
**File:** [bridge-api-endpoints-extracted.json](./bridge-api-endpoints-extracted.json)

Machine-readable JSON export of all Bridge API endpoints with complete metadata.

**Use this when:**
- Building scripts to auto-generate code
- Creating API client wrappers
- Generating TypeScript types
- Building documentation tools

**JSON Structure:**
```json
{
  "category_name": {
    "bridge_docs_category": "kebab-case-category",
    "endpoints": [
      {
        "name": "Human readable name",
        "method": "GET|POST|PUT|DELETE",
        "path": "/api/path",
        "bridge_docs_name": "kebab-case-name",
        "bridge_docs_url": "https://apidocs.bridge.xyz/..."
      }
    ]
  }
}
```

### 5. Official Postman Collection
**Directory:** [bridge-postman-collection/](./bridge-postman-collection/)

Contains the official Bridge API Postman collection used as the source for all extractions.

**File:** `Bridge API Collection.postman_collection.json`

## Statistics

- **Total Categories:** 17
- **Total Endpoints:** 73
- **Average Endpoints per Category:** 4.3

### Endpoints by Priority

| Priority | Categories | Endpoints | Percentage |
|----------|-----------|-----------|------------|
| High     | 6         | 38        | 52.1%      |
| Medium   | 3         | 14        | 19.2%      |
| Low      | 8         | 21        | 28.7%      |

### Endpoints by HTTP Method

| Method | Count | Percentage |
|--------|-------|------------|
| GET    | 41    | 56.2%      |
| POST   | 25    | 34.2%      |
| DELETE | 4     | 5.5%       |
| PUT    | 3     | 4.1%       |

## Priority Categories

### High Priority (38 endpoints)
These are actively used by the Peyo mobile app and should be documented first:

1. **Customers** (7 endpoints) - Customer creation and KYC verification
2. **External Accounts** (4 endpoints) - Bank account linking
3. **Transfers** (4 endpoints) - Money transfers and withdrawals
4. **Liquidation Addresses** (5 endpoints) - Crypto wallet address generation
5. **Virtual Accounts** (5 endpoints) - ACH deposits
6. **Cards** (13 endpoints) - Card management operations

### Medium Priority (14 endpoints)
Important for backend operations:

7. **Wallets** (6 endpoints) - Bridge wallet operations
8. **Webhooks** (7 endpoints) - Event notifications
9. **Exchange Rates** (1 endpoint) - Currency conversion rates

### Low Priority (21 endpoints)
Administrative and configuration endpoints:

10. **Developers** (4 endpoints) - Fee configuration
11. **Plaid Exchange Public Token** (2 endpoints) - Plaid integration
12. **Static Memos** (4 endpoints) - Static memo addresses
13. **Prefunded Accounts** (2 endpoints) - Prefunded account details
14. **Bounceback Refund Policies** (4 endpoints) - Return policies
15. **Batch Settlements** (1 endpoint) - Batch settlement schedules
16. **KYC Links** (2 endpoints) - Hosted KYC links
17. **Lists** (2 endpoints) - Reference data (countries, occupation codes)

## Custom Documentation Structure

When documenting Bridge endpoints, create files following this structure:

```
.agent/System/bridge.xyz-docs/
├── [category]/
│   └── [endpoint-name].md
```

**Example:**
```
.agent/System/bridge.xyz-docs/
├── customers/
│   ├── create-a-customer.md
│   ├── get-all-customers.md
│   └── get-a-single-customer-object.md
├── transfers/
│   ├── create-a-transfer.md
│   └── get-a-transfer.md
```

## Documentation Workflow

### Step 1: Choose an Endpoint
Start with high-priority endpoints from `QUICK_REFERENCE.md`

### Step 2: Create Custom Documentation
Use the template in `BRIDGE_API_CHECKLIST.md` to create:
```
.agent/System/bridge.xyz-docs/[category]/[endpoint-name].md
```

### Step 3: Add Peyo-Specific Details
Include:
- Database models used (from `prisma/schema.prisma`)
- Related mobile services (from `peyo-pagos-app/app/services/`)
- Backend API endpoints (from `dashboard-peyo-pagos/src/app/api/v1/`)
- Security considerations
- Rate limiting
- Known issues

### Step 4: Update Checklist
Mark the endpoint as complete in `BRIDGE_API_CHECKLIST.md`:
```markdown
- [x] **Create a customer**
```

### Step 5: Test Implementation
Verify the backend endpoint works correctly with the Bridge API.

## Related Resources

### Internal Documentation
- [Project Architecture](../project_architecture.md) - Complete system overview
- [Database Schema](../database_schema.md) - All 36+ database models
- [README](./README.md) - Original Bridge docs README

### External Resources
- [Bridge API Official Docs](https://apidocs.bridge.xyz/api-reference) - Official API reference
- [Bridge Dashboard](https://dashboard.bridge.xyz) - Bridge admin dashboard
- [Bridge Support](https://support.bridge.xyz) - Bridge support portal

## Maintenance

This documentation was extracted on **2025-10-11** from the official Bridge API Postman Collection.

### When to Update

Update these files when:
1. Bridge releases new API endpoints
2. Endpoint specifications change
3. New priorities emerge from mobile app development
4. Peyo-specific implementation notes need updating

### How to Update

1. Download latest Postman collection from Bridge
2. Replace `bridge-postman-collection/Bridge API Collection.postman_collection.json`
3. Re-run the extraction script (documented in this directory)
4. Review changes and update custom documentation files
5. Update the checklist to reflect new endpoints

## Questions?

For questions about:
- **Bridge API functionality** → Check [Bridge Official Docs](https://apidocs.bridge.xyz)
- **Peyo implementation** → Check custom docs in `[category]/[endpoint].md`
- **Documentation workflow** → See this INDEX.md

---

**Last Updated:** 2025-10-11
**Source:** Bridge API Collection.postman_collection.json (Official)
