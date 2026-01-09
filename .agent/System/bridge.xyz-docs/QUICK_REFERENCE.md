# Bridge API Quick Reference for Peyo

This guide lists Bridge API endpoints organized by priority based on Peyo mobile app usage.

## High Priority Endpoints (Mobile App Currently Uses)

### Customers

**Priority:** HIGH - Used for customer creation and KYC verification
**Total Endpoints:** 7

1. **`POST` /customers**
   - Create a customer
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/customers/create-a-customer)

2. **`GET` /customers**
   - Get all customers
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/customers/get-all-customers)

3. **`GET` /customers/:customerID**
   - Get a single customer object
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/customers/get-a-single-customer-object)

4. **`DELETE` /customers/:customerID**
   - Delete a single customer object
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/customers/delete-a-single-customer-object)

5. **`GET` /customers/:customerID/id_verification_link**
   - Request a hosted URL for customer ID verification.
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/customers/request-a-hosted-url-for-customer-id-verification)

6. **`GET` /customers/:customerID/transfers**
   - Get all transfers
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/customers/get-all-transfers)

7. **`POST` /customers/tos_links**
   - Request a hosted URL for terms of services acceptance.
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/customers/request-a-hosted-url-for-terms-of-services-acceptance)

### External Accounts

**Priority:** HIGH - Used for bank account linking
**Total Endpoints:** 4

1. **`PUT` /customers/:customerID/external_accounts/:externalAccountID**
   - Add a beneficiary address to an account if it is missing
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/external-accounts/add-a-beneficiary-address-to-an-account-if-it-is-missing)

2. **`GET` /customers/:customerID/external_accounts/:externalAccountID**
   - Retrieve an external account object
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/external-accounts/retrieve-an-external-account-object)

3. **`POST` /customers/:customerID/external_accounts**
   - Create a new external account
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/external-accounts/create-a-new-external-account)

4. **`GET` /customers/:customerID/external_accounts**
   - Get all external accounts
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/external-accounts/get-all-external-accounts)

### Transfers

**Priority:** HIGH - Core feature for money transfers and withdrawals
**Total Endpoints:** 4

1. **`DELETE` /transfers/:transferID**
   - Delete a transfer
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/transfers/delete-a-transfer)

2. **`GET` /transfers/:transferID**
   - Get a transfer
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/transfers/get-a-transfer)

3. **`POST` /transfers**
   - Create a transfer
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/transfers/create-a-transfer)

4. **`GET` /transfers**
   - Get all transfers
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/transfers/get-all-transfers)

### Liquidation Addresses

**Priority:** HIGH - Used for crypto wallet address generation
**Total Endpoints:** 5

1. **`POST` /customers/:customerID/liquidation_addresses**
   - Create a liquidation address
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/create-a-liquidation-address)

2. **`GET` /customers/:customerID/liquidation_addresses/:liquidationAddressID/balances**
   - Get the balance of a liquidation address
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-the-balance-of-a-liquidation-address)

3. **`GET` /customers/:customerID/liquidation_addresses/**
   - Get all liquidation addresses for a customer
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-all-liquidation-addresses-for-a-customer)

4. **`GET` /customers/:customerID/liquidation_addresses/:liquidationAddressID**
   - Get a liquidation address
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-a-liquidation-address)

5. **`GET` /customers/:customerID/liquidation_addresses/:liquidationAddressID/drains**
   - Get drain history of a liquidation address
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-drain-history-of-a-liquidation-address)

### Virtual Accounts

**Priority:** HIGH - Used for ACH deposits
**Total Endpoints:** 5

1. **`POST` /customers/:customerID/virtual_accounts**
   - Create a Virtual Account
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/virtual-accounts/create-a-virtual-account)

2. **`GET` /customers/:customerID/virtual_accounts**
   - List Virtual Accounts
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/virtual-accounts/list-virtual-accounts)

3. **`GET` /customers/:customerID/virtual_accounts/:virtualAccountID/history**
   - Virtual Account Activity
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/virtual-accounts/virtual-account-activity)

4. **`GET` /virtual_accounts/history**
   - Virtual Account Activity Across All Customers
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/virtual-accounts/virtual-account-activity-across-all-customers)

5. **`POST` /customers/:customerID/virtual_accounts/:virtualAccountID/simulate**
   - Simulate ACH
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/virtual-accounts/simulate-ach)

### Cards

**Priority:** HIGH - Core feature for card management
**Total Endpoints:** 13

1. **`POST` /customers/{customerID}/card_accounts/{cardAccountID}/pin**
   - Create Card PIN Update URL
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/create-card-pin-update-url)

2. **`GET` /customers/{customerID}/card_accounts/{cardAccountID}**
   - Retrive a Card Account
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/retrive-a-card-account)

3. **`GET` /customers/{customerID}/card_accounts**
   - Get All Card Account
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/get-all-card-account)

4. **`POST` /customers/{customerID}/card_accounts/{cardAccountID}/unfreeze**
   - Provision a Card Account
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/provision-a-card-account)

5. **`POST` /v0/customers/{customerID}/card_accounts/{cardAccountID}/freeze**
   - Place a freeze on the card account
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/place-a-freeze-on-the-card-account)

6. **`POST` /customers/{customerID}/card_accounts/{cardAccountID}/unfreeze**
   - Unfreeze the Card Account
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/unfreeze-the-card-account)

7. **`POST` /customers/{customerID}/card_accounts/{cardAccountID}/create_mobile_wallet_provisioning_request**
   - Create a mobile wallet push provisioning request
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/create-a-mobile-wallet-push-provisioning-request)

8. **`GET` /customers/{customerID}/card_accounts/{cardAccountID}/authorizations**
   - Retrieve pending card authorizations
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/retrieve-pending-card-authorizations)

9. **`GET` /customers/{customerID}/card_accounts/{cardAccountID}/transactions**
   - Retrieve card transactions
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/retrieve-card-transactions)

10. **`POST` /customers/{customerID}/card_accounts/{cardAccountID}/withdrawals**
   - Create a Funds Withdrawal request
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/create-a-funds-withdrawal-request)

11. **`GET` /customers/{customerID}/card_accounts/{cardAccountID}/withdrawals**
   - Retrieve the withdrawal history of funds
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/retrieve-the-withdrawal-history-of-funds)

12. **`GET` /customers/{customerID}/card_accounts/{cardAccountID}/withdrawals/{cardWithdrawalID}**
   - Retrieve a card withdrawal
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/retrieve-a-card-withdrawal)

13. **`POST` /customers/{customerID}/card_accounts/{cardAccountID}**
   - Generate a card account statement
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/cards/generate-a-card-account-statement)

---

## Medium Priority Endpoints

### Webhooks

**Priority:** MEDIUM - Event notifications for backend
**Total Endpoints:** 7

1. **`GET` /webhooks**
   - Get all webhook endpoints
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/webhooks/get-all-webhook-endpoints)

2. **`POST` /webhooks**
   - Create a webhook endpoint
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/webhooks/create-a-webhook-endpoint)

3. **`PUT` /webhooks/{webhookID}**
   - Update a webhook
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/webhooks/update-a-webhook)

4. **`DELETE` /webhooks/{webhookID}**
   - Delete a webhook
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/webhooks/delete-a-webhook)

5. **`GET` /webhooks/{webhookID}/events**
   - List upcoming events
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/webhooks/list-upcoming-events)

6. **`GET` /webhooks/{webhookID}/logs**
   - View logs
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/webhooks/view-logs)

7. **`POST` /webhooks/{webhookID}/send**
   - Send event
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/webhooks/send-event)

### Wallets

**Priority:** MEDIUM - Bridge wallet operations
**Total Endpoints:** 6

1. **`GET` /wallets**
   - Get all Bridge Wallets
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/wallets/get-all-bridge-wallets)

2. **`GET` /wallets/total_balances**
   - Get total balances of all Bridge Wallets
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/wallets/get-total-balances-of-all-bridge-wallets)

3. **`GET` /wallets/{bridgeWalletID}/history**
   - Get transaction history for a Bridge Wallet
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/wallets/get-transaction-history-for-a-bridge-wallet)

4. **`GET` /customers/{customerID}/wallets**
   - Get all Bridge Wallets for a customer
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/wallets/get-all-bridge-wallets-for-a-customer)

5. **`POST` /customers/{customerID}/wallets**
   - Create a Bridge Wallet
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/wallets/create-a-bridge-wallet)

6. **`GET` /customers/{customerID}/wallets/{bridgeWalletID}**
   - Get a Bridge Wallet
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/wallets/get-a-bridge-wallet)

### Exchange Rates

**Priority:** MEDIUM - Currency conversion rates
**Total Endpoints:** 1

1. **`GET` /exchange_rates**
   - Get current exchange rate between two currencies.
   - [Bridge Docs](https://apidocs.bridge.xyz/api-reference/exchange-rates/get-current-exchange-rate-between-two-currencies)

---

## Low Priority Endpoints

The following categories contain endpoints with lower priority for Peyo's immediate needs:

- **Developers** (4 endpoints)
- **Static Memos** (4 endpoints)
- **Bounceback Refund Policies** (4 endpoints)
- **Prefunded_Accounts** (2 endpoints)
- **Plaid_Exchange_Public_Token** (2 endpoints)
- **Lists** (2 endpoints)
- **Kyc Links** (2 endpoints)
- **Batch Settlements** (1 endpoints)

---

## Summary

- **High Priority:** 38 endpoints across 6 categories
- **Medium Priority:** 14 endpoints across 3 categories
- **Low Priority:** 21 endpoints across 8 categories
- **TOTAL:** 73 endpoints

---

## Related Documentation

- [Bridge API Checklist](./BRIDGE_API_CHECKLIST.md) - Full checklist for documentation tracking
- [Extraction Summary](./EXTRACTION_SUMMARY.md) - Statistics and methodology
- [Bridge Official Docs](https://apidocs.bridge.xyz/api-reference) - Official Bridge API reference

