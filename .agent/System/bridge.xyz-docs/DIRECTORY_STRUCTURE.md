# Bridge.xyz Documentation Directory Structure

```
.agent/System/bridge.xyz-docs/
│
├── INDEX.md                              # Master index and guide (YOU ARE HERE)
├── README.md                             # Original Bridge docs README
│
├── BRIDGE_API_CHECKLIST.md               # Complete checklist of all 73 endpoints
├── QUICK_REFERENCE.md                    # Quick lookup by priority
├── EXTRACTION_SUMMARY.md                 # Statistics and methodology
├── DIRECTORY_STRUCTURE.md                # This file - visual guide
│
├── bridge-api-endpoints-extracted.json   # Machine-readable JSON export
│
├── bridge-postman-collection/            # Official Bridge Postman collection
│   └── Bridge API Collection.postman_collection.json
│
└── [category]/                           # Custom docs organized by category
    ├── [endpoint-name].md                # Peyo-specific implementation notes
    └── ...

Categories (17 total):
├── customers/                            # HIGH PRIORITY (7 endpoints)
├── external-accounts/                    # HIGH PRIORITY (4 endpoints)
├── transfers/                            # HIGH PRIORITY (4 endpoints)
├── liquidation-addresses/                # HIGH PRIORITY (5 endpoints)
├── virtual-accounts/                     # HIGH PRIORITY (5 endpoints)
├── cards/                                # HIGH PRIORITY (13 endpoints)
├── wallets/                              # MEDIUM PRIORITY (6 endpoints)
├── webhooks/                             # MEDIUM PRIORITY (7 endpoints)
├── exchange-rates/                       # MEDIUM PRIORITY (1 endpoint)
├── developers/                           # LOW PRIORITY (4 endpoints)
├── plaid-exchange-public-token/          # LOW PRIORITY (2 endpoints)
├── static-memos/                         # LOW PRIORITY (4 endpoints)
├── prefunded-accounts/                   # LOW PRIORITY (2 endpoints)
├── bounceback-refund-policies/           # LOW PRIORITY (4 endpoints)
├── batch-settlements/                    # LOW PRIORITY (1 endpoint)
├── kyc-links/                            # LOW PRIORITY (2 endpoints)
└── lists/                                # LOW PRIORITY (2 endpoints)
```

## File Sizes

| File | Size | Purpose |
|------|------|---------|
| BRIDGE_API_CHECKLIST.md | 30KB | Complete checklist with all 73 endpoints |
| QUICK_REFERENCE.md | 12KB | Quick lookup organized by priority |
| bridge-api-endpoints-extracted.json | 26KB | Machine-readable JSON export |
| INDEX.md | 8KB | Master guide and navigation |
| EXTRACTION_SUMMARY.md | 3KB | Statistics and methodology |
| README.md | 7KB | Original Bridge docs README |
| DIRECTORY_STRUCTURE.md | 2KB | This visual guide |

## Quick Navigation

### For Developers
Start here → [QUICK_REFERENCE.md](./QUICK_REFERENCE.md)

### For Documentation
Start here → [BRIDGE_API_CHECKLIST.md](./BRIDGE_API_CHECKLIST.md)

### For Project Management
Start here → [EXTRACTION_SUMMARY.md](./EXTRACTION_SUMMARY.md)

### For Everything Else
Start here → [INDEX.md](./INDEX.md)

## Current Status

- **Extracted Endpoints:** 73
- **Documented Endpoints:** 6 (existing docs in customers/ and bridge_wallets/)
- **Remaining to Document:** 67
- **Priority High:** 38 endpoints (52.1% of total)
- **Priority Medium:** 14 endpoints (19.2% of total)
- **Priority Low:** 21 endpoints (28.7% of total)

## Next Steps

1. Review [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) for high-priority endpoints
2. Choose an endpoint from the high-priority list
3. Check if documentation already exists in `[category]/[endpoint-name].md`
4. If not, create documentation using template in [BRIDGE_API_CHECKLIST.md](./BRIDGE_API_CHECKLIST.md)
5. Mark endpoint as complete in checklist
6. Update this DIRECTORY_STRUCTURE.md with new count

## Related Documentation

- [Project Architecture](../project_architecture.md) - System overview
- [Database Schema](../database_schema.md) - All database models
- [Mobile Services](../../../peyo-pagos-app/app/services/) - Mobile app services
- [Backend API](../../../dashboard-peyo-pagos/src/app/api/v1/) - Backend endpoints

---

**Last Updated:** 2025-10-11
