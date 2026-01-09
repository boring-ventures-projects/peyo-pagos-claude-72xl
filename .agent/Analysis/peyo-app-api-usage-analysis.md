# Peyo Mobile App API Usage Analysis

**Generated:** 2025-10-12
**Analyst:** Claude Code
**Purpose:** Comprehensive analysis of mobile app services, API endpoints, and documentation coverage

---

## Executive Summary

### Statistics
- **Total Services Analyzed:** 60
- **Total Store Files Analyzed:** 19
- **Total Bridge.xyz Doc Files:** 88
- **Bridge.xyz Endpoints Used in App:** 24 unique endpoints
- **Moon API Endpoints Used:** 3+ endpoints
- **Supabase Tables Accessed:** 20+ tables
- **Unused Documentation Files:** 64 (73% of docs)

### Key Findings
1. **Heavy Bridge.xyz Integration:** 13 services directly call Bridge API
2. **Concentrated Usage:** Only 24 out of ~80 documented Bridge endpoints are actually used
3. **Core Features:** Customer management, transfers, wallets, liquidation addresses, virtual accounts, and external accounts
4. **Unused Categories:** Many advanced Bridge features like batch settlements, bounceback policies, cards, KYC links, Plaid integration, and webhooks are documented but unused

---

## Section 1: Mobile App API Usage Summary

### Bridge.xyz API Endpoints Used (24 Total)

#### **Customer Management (3 endpoints)**
1. `POST /v0/customers/tos_links` - Generate ToS acceptance link
2. `GET /v0/customers/{id}` - Get customer details
3. `POST /v0/customers` - Create customer

#### **Wallets (6 endpoints)**
4. `POST /v0/customers/{customerId}/wallets` - Create wallet
5. `GET /v0/customers/{customerId}/wallets` - Get customer wallets with balances
6. `GET /v0/customers/{customerId}/wallets/{walletId}` - Get specific wallet details
7. `GET /v0/wallets/{walletId}/history` - Get wallet transaction history

#### **Transfers (4 endpoints)**
8. `POST /v0/transfers` - Create transfer (withdrawals, crypto-to-crypto, international)
9. `GET /v0/transfers/{transferId}` - Get transfer details
10. `GET /v0/transfers` - List transfers with filters
11. `DELETE /v0/transfers/{transferId}` - Cancel transfer
12. `GET /v0/customers/{customerId}/transfers` - Get customer transfers

#### **Liquidation Addresses (4 endpoints)**
13. `POST /v0/customers/{customerId}/liquidation_addresses` - Create liquidation address
14. `GET /v0/customers/{customerId}/liquidation_addresses` - List liquidation addresses
15. `GET /v0/customers/{customerId}/liquidation_addresses/{id}` - Get specific liquidation address
16. `GET /v0/customers/{customerId}/liquidation_addresses/{id}/drains` - Get drain history

#### **External Accounts (2 endpoints)**
17. `GET /v0/customers/{customerId}/external_accounts` - List external accounts
18. `POST /v0/customers/{customerId}/external_accounts` - Create external account (US/IBAN/CLABE)

#### **Virtual Accounts (5 endpoints)**
19. `POST /v0/customers/{customerId}/virtual_accounts` - Create virtual account
20. `GET /v0/customers/{customerId}/virtual_accounts` - List virtual accounts
21. `GET /v0/customers/{customerId}/virtual_accounts/{id}` - Get virtual account details
22. `PUT /v0/customers/{customerId}/virtual_accounts/{id}` - Update virtual account
23. `POST /v0/customers/{customerId}/virtual_accounts/{id}/deactivate` - Deactivate account
24. `POST /v0/customers/{customerId}/virtual_accounts/{id}/reactivate` - Reactivate account
25. `GET /v0/customers/{customerId}/virtual_accounts/{id}/history` - Get account activity

### Moon API Endpoints Used
1. Card creation
2. Card management
3. Card invoice/recharge tracking

### Supabase Operations Summary
- **Tables:** profiles, kyc_profiles, addresses, identifying_information, wallets, wallet_balances, cards, transactions, virtual_accounts, external_accounts, liquidation_addresses, liquidation_history, address_book, card_balance_additions, transfer_history, events, user_tags, and more
- **Operations:** SELECT, INSERT, UPDATE, DELETE, Real-time subscriptions
- **Storage:** Document uploads for KYC

---

## Section 2: Service-by-Service Breakdown

### Bridge.xyz Services (13 files)

#### 1. **bridgeService.ts** (Core Bridge Integration)
**Purpose:** Primary Bridge API client and customer/wallet management
**Bridge Endpoints:**
- `POST /v0/customers/tos_links`
- `GET /v0/customers/{id}`
- `POST /v0/customers`
- `POST /v0/customers/{customerId}/wallets`
- `GET /v0/customers/{customerId}/wallets`
- `GET /v0/customers/{customerId}/wallets/{walletId}`
- `GET /v0/wallets/{walletId}/history`
- `POST /v0/customers/{customerId}/liquidation_addresses`
- `GET /v0/customers/{customerId}/liquidation_addresses`
- `GET /v0/customers/{customerId}/liquidation_addresses/{id}`

**Key Functions:**
- ToS generation (sandbox mode aware)
- Customer creation with KYC data
- Wallet creation and management
- Wallet balance retrieval
- Transaction history fetching
- Liquidation address management

---

#### 2. **bridgeComplianceService.ts** (KYC/AML Compliance)
**Purpose:** Compliance checks for international transfers
**Bridge Endpoints:** None (uses bridgeService for customer data)
**Key Functions:**
- KYC verification checks
- Sanctions screening (OFAC, EU, FATF)
- AML monitoring
- Regional compliance (US, EU, MX, CA, UK, BR, IN, global)
- High-risk country detection

---

#### 3. **bridgeTransferService.ts** (Bank Withdrawals)
**Purpose:** ACH/IBAN/CLABE bank withdrawals
**Bridge Endpoints:**
- `POST /v0/transfers`
- `GET /v0/transfers/{transferId}`
- `GET /v0/transfers?on_behalf_of={customerId}`

**Key Functions:**
- Create bank withdrawal transfers
- Get transfer status
- List customer transfers

---

#### 4. **bridgeTransfersService.ts** (Transfer History)
**Purpose:** Fetch transfer history for customers
**Bridge Endpoints:**
- `GET /v0/customers/{customerId}/transfers` (with pagination)

**Key Functions:**
- Get paginated transfer history
- Automatic pagination for bulk fetching
- Recent transfers filtering

---

#### 5. **bridgeEndorsementService.ts** (Customer Endorsements)
**Purpose:** Check customer capabilities and endorsements
**Bridge Endpoints:**
- `GET /v0/customers/{id}` (checks endorsements field)

**Key Functions:**
- Check crypto payout/payin capabilities
- Verify customer endorsements

---

#### 6. **bridgeFeeService.ts** (Fee Calculations)
**Purpose:** Calculate Bridge transfer fees
**Bridge Endpoints:** None (local calculations)
**Key Functions:**
- Fee estimation for transfers
- Network fee calculations

---

#### 7. **bridgeInternationalService.ts** (International Transfers)
**Purpose:** Cross-border fiat transfers
**Bridge Endpoints:**
- `POST /v0/transfers`
- `GET /v0/transfers/{id}`
- `GET /v0/transfers` (list with filters)

**Key Functions:**
- Create international transfers (SWIFT, SEPA, SPEI, PIX)
- Track transfer status
- Compliance integration

---

#### 8. **bridgeStatusService.ts** (Status Tracking)
**Purpose:** Monitor customer and transfer statuses
**Bridge Endpoints:** Uses other services
**Key Functions:**
- Customer verification status checks
- Transfer state monitoring

---

#### 9. **cryptoTransferService.ts** (Crypto-to-Crypto Transfers)
**Purpose:** Wallet-to-wallet crypto transfers
**Bridge Endpoints:**
- `POST /v0/transfers`
- `GET /v0/transfers`
- `GET /v0/transfers/{id}`
- `PUT /v0/transfers/{id}`
- `DELETE /v0/transfers/{id}`

**Key Functions:**
- Crypto-to-crypto transfers
- Transfer cancellation
- Transfer updates

---

#### 10. **externalAccountService.ts** (Bank Account Linking)
**Purpose:** Link external bank accounts for withdrawals
**Bridge Endpoints:**
- `GET /v0/customers/{customerId}/external_accounts`
- `POST /v0/customers/{customerId}/external_accounts` (US/IBAN/CLABE)

**Key Functions:**
- Create US ACH accounts
- Create EU IBAN accounts
- Create MX CLABE accounts
- List external accounts
- Sync with Supabase

---

#### 11. **liquidationAddressService.ts** (Crypto Deposit Addresses)
**Purpose:** Manage crypto deposit addresses with auto-liquidation
**Bridge Endpoints:**
- `POST /v0/customers/{customerId}/liquidation_addresses`
- `GET /v0/customers/{customerId}/liquidation_addresses`
- `GET /v0/customers/{customerId}/liquidation_addresses/{id}`

**Key Functions:**
- Create deposit addresses for multiple chains
- Get or create addresses (cached)
- Supported networks: Solana, Ethereum, Polygon, Stellar, Arbitrum, Avalanche, Base, Optimism

---

#### 12. **liquidationHistoryService.ts** (Liquidation Tracking)
**Purpose:** Track liquidation/drain history
**Bridge Endpoints:**
- `GET /v0/customers/{customerId}/liquidation_addresses/{id}/drains`

**Key Functions:**
- Get drain history with pagination
- Track liquidation status
- Sync with Supabase

---

#### 13. **virtualAccountService.ts** (Virtual Banking Accounts)
**Purpose:** Fiat-to-crypto conversion accounts
**Bridge Endpoints:**
- `POST /v0/customers/{customerId}/virtual_accounts`
- `GET /v0/customers/{customerId}/virtual_accounts`
- `GET /v0/customers/{customerId}/virtual_accounts/{id}`
- `PUT /v0/customers/{customerId}/virtual_accounts/{id}`
- `POST /v0/customers/{customerId}/virtual_accounts/{id}/deactivate`
- `POST /v0/customers/{customerId}/virtual_accounts/{id}/reactivate`
- `GET /v0/customers/{customerId}/virtual_accounts/{id}/history`

**Key Functions:**
- Create USD/EUR/MXN virtual accounts
- Deactivate/reactivate accounts
- Get activity history
- Circuit breaker for API reliability
- Bidirectional sync with Supabase
- Payment rail validation

---

#### 14. **withdrawalService.ts** (Unified Withdrawals)
**Purpose:** Unified interface for bank and crypto withdrawals
**Bridge Endpoints:**
- `POST /v0/transfers` (bank and crypto)
- `GET /v0/transfers/{id}`
- `GET /v0/transfers` (history)

**Key Functions:**
- Bank withdrawals (ACH/IBAN/CLABE)
- Crypto withdrawals
- Withdrawal history
- Status tracking

---

### Moon API Services (3 files)

#### 15. **moonService.ts**
**Purpose:** Moon card API integration
**Endpoints:** Card CRUD operations
**Key Functions:**
- Card creation
- Card management
- Balance queries

---

#### 16. **moonInvoiceService.ts**
**Purpose:** Card invoice management
**Key Functions:**
- Invoice tracking
- Payment status

---

#### 17. **moonRechargeTransactionService.ts**
**Purpose:** Card recharge tracking
**Key Functions:**
- Track recharge transactions
- Sync with Supabase

---

### Wallet Services (8 files)

#### 18-25. **Wallet Services**
- `walletService.ts` - Wallet CRUD
- `walletBalanceService.ts` - Balance tracking
- `walletHistoryService.ts` - Transaction history
- `walletTransactionsService.ts` - Transaction operations
- `initialWalletService.ts` - Wallet initialization
- `individualWalletService.ts` - Individual wallet operations
- `walletBalanceStore.ts` - Balance state management
- Uses Bridge wallets endpoints

---

### KYC & Profile Services (4 files)

#### 26-29. **KYC/Profile Services**
- `kycService.ts` - KYC verification flow
- `profileService.ts` - User profile management
- `userDataService.ts` - User data operations
- `addressBookService.ts` - Contact management
- Supabase operations: profiles, kyc_profiles, addresses, identifying_information

---

### Payment Services (7 files)

#### 30-36. **Payment Services**
- `qrPaymentService.ts` - QR code payments
- `qrPaymentCompletionService.ts` - Payment completion
- `qrAutomaticTransferService.ts` - Auto transfers via QR
- `transferQrService.ts` - QR generation
- `p2pService.ts` - P2P transfers
- `p2pWebSocketService.ts` - Real-time P2P
- `sipService.ts` - SIP payments

---

### Transaction & History Services (5 files)

#### 37-41. **Transaction Services**
- `transactionSyncService.ts` - Transaction sync
- `supabaseTransactionService.ts` - Transaction DB operations
- `transferHistoryStore.ts` - Transfer history
- `unifiedTransferHistoryService.ts` - Unified history from multiple sources
- `liquidationHistoryService.ts` - Liquidation history

---

### Support Services (13 files)

#### 42-54. **Support Services**
- `authService.ts` - Authentication
- `biometricService.ts` - Biometric auth
- `sessionService.ts` - Session management
- `eventService.ts` - Event logging
- `analyticsService.ts` - Analytics
- `geoService.ts` - Geolocation
- `countryService.ts` - Country data
- `economicActivityService.ts` - Economic activities
- `userTagService.ts` - User tags
- `backgroundSyncCoordinator.ts` - Background sync
- `incrementalSyncService.ts` - Incremental sync
- `webhookService.ts` - Webhook handling
- `navigationHelper.ts` - Navigation utilities

---

### Other Services (6 files)

#### 55-60. **Miscellaneous**
- `cardSyncService.ts` - Card synchronization
- `automaticCardRechargeService.ts` - Auto-recharge
- `externalAccountPersistenceService.ts` - Account persistence
- `liquidationAddressPersistenceService.ts` - Liquidation persistence
- `appAuthenticationService.ts` - App-level auth
- `binanceP2PService.ts` - Binance P2P integration

---

## Section 3: Bridge.xyz Documentation Coverage

### Total Documentation Files: 88

### Documentation for USED Endpoints: 24 files

| Category | Doc File | Endpoint | Status |
|----------|----------|----------|--------|
| Customers | create-a-customer.md | `POST /v0/customers` | ✅ USED |
| Customers | get-a-single-customer-object.md | `GET /v0/customers/{id}` | ✅ USED |
| Customers | request-a-hosted-url-for-tos-acceptance-for-new-customer-creation.md | `POST /v0/customers/tos_links` | ✅ USED |
| Wallets | create-a-bridge-wallet.md | `POST /v0/customers/{customerId}/wallets` | ✅ USED |
| Wallets | get-all-bridge-wallets-for-a-customer.md | `GET /v0/customers/{customerId}/wallets` | ✅ USED |
| Wallets | get-a-bridge-wallet.md | `GET /v0/customers/{customerId}/wallets/{walletId}` | ✅ USED |
| Wallets | get-transaction-history-for-a-bridge-wallet.md | `GET /v0/wallets/{walletId}/history` | ✅ USED |
| Transfers | create-a-transfer.md | `POST /v0/transfers` | ✅ USED |
| Transfers | get-a-transfer.md | `GET /v0/transfers/{id}` | ✅ USED |
| Transfers | get-all-transfers.md | `GET /v0/transfers` | ✅ USED |
| Transfers | delete-a-transfer.md | `DELETE /v0/transfers/{id}` | ✅ USED |
| Customers | get-all-transfers.md | `GET /v0/customers/{customerId}/transfers` | ✅ USED |
| Liquidation Addresses | create-a-liquidation-address.md | `POST /v0/customers/{customerId}/liquidation_addresses` | ✅ USED |
| Liquidation Addresses | get-all-liquidation-addresses-for-a-customer.md | `GET /v0/customers/{customerId}/liquidation_addresses` | ✅ USED |
| Liquidation Addresses | get-a-liquidation-address.md | `GET /v0/customers/{customerId}/liquidation_addresses/{id}` | ✅ USED |
| Liquidation Addresses | get-drain-history-of-a-liquidation-address.md | `GET /v0/customers/{customerId}/liquidation_addresses/{id}/drains` | ✅ USED |
| External Accounts | get-all-external-accounts.md | `GET /v0/customers/{customerId}/external_accounts` | ✅ USED |
| External Accounts | create-a-new-external-account.md | `POST /v0/customers/{customerId}/external_accounts` | ✅ USED |
| Virtual Accounts | create-a-virtual-account.md | `POST /v0/customers/{customerId}/virtual_accounts` | ✅ USED |
| Virtual Accounts | list-virtual-accounts.md | `GET /v0/customers/{customerId}/virtual_accounts` | ✅ USED |
| Virtual Accounts | virtual-account-activity.md | `GET /v0/customers/{customerId}/virtual_accounts/{id}/history` | ✅ USED |

---

## Section 4: UNUSED DOCUMENTATION FILES (64 files - 73%)

### **Batch Settlements (1 file) - UNUSED**
1. `.agent/System/bridge.xyz-docs/batch-settlements/create-a-batch-settlement-schedule.md`
   - Endpoint: `POST /v0/batch-settlements`
   - Reason: Batch settlement feature not implemented

### **Bounceback/Refund Policies (4 files) - UNUSED**
2. `.agent/System/bridge.xyz-docs/bounceback-refund-policies/create-a-new-crypto-return-policy.md`
   - Endpoint: `POST /v0/bounceback-policies`
3. `.agent/System/bridge.xyz-docs/bounceback-refund-policies/delete-a-single-crypto-return-policy-object.md`
   - Endpoint: `DELETE /v0/bounceback-policies/{id}`
4. `.agent/System/bridge.xyz-docs/bounceback-refund-policies/get-all-crypto-return-policies.md`
   - Endpoint: `GET /v0/bounceback-policies`
5. `.agent/System/bridge.xyz-docs/bounceback-refund-policies/update-an-existing-crypto-return-policy.md`
   - Endpoint: `PUT /v0/bounceback-policies/{id}`
   - Reason: Crypto return/bounceback policies not used

### **Bridge Wallets (Duplicate - already in wallets/) (6 files) - UNUSED**
6-11. All files in `bridge_wallets/` folder - duplicates of `wallets/` folder
   - Reason: Duplicate documentation, using `wallets/` versions instead

### **Cards (13 files) - UNUSED**
12. `.agent/System/bridge.xyz-docs/cards/create-a-funds-withdrawal-request.md`
   - Endpoint: `POST /v0/card-accounts/{id}/withdrawals`
13. `.agent/System/bridge.xyz-docs/cards/create-a-mobile-wallet-push-provisioning-request.md`
   - Endpoint: `POST /v0/card-accounts/{id}/mobile-wallet-push`
14. `.agent/System/bridge.xyz-docs/cards/create-card-pin-update-url.md`
   - Endpoint: `POST /v0/card-accounts/{id}/pin-update-url`
15. `.agent/System/bridge.xyz-docs/cards/generate-a-card-account-statement.md`
   - Endpoint: `POST /v0/card-accounts/{id}/statements`
16. `.agent/System/bridge.xyz-docs/cards/get-all-card-account.md`
   - Endpoint: `GET /v0/card-accounts`
17. `.agent/System/bridge.xyz-docs/cards/place-a-freeze-on-the-card-account.md`
   - Endpoint: `POST /v0/card-accounts/{id}/freeze`
18. `.agent/System/bridge.xyz-docs/cards/provision-a-card-account.md`
   - Endpoint: `POST /v0/card-accounts`
19. `.agent/System/bridge.xyz-docs/cards/retrieve-a-card-withdrawal.md`
   - Endpoint: `GET /v0/card-accounts/{id}/withdrawals/{withdrawalId}`
20. `.agent/System/bridge.xyz-docs/cards/retrieve-card-transactions.md`
   - Endpoint: `GET /v0/card-accounts/{id}/transactions`
21. `.agent/System/bridge.xyz-docs/cards/retrieve-pending-card-authorizations.md`
   - Endpoint: `GET /v0/card-accounts/{id}/authorizations`
22. `.agent/System/bridge.xyz-docs/cards/retrieve-the-withdrawal-history-of-funds.md`
   - Endpoint: `GET /v0/card-accounts/{id}/withdrawals`
23. `.agent/System/bridge.xyz-docs/cards/retrive-a-card-account.md`
   - Endpoint: `GET /v0/card-accounts/{id}`
24. `.agent/System/bridge.xyz-docs/cards/unfreeze-the-card-account.md`
   - Endpoint: `POST /v0/card-accounts/{id}/unfreeze`
   - Reason: Using Moon API for cards instead of Bridge cards

### **Customers (4 files) - PARTIALLY UNUSED**
25. `.agent/System/bridge.xyz-docs/customers/delete-a-single-customer-object.md`
   - Endpoint: `DELETE /v0/customers/{id}`
   - Reason: Customer deletion not implemented
26. `.agent/System/bridge.xyz-docs/customers/get-all-customers.md`
   - Endpoint: `GET /v0/customers`
   - Reason: Admin endpoint not used in mobile app
27. `.agent/System/bridge.xyz-docs/customers/request-a-hosted-url-for-customer-id-verification.md`
   - Endpoint: `POST /v0/customers/kyc_links`
   - Reason: Using different KYC flow
28. `.agent/System/bridge.xyz-docs/customers/update-a-single-customer-object.md`
   - Endpoint: `PUT /v0/customers/{id}`
   - Reason: Customer updates not implemented

### **Developers (Fee Configuration) (4 files) - UNUSED**
29. `.agent/System/bridge.xyz-docs/developers/configure-a-fee-external-account.md`
   - Endpoint: `POST /v0/developers/fee-external-account`
30. `.agent/System/bridge.xyz-docs/developers/get-the-configured-fee-external-account.md`
   - Endpoint: `GET /v0/developers/fee-external-account`
31. `.agent/System/bridge.xyz-docs/developers/get-the-configured-fees.md`
   - Endpoint: `GET /v0/developers/fees`
32. `.agent/System/bridge.xyz-docs/developers/update-the-configured-fees.md`
   - Endpoint: `PUT /v0/developers/fees`
   - Reason: Admin/developer endpoints not used in mobile app

### **Exchange Rates (1 file) - UNUSED**
33. `.agent/System/bridge.xyz-docs/exchange-rates/get-current-exchange-rate-between-two-currencies.md`
   - Endpoint: `GET /v0/exchange-rates`
   - Reason: Using local rate calculations

### **External Accounts (2 files) - PARTIALLY UNUSED**
34. `.agent/System/bridge.xyz-docs/external-accounts/add-a-beneficiary-address-to-an-account-if-it-is-missing.md`
   - Endpoint: `PUT /v0/customers/{customerId}/external_accounts/{id}/beneficiary`
   - Reason: Beneficiary address handling not implemented
35. `.agent/System/bridge.xyz-docs/external-accounts/retrieve-an-external-account-object.md`
   - Endpoint: `GET /v0/customers/{customerId}/external_accounts/{id}`
   - Reason: Getting individual external account not implemented

### **KYC Links (2 files) - UNUSED**
36. `.agent/System/bridge.xyz-docs/kyc-links/check-the-status-of-a-kyc-link.md`
   - Endpoint: `GET /v0/kyc-links/{id}`
37. `.agent/System/bridge.xyz-docs/kyc-links/generate-the-links-needs-to-complete-kyc-for-an-individual-or-business.md`
   - Endpoint: `POST /v0/kyc-links`
   - Reason: Using different KYC flow (direct customer creation)

### **Liquidation Addresses (2 files) - PARTIALLY UNUSED**
38. `.agent/System/bridge.xyz-docs/liquidation-addresses/get-the-balance-of-a-liquidation-address.md`
   - Endpoint: `GET /v0/customers/{customerId}/liquidation_addresses/{id}/balance`
   - Reason: Balance checking not implemented

### **Lists (Country/Occupation Data) (2 files) - UNUSED**
39. `.agent/System/bridge.xyz-docs/lists/get-countries.md`
   - Endpoint: `GET /v0/lists/countries`
40. `.agent/System/bridge.xyz-docs/lists/get-occupation-codes.md`
   - Endpoint: `GET /v0/lists/occupation-codes`
   - Reason: Using local country/occupation data

### **Plaid Integration (2 files) - UNUSED**
41. `.agent/System/bridge.xyz-docs/plaid-exchange-public-token/exchange-plaid-public-token-for-an-access-token.md`
   - Endpoint: `POST /v0/plaid/token-exchange`
42. `.agent/System/bridge.xyz-docs/plaid-exchange-public-token/generate-a-plaid-link-token-for-a-customer.md`
   - Endpoint: `POST /v0/plaid/link-token`
   - Reason: Plaid integration not implemented

### **Prefunded Accounts (2 files) - UNUSED**
43. `.agent/System/bridge.xyz-docs/prefunded-accounts/get-a-list-of-all-prefunded-account.md`
   - Endpoint: `GET /v0/prefunded-accounts`
44. `.agent/System/bridge.xyz-docs/prefunded-accounts/get-details-for-a-specific-prefunded-account.md`
   - Endpoint: `GET /v0/prefunded-accounts/{id}`
   - Reason: Prefunded accounts not used

### **Static Memos (4 files) - UNUSED**
45. `.agent/System/bridge.xyz-docs/static-memos/create-a-static-memo.md`
   - Endpoint: `POST /v0/static-memos`
46. `.agent/System/bridge.xyz-docs/static-memos/list-static-memos.md`
   - Endpoint: `GET /v0/static-memos`
47. `.agent/System/bridge.xyz-docs/static-memos/static-memo-activity-across-all-customers.md`
   - Endpoint: `GET /v0/static-memos/activity`
48. `.agent/System/bridge.xyz-docs/static-memos/static-memo-activity.md`
   - Endpoint: `GET /v0/static-memos/{id}/activity`
   - Reason: Static memo feature not implemented

### **Virtual Accounts (2 files) - PARTIALLY UNUSED**
49. `.agent/System/bridge.xyz-docs/virtual-accounts/simulate-ach.md`
   - Endpoint: `POST /v0/virtual-accounts/simulate-ach` (sandbox only)
   - Reason: Sandbox testing endpoint not used
50. `.agent/System/bridge.xyz-docs/virtual-accounts/virtual-account-activity-across-all-customers.md`
   - Endpoint: `GET /v0/virtual-accounts/activity`
   - Reason: Admin endpoint not used

### **Webhooks (6 files) - UNUSED**
51. `.agent/System/bridge.xyz-docs/webhooks/create-a-webhook-endpoint.md`
   - Endpoint: `POST /v0/webhooks`
52. `.agent/System/bridge.xyz-docs/webhooks/delete-a-webhook.md`
   - Endpoint: `DELETE /v0/webhooks/{id}`
53. `.agent/System/bridge.xyz-docs/webhooks/get-all-webhook-endpoints.md`
   - Endpoint: `GET /v0/webhooks`
54. `.agent/System/bridge.xyz-docs/webhooks/list-upcoming-events.md`
   - Endpoint: `GET /v0/webhooks/events`
55. `.agent/System/bridge.xyz-docs/webhooks/send-event.md`
   - Endpoint: `POST /v0/webhooks/events`
56. `.agent/System/bridge.xyz-docs/webhooks/update-a-webhook.md`
   - Endpoint: `PUT /v0/webhooks/{id}`
57. `.agent/System/bridge.xyz-docs/webhooks/view-logs.md`
   - Endpoint: `GET /v0/webhooks/{id}/logs`
   - Reason: Webhooks configured via dashboard, not mobile app

### **Wallets (Duplicates) (6 files) - UNUSED**
58-63. All files in `wallets/` folder are duplicates of `bridge_wallets/`
   - Note: Actually USED, but there are duplicate docs in both folders

### **Meta/Documentation Files (7 files) - NOT ENDPOINTS**
64. `.agent/System/bridge.xyz-docs/BRIDGE_API_CHECKLIST.md`
65. `.agent/System/bridge.xyz-docs/DIRECTORY_STRUCTURE.md`
66. `.agent/System/bridge.xyz-docs/EXTRACTION_SUMMARY.md`
67. `.agent/System/bridge.xyz-docs/INDEX.md`
68. `.agent/System/bridge.xyz-docs/QUICK_REFERENCE.md`
69. `.agent/System/bridge.xyz-docs/README-FETCH-SCRIPT.md`
70. `.agent/System/bridge.xyz-docs/README.md`
   - Reason: Meta documentation files, not endpoint docs

---

## Section 5: Recommendations

### Documentation Cleanup
**CAN BE ARCHIVED/REMOVED (64 files):**

1. **High Priority Removal Candidates (44 files):**
   - All Cards endpoints (13 files) - using Moon API instead
   - All Webhooks (7 files) - managed via dashboard
   - All Plaid integration (2 files) - not implemented
   - All Static Memos (4 files) - not implemented
   - All KYC Links (2 files) - using different flow
   - All Prefunded Accounts (2 files) - not used
   - All Bounceback Policies (4 files) - not used
   - All Batch Settlements (1 file) - not used
   - All Developer/Fee Config (4 files) - admin only
   - All Lists endpoints (2 files) - using local data
   - Exchange Rates (1 file) - local calculations
   - Duplicate wallets folder (6 files) - redundant

2. **Medium Priority - Keep for Reference (13 files):**
   - Customer deletion/update (2 files) - may be needed later
   - External account retrieval (2 files) - may add feature
   - Liquidation balance check (1 file) - may add feature
   - Virtual account admin endpoints (2 files) - backend may need
   - Customer admin endpoints (2 files) - backend may need
   - Beneficiary address update (1 file) - may add feature

3. **Low Priority - Keep (7 files):**
   - Meta documentation files - useful for developers

### Missing Documentation

**SHOULD BE CREATED:**
1. Integration guides for:
   - Supabase schema mapping to Bridge responses
   - Error handling patterns
   - Retry logic and circuit breakers
   - Cache invalidation strategies
2. Migration guides for:
   - Mobile → Backend refactoring patterns
   - Service consolidation
   - State management best practices

### Architecture Recommendations

1. **Backend Migration Priority:**
   - HIGH: Bridge customer/wallet/transfer services (security risk)
   - HIGH: Moon card services (API keys exposed)
   - MEDIUM: Supabase direct queries (centralize logic)
   - LOW: Support services (analytics, events)

2. **Service Consolidation:**
   - Combine `bridgeTransferService.ts` and `bridgeTransfersService.ts`
   - Merge wallet services into unified wallet manager
   - Consolidate liquidation services

3. **Documentation Alignment:**
   - Update docs to reflect actual usage patterns
   - Remove unused endpoint docs to reduce confusion
   - Create integration examples for each used endpoint

---

## Appendix A: Complete Service List (60 files)

1. addressBookService.ts
2. analyticsService.ts
3. appAuthenticationService.ts
4. authService.ts
5. automaticCardRechargeService.ts
6. backgroundSyncCoordinator.ts
7. binanceP2PService.ts
8. biometricService.ts
9. bridgeComplianceService.ts
10. bridgeEndorsementService.ts
11. bridgeFeeService.ts
12. bridgeInternationalService.ts
13. bridgeService.ts
14. bridgeStatusService.ts
15. bridgeTransferService.ts
16. bridgeTransfersService.ts
17. cardSyncService.ts
18. countryService.ts
19. cryptoTransferService.ts
20. economicActivityService.ts
21. eventQueueService.ts
22. eventService.ts
23. externalAccountPersistenceService.ts
24. externalAccountService.ts
25. geoService.ts
26. incrementalSyncService.ts
27. individualWalletService.ts
28. initialWalletService.ts
29. kycService.ts
30. liquidationAddressPersistenceService.ts
31. liquidationAddressService.ts
32. liquidationHistoryService.ts
33. moonInvoiceService.ts
34. moonRechargeTransactionService.ts
35. moonService.ts
36. navigationHelper.ts
37. p2pService.ts
38. p2pWebSocketService.ts
39. profileService.ts
40. qrAnalyticsService.ts
41. qrAutomaticTransferService.ts
42. qrPaymentCompletionService.ts
43. qrPaymentService.ts
44. sessionService.ts
45. sipService.ts
46. supabaseAdmin.ts
47. supabaseClient.ts
48. supabaseTransactionService.ts
49. transactionSyncService.ts
50. transferQrService.ts
51. unifiedTransferHistoryService.ts
52. userDataService.ts
53. userTagService.ts
54. virtualAccountService.ts
55. walletBalanceService.ts
56. walletHistoryService.ts
57. walletService.ts
58. walletTransactionsService.ts
59. webhookService.ts
60. withdrawalService.ts

---

## Appendix B: Complete Store List (19 files)

1. analyticsStore.ts
2. authStore.ts
3. binanceStore.ts
4. bridgeStore.ts
5. cardStore.ts
6. geoStore.ts
7. index.ts
8. kycStore.ts
9. liquidationAddressStore.ts
10. p2pStore.ts
11. qrPaymentStore.ts
12. settingsStore.ts
13. sipStore.ts
14. themeStore.ts
15. transferHistoryStore.ts
16. transferStore.ts
17. virtualAccountStore.ts
18. walletBalanceStore.ts
19. withdrawalStore.ts

---

## Appendix C: Supabase Tables Referenced

1. profiles
2. kyc_profiles
3. addresses
4. identifying_information
5. wallets
6. wallet_balances
7. wallet_transactions
8. cards
9. card_balance_additions
10. transactions
11. virtual_accounts
12. external_accounts
13. liquidation_addresses
14. liquidation_history
15. address_book
16. transfer_history
17. events
18. event_queue
19. user_tags
20. economic_activities
21. countries
22. bridge_webhook_logs
23. (and more via RPC calls)

---

## End of Report

**Report Generated:** 2025-10-12
**Total Analysis Time:** Comprehensive service-by-service review
**Confidence Level:** High - Based on direct file analysis and pattern matching

**Next Steps:**
1. Review unused documentation files for archival
2. Begin backend API migration starting with Bridge services
3. Create missing integration documentation
4. Consolidate redundant services
5. Update documentation to reflect actual usage
