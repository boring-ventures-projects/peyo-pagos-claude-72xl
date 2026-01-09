# Bridge.xyz API Documentation

This directory contains curated Bridge.xyz API documentation for the Peyo Pagos project. Documentation is organized by feature and periodically updated based on development needs.

## Quick Start

**For Developers** → Start with [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)
**For Documentation** → Start with [BRIDGE_API_CHECKLIST.md](./BRIDGE_API_CHECKLIST.md)
**For Planning** → Start with [EXTRACTION_SUMMARY.md](./EXTRACTION_SUMMARY.md)
**For Everything** → Start with [INDEX.md](./INDEX.md)

## Documentation Files

### Extraction & Reference Files (New)

1. **[INDEX.md](./INDEX.md)** (7.6KB)
   - Master guide and navigation hub
   - Documentation workflow instructions
   - Links to all resources
   - Maintenance procedures

2. **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** (12KB)
   - Quick lookup organized by priority (High/Medium/Low)
   - Perfect for finding which endpoint handles what
   - Links to official Bridge documentation
   - Based on Peyo mobile app usage patterns

3. **[BRIDGE_API_CHECKLIST.md](./BRIDGE_API_CHECKLIST.md)** (30KB)
   - Complete checklist of all 73 Bridge API endpoints
   - Markdown checkboxes to track documentation progress
   - Links to official Bridge docs
   - Documentation template included
   - File paths for custom documentation

4. **[EXTRACTION_SUMMARY.md](./EXTRACTION_SUMMARY.md)** (2.8KB)
   - Statistical analysis (endpoints by method, category, etc.)
   - Priority guide for implementation
   - Next steps and workflow
   - Generated from official Postman collection

5. **[DIRECTORY_STRUCTURE.md](./DIRECTORY_STRUCTURE.md)** (4.2KB)
   - Visual directory tree
   - File sizes and purposes
   - Quick navigation guide
   - Current status tracking

6. **[bridge-api-endpoints-extracted.json](./bridge-api-endpoints-extracted.json)** (26KB)
   - Machine-readable JSON export of all endpoints
   - Complete metadata: name, method, path, URLs
   - Ready for automation and code generation

### Statistics

- **Total Categories:** 17
- **Total Endpoints:** 73
- **High Priority:** 38 endpoints (52.1%) - actively used by mobile app
- **Medium Priority:** 14 endpoints (19.2%) - important for backend
- **Low Priority:** 21 endpoints (28.7%) - admin/configuration

## Documentation Structure

Bridge.xyz API Reference: https://apidocs.bridge.xyz/

### Sources

1. **bridge-postman-collection/** - Complete Bridge.xyz API endpoints from Postman collection
   - Comprehensive collection of ALL documented Bridge endpoints
   - Organized by individual folders matching Bridge API structure
   - Source: Official Bridge API Postman Collection

2. **Category folders** - Curated, Peyo-specific documentation (added as needed)
   - **wallets/** - Bridge wallet operations (create, list, transactions, balances)
   - **customers/** - Customer management (create, update, KYC, TOS acceptance)
   - **transfers/** - Transfer operations (create, list, status)
   - **external-accounts/** - External account linking
   - **cards/** - Card provisioning and management
   - **virtual-accounts/** - Virtual account operations
   - **liquidation-addresses/** - Liquidation address management
   - **webhooks/** - Webhook configuration and handling
   - **kyc/** - KYC and compliance operations

**Current Status**: 6 endpoints documented (8.2% complete). Additional categories will be added incrementally as features are developed.

## How to Use This Documentation

### For Mobile Analyzer Agent

When analyzing a mobile feature (e.g., wallets), the agent should:
1. **Check bridge-postman-collection/** for complete Bridge.xyz endpoint reference
2. **Check category folders** (wallets/, customers/, etc.) for Peyo-specific documentation
3. **Identify required endpoints** - What endpoints are needed for the feature
4. **Identify composite endpoints** - When multiple Bridge endpoints should be merged/unified
5. **Identify separation needs** - When endpoints should differ for mobile vs. dashboard
6. **Document data flow** - Bridge → Supabase → Mobile or direct Bridge → Mobile
7. **Save implementation plan** to `.agent/Tasks/{feature}-implementation-plan.md`

### For Backend API Creator Agent

When implementing backend endpoints, the agent should:
1. **Read the implementation plan** from `.agent/Tasks/{feature}-implementation-plan.md`
2. **Reference bridge-postman-collection/** for complete Bridge API details
3. **Reference category folders** for Peyo-specific endpoint documentation
4. **Use official API reference** for additional context: https://apidocs.bridge.xyz/
5. **Create unified endpoints** - Combine multiple Bridge calls when beneficial (e.g., wallet + balance in one call)
6. **Separate endpoints** - Create different endpoints for mobile vs. dashboard when data/permissions differ
7. **Document Bridge usage** - Note which Bridge endpoints are called in implementation docs

## Documentation Sources

### Primary Source: Postman Collection
The **bridge-postman-collection/** directory contains the complete Bridge.xyz API documentation copied from their official API reference. This serves as the authoritative source for all Bridge endpoints.

### Official Web Reference
Bridge.xyz documentation is also available online:
- **Official API Reference**: https://apidocs.bridge.xyz/
- **Authentication**: https://apidocs.bridge.xyz/reference/authentication
- **Specific endpoints**: https://apidocs.bridge.xyz/reference/{endpoint}

### Adding Documentation
Additional endpoint pages from https://apidocs.bridge.xyz/ can be copied into the **bridge-postman-collection/** as needed.

### Adding New Documentation

When adding new Bridge.xyz endpoint documentation:

1. **Create markdown file** in appropriate category directory
2. **Use naming convention**: `{action}-{resource}.md`
   - Examples: `create-wallet.md`, `list-transfers.md`, `get-customer.md`
3. **Include key sections**:
   - Endpoint path and method
   - Request parameters
   - Response schema
   - Example request/response
   - Error codes
   - Use cases in Peyo Pagos context

**Template**:
```markdown
# {Action} {Resource}

**Endpoint**: `{METHOD} /v0/{path}`
**Authentication**: API-Key

## Description
{What this endpoint does}

## Request

### Headers
- `Api-Key`: Your Bridge API key

### Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| param1 | string | Yes | ... |

### Example Request
\`\`\`bash
curl -X {METHOD} https://api.bridge.xyz/v0/{path} \\
  -H "Api-Key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{...}'
\`\`\`

## Response

### Success (200/201)
\`\`\`json
{
  "id": "...",
  "...": "..."
}
\`\`\`

### Error Responses
- **400** - Invalid request
- **401** - Unauthorized
- **404** - Not found
- **500** - Server error

## Use in Peyo Pagos

### Mobile App
{How mobile app currently uses this}

### Backend Implementation
{How this should be exposed via backend API}

### Considerations
- {Important notes}
- {Edge cases}
- {Rate limits}

## Related Endpoints
- [{Related endpoint}](./{file}.md)

## Official Reference
https://apidocs.bridge.xyz/reference/{endpoint}
```

## Current Documentation

### Wallets
- [x] `create-a-bridge-wallet.md` - Create new wallet
- [x] `get-a-bridge-wallet.md` - Get wallet details
- [x] `get-all-bridge-wallets.md` - List all wallets (global)
- [x] `get-all-bridge-wallets-for-a-customer.md` - List customer's wallets
- [x] `get-total-balances-of-all-bridge-wallets.md` - Aggregate balances
- [x] `get-transaction-history-for-a-bridge-wallet.md` - Wallet transactions

### Customers
- [x] `create-a-customer.md` - Create new customer
- [x] `update-a-single-customer.md` - Update customer info
- [x] `request-a-hosted-url-for-tos-acceptance-for-new-customer-creation.md` - TOS flow
- [x] `get-all-transfers-user.md` - Get user's transfer history

### Needed Documentation

Based on mobile app services to migrate, we need:

**High Priority:**
- [ ] Transfers (create, list, status, cancel)
- [ ] External Accounts (link, verify, list, remove)
- [ ] KYC (submit, status, documents upload)
- [ ] Virtual Accounts (create, list, deposit instructions)
- [ ] Liquidation Addresses (create, list)

**Medium Priority:**
- [ ] Cards (if Bridge.xyz provides card services)
- [ ] Webhooks (configuration and handling)
- [ ] Batch Settlements
- [ ] Static Memos

## Documentation Maintenance

**Update Frequency**: As needed during feature development

**Ownership**: Development team

**Last Updated**: 2025-10-09

**Process**:
1. Mobile analyzer identifies needed Bridge endpoints
2. Developer/agent fetches official documentation
3. Documentation saved here with Peyo-specific context
4. Implementation plan references these docs
5. Backend endpoints built using these as reference

## Related Documentation

- [Project Architecture](../project_architecture.md) - System overview
- [Database Schema](../database_schema.md) - Data models
- [Tasks Directory](../../Tasks/) - Implementation plans
- [SOP Directory](../../SOP/) - Development procedures

## Questions or Gaps?

If you need documentation for a Bridge.xyz endpoint not listed here:
1. Check official reference: https://apidocs.bridge.xyz/
2. Create documentation file using template above
3. Update this README with checkbox
4. Cross-reference in implementation plan
