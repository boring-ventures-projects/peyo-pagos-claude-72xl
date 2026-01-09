# Bridge API Documentation Checklist

**Total Categories:** 17  
**Total Endpoints:** 73

## Documentation Status

**Current Progress:** 10/73 endpoints documented (13.7%)

Use this checklist to track which Bridge API endpoints have been documented in our custom Bridge docs structure.

**Note:** Items marked with `[x]` are already documented. Items marked with `[ ]` still need documentation.

### How to Use This Checklist

1. Navigate to the Bridge docs URL listed for each endpoint
2. Click the "Copy Page" button on the Bridge documentation page
3. Create a file at: `.agent/System/bridge.xyz-docs/[category]/[endpoint-name].md`
4. Paste the copied content into the file
5. Mark the checkbox as complete: `- [x]`
6. Update the progress counters

### Important Notes

- **Folder naming:** Some folders use different names (e.g., `bridge_wallets` instead of `wallets`) - the actual folder name is noted where applicable
- **Extra file found:** `customers/update-a-single-customer.md` exists but doesn't appear in the Postman collection - may be deprecated or from a different API version
- **Missing endpoints:** There are 3 customer endpoints from Postman that aren't yet documented (see list below)

---

## Customers

**Category:** `customers` (7 endpoints) - **4/7 documented**

- [x] **Create a customer** ✅
  - Method: `POST`
  - Path: `/customers`
  - Bridge Docs: [create-a-customer](https://apidocs.bridge.xyz/api-reference/customers/create-a-customer)
  - Custom Docs: `.agent/System/bridge.xyz-docs/customers/create-a-customer.md`

- [x] **Get all customers** ✅
  - Method: `GET`
  - Path: `/customers`
  - Bridge Docs: [get-all-customers](https://apidocs.bridge.xyz/api-reference/customers/get-all-customers)
  - Custom Docs: `.agent/System/bridge.xyz-docs/customers/get-all-customers.md`

- [ ] **Get a single customer object**
  - Method: `GET`
  - Path: `/customers/:customerID`
  - Bridge Docs: [get-a-single-customer-object](https://apidocs.bridge.xyz/api-reference/customers/get-a-single-customer-object)
  - Custom Docs: `.agent/System/bridge.xyz-docs/customers/get-a-single-customer-object.md`

- [ ] **Delete a single customer object**
  - Method: `DELETE`
  - Path: `/customers/:customerID`
  - Bridge Docs: [delete-a-single-customer-object](https://apidocs.bridge.xyz/api-reference/customers/delete-a-single-customer-object)
  - Custom Docs: `.agent/System/bridge.xyz-docs/customers/delete-a-single-customer-object.md`

- [ ] **Request a hosted URL for customer ID verification.**
  - Method: `GET`
  - Path: `/customers/:customerID/id_verification_link`
  - Bridge Docs: [request-a-hosted-url-for-customer-id-verification](https://apidocs.bridge.xyz/api-reference/customers/request-a-hosted-url-for-customer-id-verification)
  - Custom Docs: `.agent/System/bridge.xyz-docs/customers/request-a-hosted-url-for-customer-id-verification.md`

- [x] **Get all transfers** ✅
  - Method: `GET`
  - Path: `/customers/:customerID/transfers`
  - Bridge Docs: [get-all-transfers](https://apidocs.bridge.xyz/api-reference/customers/get-all-transfers)
  - Custom Docs: `.agent/System/bridge.xyz-docs/customers/get-all-transfers-user.md` (actual filename)

- [x] **Request a hosted URL for terms of services acceptance.** ✅
  - Method: `POST`
  - Path: `/customers/tos_links`
  - Bridge Docs: [request-a-hosted-url-for-terms-of-services-acceptance](https://apidocs.bridge.xyz/api-reference/customers/request-a-hosted-url-for-terms-of-services-acceptance)
  - Custom Docs: `.agent/System/bridge.xyz-docs/customers/request-a-hosted-url-for-tos-acceptance-for-new-customer-creation.md` (actual filename)


## External Accounts

**Category:** `external-accounts` (4 endpoints)

- [ ] **Add a beneficiary address to an account if it is missing**
  - Method: `PUT`
  - Path: `/customers/:customerID/external_accounts/:externalAccountID`
  - Bridge Docs: [add-a-beneficiary-address-to-an-account-if-it-is-missing](https://apidocs.bridge.xyz/api-reference/external-accounts/add-a-beneficiary-address-to-an-account-if-it-is-missing)
  - Custom Docs: `.agent/System/bridge.xyz-docs/external-accounts/add-a-beneficiary-address-to-an-account-if-it-is-missing.md`

- [ ] **Retrieve an external account object**
  - Method: `GET`
  - Path: `/customers/:customerID/external_accounts/:externalAccountID`
  - Bridge Docs: [retrieve-an-external-account-object](https://apidocs.bridge.xyz/api-reference/external-accounts/retrieve-an-external-account-object)
  - Custom Docs: `.agent/System/bridge.xyz-docs/external-accounts/retrieve-an-external-account-object.md`

- [ ] **Create a new external account**
  - Method: `POST`
  - Path: `/customers/:customerID/external_accounts`
  - Bridge Docs: [create-a-new-external-account](https://apidocs.bridge.xyz/api-reference/external-accounts/create-a-new-external-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/external-accounts/create-a-new-external-account.md`

- [ ] **Get all external accounts**
  - Method: `GET`
  - Path: `/customers/:customerID/external_accounts`
  - Bridge Docs: [get-all-external-accounts](https://apidocs.bridge.xyz/api-reference/external-accounts/get-all-external-accounts)
  - Custom Docs: `.agent/System/bridge.xyz-docs/external-accounts/get-all-external-accounts.md`


## Transfers

**Category:** `transfers` (4 endpoints)

- [ ] **Delete a transfer**
  - Method: `DELETE`
  - Path: `/transfers/:transferID`
  - Bridge Docs: [delete-a-transfer](https://apidocs.bridge.xyz/api-reference/transfers/delete-a-transfer)
  - Custom Docs: `.agent/System/bridge.xyz-docs/transfers/delete-a-transfer.md`

- [ ] **Get a transfer**
  - Method: `GET`
  - Path: `/transfers/:transferID`
  - Bridge Docs: [get-a-transfer](https://apidocs.bridge.xyz/api-reference/transfers/get-a-transfer)
  - Custom Docs: `.agent/System/bridge.xyz-docs/transfers/get-a-transfer.md`

- [ ] **Create a transfer**
  - Method: `POST`
  - Path: `/transfers`
  - Bridge Docs: [create-a-transfer](https://apidocs.bridge.xyz/api-reference/transfers/create-a-transfer)
  - Custom Docs: `.agent/System/bridge.xyz-docs/transfers/create-a-transfer.md`

- [ ] **Get all transfers**
  - Method: `GET`
  - Path: `/transfers`
  - Bridge Docs: [get-all-transfers](https://apidocs.bridge.xyz/api-reference/transfers/get-all-transfers)
  - Custom Docs: `.agent/System/bridge.xyz-docs/transfers/get-all-transfers.md`


## Prefunded_Accounts

**Category:** `prefunded-accounts` (2 endpoints)

- [ ] **{prefundedAccountID} - Get details for a specific Prefunded Account**
  - Method: `GET`
  - Path: `/prefunded_accounts/:prefundedAccountID`
  - Bridge Docs: [get-details-for-a-specific-prefunded-account](https://apidocs.bridge.xyz/api-reference/prefunded-accounts/get-details-for-a-specific-prefunded-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/prefunded-accounts/get-details-for-a-specific-prefunded-account.md`

- [ ] **Get a list of all Prefunded Account**
  - Method: `GET`
  - Path: `/prefunded_accounts`
  - Bridge Docs: [get-a-list-of-all-prefunded-account](https://apidocs.bridge.xyz/api-reference/prefunded-accounts/get-a-list-of-all-prefunded-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/prefunded-accounts/get-a-list-of-all-prefunded-account.md`


## Liquidation Addresses

**Category:** `liquidation-addresses` (5 endpoints)

- [ ] **Create a liquidation address**
  - Method: `POST`
  - Path: `/customers/:customerID/liquidation_addresses`
  - Bridge Docs: [create-a-liquidation-address](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/create-a-liquidation-address)
  - Custom Docs: `.agent/System/bridge.xyz-docs/liquidation-addresses/create-a-liquidation-address.md`

- [ ] **Get the balance of a liquidation address**
  - Method: `GET`
  - Path: `/customers/:customerID/liquidation_addresses/:liquidationAddressID/balances`
  - Bridge Docs: [get-the-balance-of-a-liquidation-address](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-the-balance-of-a-liquidation-address)
  - Custom Docs: `.agent/System/bridge.xyz-docs/liquidation-addresses/get-the-balance-of-a-liquidation-address.md`

- [ ] **Get all liquidation addresses for a customer**
  - Method: `GET`
  - Path: `/customers/:customerID/liquidation_addresses/`
  - Bridge Docs: [get-all-liquidation-addresses-for-a-customer](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-all-liquidation-addresses-for-a-customer)
  - Custom Docs: `.agent/System/bridge.xyz-docs/liquidation-addresses/get-all-liquidation-addresses-for-a-customer.md`

- [ ] **Get a liquidation address**
  - Method: `GET`
  - Path: `/customers/:customerID/liquidation_addresses/:liquidationAddressID`
  - Bridge Docs: [get-a-liquidation-address](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-a-liquidation-address)
  - Custom Docs: `.agent/System/bridge.xyz-docs/liquidation-addresses/get-a-liquidation-address.md`

- [ ] **Get drain history of a liquidation address**
  - Method: `GET`
  - Path: `/customers/:customerID/liquidation_addresses/:liquidationAddressID/drains`
  - Bridge Docs: [get-drain-history-of-a-liquidation-address](https://apidocs.bridge.xyz/api-reference/liquidation-addresses/get-drain-history-of-a-liquidation-address)
  - Custom Docs: `.agent/System/bridge.xyz-docs/liquidation-addresses/get-drain-history-of-a-liquidation-address.md`


## Developers

**Category:** `developers` (4 endpoints)

- [ ] **fees - Get the configured fees**
  - Method: `GET`
  - Path: `/developer/fees`
  - Bridge Docs: [get-the-configured-fees](https://apidocs.bridge.xyz/api-reference/developers/get-the-configured-fees)
  - Custom Docs: `.agent/System/bridge.xyz-docs/developers/get-the-configured-fees.md`

- [ ] **fees - Update the configured fees**
  - Method: `POST`
  - Path: `/developer/fees`
  - Bridge Docs: [update-the-configured-fees](https://apidocs.bridge.xyz/api-reference/developers/update-the-configured-fees)
  - Custom Docs: `.agent/System/bridge.xyz-docs/developers/update-the-configured-fees.md`

- [ ] **fee_external_account - Get the configured fee External Account**
  - Method: `GET`
  - Path: `/developer/fee_external_account`
  - Bridge Docs: [get-the-configured-fee-external-account](https://apidocs.bridge.xyz/api-reference/developers/get-the-configured-fee-external-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/developers/get-the-configured-fee-external-account.md`

- [ ] **fee_external_account - Configure a fee External Account**
  - Method: `POST`
  - Path: `/developer/fee_external_account`
  - Bridge Docs: [configure-a-fee-external-account](https://apidocs.bridge.xyz/api-reference/developers/configure-a-fee-external-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/developers/configure-a-fee-external-account.md`


## Plaid_Exchange_Public_Token

**Category:** `plaid-exchange-public-token` (2 endpoints)

- [ ] **Generate a Plaid Link token for a customer**
  - Method: `POST`
  - Path: `/customers/:customerID/plaid_link_requests`
  - Bridge Docs: [generate-a-plaid-link-token-for-a-customer](https://apidocs.bridge.xyz/api-reference/plaid-exchange-public-token/generate-a-plaid-link-token-for-a-customer)
  - Custom Docs: `.agent/System/bridge.xyz-docs/plaid-exchange-public-token/generate-a-plaid-link-token-for-a-customer.md`

- [ ] **Exchange Plaid public token for an access token**
  - Method: `POST`
  - Path: `/plaid_exchange_public_token/:link_token`
  - Bridge Docs: [exchange-plaid-public-token-for-an-access-token](https://apidocs.bridge.xyz/api-reference/plaid-exchange-public-token/exchange-plaid-public-token-for-an-access-token)
  - Custom Docs: `.agent/System/bridge.xyz-docs/plaid-exchange-public-token/exchange-plaid-public-token-for-an-access-token.md`


## Virtual Accounts

**Category:** `virtual-accounts` (5 endpoints)

- [ ] **Create a Virtual Account**
  - Method: `POST`
  - Path: `/customers/:customerID/virtual_accounts`
  - Bridge Docs: [create-a-virtual-account](https://apidocs.bridge.xyz/api-reference/virtual-accounts/create-a-virtual-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/virtual-accounts/create-a-virtual-account.md`

- [ ] **List Virtual Accounts**
  - Method: `GET`
  - Path: `/customers/:customerID/virtual_accounts`
  - Bridge Docs: [list-virtual-accounts](https://apidocs.bridge.xyz/api-reference/virtual-accounts/list-virtual-accounts)
  - Custom Docs: `.agent/System/bridge.xyz-docs/virtual-accounts/list-virtual-accounts.md`

- [ ] **Virtual Account Activity**
  - Method: `GET`
  - Path: `/customers/:customerID/virtual_accounts/:virtualAccountID/history`
  - Bridge Docs: [virtual-account-activity](https://apidocs.bridge.xyz/api-reference/virtual-accounts/virtual-account-activity)
  - Custom Docs: `.agent/System/bridge.xyz-docs/virtual-accounts/virtual-account-activity.md`

- [ ] **Virtual Account Activity Across All Customers**
  - Method: `GET`
  - Path: `/virtual_accounts/history`
  - Bridge Docs: [virtual-account-activity-across-all-customers](https://apidocs.bridge.xyz/api-reference/virtual-accounts/virtual-account-activity-across-all-customers)
  - Custom Docs: `.agent/System/bridge.xyz-docs/virtual-accounts/virtual-account-activity-across-all-customers.md`

- [ ] **Simulate ACH**
  - Method: `POST`
  - Path: `/customers/:customerID/virtual_accounts/:virtualAccountID/simulate`
  - Bridge Docs: [simulate-ach](https://apidocs.bridge.xyz/api-reference/virtual-accounts/simulate-ach)
  - Custom Docs: `.agent/System/bridge.xyz-docs/virtual-accounts/simulate-ach.md`


## Static Memos

**Category:** `static-memos` (4 endpoints)

- [ ] **Create a Static Memo**
  - Method: `POST`
  - Path: `/customers/:customerID/static_memos`
  - Bridge Docs: [create-a-static-memo](https://apidocs.bridge.xyz/api-reference/static-memos/create-a-static-memo)
  - Custom Docs: `.agent/System/bridge.xyz-docs/static-memos/create-a-static-memo.md`

- [ ] **List Static Memos**
  - Method: `GET`
  - Path: `/customers/:customerID/static_memos`
  - Bridge Docs: [list-static-memos](https://apidocs.bridge.xyz/api-reference/static-memos/list-static-memos)
  - Custom Docs: `.agent/System/bridge.xyz-docs/static-memos/list-static-memos.md`

- [ ] **Static Memo Activity**
  - Method: `GET`
  - Path: `/customers/:customerID/static_memos/:staticMemoID/history`
  - Bridge Docs: [static-memo-activity](https://apidocs.bridge.xyz/api-reference/static-memos/static-memo-activity)
  - Custom Docs: `.agent/System/bridge.xyz-docs/static-memos/static-memo-activity.md`

- [ ] **Static Memo Activity Across All Customers**
  - Method: `GET`
  - Path: `/static_memos/history`
  - Bridge Docs: [static-memo-activity-across-all-customers](https://apidocs.bridge.xyz/api-reference/static-memos/static-memo-activity-across-all-customers)
  - Custom Docs: `.agent/System/bridge.xyz-docs/static-memos/static-memo-activity-across-all-customers.md`


## Cards

**Category:** `cards` (13 endpoints)

- [ ] **Create Card PIN Update URL**
  - Method: `POST`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/pin`
  - Bridge Docs: [create-card-pin-update-url](https://apidocs.bridge.xyz/api-reference/cards/create-card-pin-update-url)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/create-card-pin-update-url.md`

- [ ] **Retrive a Card Account**
  - Method: `GET`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}`
  - Bridge Docs: [retrive-a-card-account](https://apidocs.bridge.xyz/api-reference/cards/retrive-a-card-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/retrive-a-card-account.md`

- [ ] **Get All Card Account**
  - Method: `GET`
  - Path: `/customers/{customerID}/card_accounts`
  - Bridge Docs: [get-all-card-account](https://apidocs.bridge.xyz/api-reference/cards/get-all-card-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/get-all-card-account.md`

- [ ] **Provision a Card Account**
  - Method: `POST`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/unfreeze`
  - Bridge Docs: [provision-a-card-account](https://apidocs.bridge.xyz/api-reference/cards/provision-a-card-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/provision-a-card-account.md`

- [ ] **Place a freeze on the card account**
  - Method: `POST`
  - Path: `/v0/customers/{customerID}/card_accounts/{cardAccountID}/freeze`
  - Bridge Docs: [place-a-freeze-on-the-card-account](https://apidocs.bridge.xyz/api-reference/cards/place-a-freeze-on-the-card-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/place-a-freeze-on-the-card-account.md`

- [ ] **Unfreeze the Card Account**
  - Method: `POST`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/unfreeze`
  - Bridge Docs: [unfreeze-the-card-account](https://apidocs.bridge.xyz/api-reference/cards/unfreeze-the-card-account)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/unfreeze-the-card-account.md`

- [ ] **Create a mobile wallet push provisioning request**
  - Method: `POST`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/create_mobile_wallet_provisioning_request`
  - Bridge Docs: [create-a-mobile-wallet-push-provisioning-request](https://apidocs.bridge.xyz/api-reference/cards/create-a-mobile-wallet-push-provisioning-request)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/create-a-mobile-wallet-push-provisioning-request.md`

- [ ] **Retrieve pending card authorizations**
  - Method: `GET`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/authorizations`
  - Bridge Docs: [retrieve-pending-card-authorizations](https://apidocs.bridge.xyz/api-reference/cards/retrieve-pending-card-authorizations)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/retrieve-pending-card-authorizations.md`

- [ ] **Retrieve card transactions**
  - Method: `GET`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/transactions`
  - Bridge Docs: [retrieve-card-transactions](https://apidocs.bridge.xyz/api-reference/cards/retrieve-card-transactions)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/retrieve-card-transactions.md`

- [ ] **Create a Funds Withdrawal request**
  - Method: `POST`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/withdrawals`
  - Bridge Docs: [create-a-funds-withdrawal-request](https://apidocs.bridge.xyz/api-reference/cards/create-a-funds-withdrawal-request)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/create-a-funds-withdrawal-request.md`

- [ ] **Retrieve the withdrawal history of funds**
  - Method: `GET`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/withdrawals`
  - Bridge Docs: [retrieve-the-withdrawal-history-of-funds](https://apidocs.bridge.xyz/api-reference/cards/retrieve-the-withdrawal-history-of-funds)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/retrieve-the-withdrawal-history-of-funds.md`

- [ ] **Retrieve a card withdrawal**
  - Method: `GET`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}/withdrawals/{cardWithdrawalID}`
  - Bridge Docs: [retrieve-a-card-withdrawal](https://apidocs.bridge.xyz/api-reference/cards/retrieve-a-card-withdrawal)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/retrieve-a-card-withdrawal.md`

- [ ] **Generate a card account statement**
  - Method: `POST`
  - Path: `/customers/{customerID}/card_accounts/{cardAccountID}`
  - Bridge Docs: [generate-a-card-account-statement](https://apidocs.bridge.xyz/api-reference/cards/generate-a-card-account-statement)
  - Custom Docs: `.agent/System/bridge.xyz-docs/cards/generate-a-card-account-statement.md`


## Webhooks

**Category:** `webhooks` (7 endpoints)

- [ ] **Get all webhook endpoints**
  - Method: `GET`
  - Path: `/webhooks`
  - Bridge Docs: [get-all-webhook-endpoints](https://apidocs.bridge.xyz/api-reference/webhooks/get-all-webhook-endpoints)
  - Custom Docs: `.agent/System/bridge.xyz-docs/webhooks/get-all-webhook-endpoints.md`

- [ ] **Create a webhook endpoint**
  - Method: `POST`
  - Path: `/webhooks`
  - Bridge Docs: [create-a-webhook-endpoint](https://apidocs.bridge.xyz/api-reference/webhooks/create-a-webhook-endpoint)
  - Custom Docs: `.agent/System/bridge.xyz-docs/webhooks/create-a-webhook-endpoint.md`

- [ ] **Update a webhook**
  - Method: `PUT`
  - Path: `/webhooks/{webhookID}`
  - Bridge Docs: [update-a-webhook](https://apidocs.bridge.xyz/api-reference/webhooks/update-a-webhook)
  - Custom Docs: `.agent/System/bridge.xyz-docs/webhooks/update-a-webhook.md`

- [ ] **Delete a webhook**
  - Method: `DELETE`
  - Path: `/webhooks/{webhookID}`
  - Bridge Docs: [delete-a-webhook](https://apidocs.bridge.xyz/api-reference/webhooks/delete-a-webhook)
  - Custom Docs: `.agent/System/bridge.xyz-docs/webhooks/delete-a-webhook.md`

- [ ] **List upcoming events**
  - Method: `GET`
  - Path: `/webhooks/{webhookID}/events`
  - Bridge Docs: [list-upcoming-events](https://apidocs.bridge.xyz/api-reference/webhooks/list-upcoming-events)
  - Custom Docs: `.agent/System/bridge.xyz-docs/webhooks/list-upcoming-events.md`

- [ ] **View logs**
  - Method: `GET`
  - Path: `/webhooks/{webhookID}/logs`
  - Bridge Docs: [view-logs](https://apidocs.bridge.xyz/api-reference/webhooks/view-logs)
  - Custom Docs: `.agent/System/bridge.xyz-docs/webhooks/view-logs.md`

- [ ] **Send event**
  - Method: `POST`
  - Path: `/webhooks/{webhookID}/send`
  - Bridge Docs: [send-event](https://apidocs.bridge.xyz/api-reference/webhooks/send-event)
  - Custom Docs: `.agent/System/bridge.xyz-docs/webhooks/send-event.md`


## Lists

**Category:** `lists` (2 endpoints)

- [ ] **occupation_codes - Get occupation codes**
  - Method: `GET`
  - Path: `/lists/occupation_codes`
  - Bridge Docs: [get-occupation-codes](https://apidocs.bridge.xyz/api-reference/lists/get-occupation-codes)
  - Custom Docs: `.agent/System/bridge.xyz-docs/lists/get-occupation-codes.md`

- [ ] **countries - Get countries**
  - Method: `GET`
  - Path: `/lists/countries`
  - Bridge Docs: [get-countries](https://apidocs.bridge.xyz/api-reference/lists/get-countries)
  - Custom Docs: `.agent/System/bridge.xyz-docs/lists/get-countries.md`


## Bounceback Refund Policies

**Category:** `bounceback-refund-policies` (4 endpoints)

- [ ] **Get all crypto return policies**
  - Method: `GET`
  - Path: `/crypto_return_policies`
  - Bridge Docs: [get-all-crypto-return-policies](https://apidocs.bridge.xyz/api-reference/bounceback-refund-policies/get-all-crypto-return-policies)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bounceback-refund-policies/get-all-crypto-return-policies.md`

- [ ] **Create a new crypto return policy**
  - Method: `POST`
  - Path: `/crypto_return_policies`
  - Bridge Docs: [create-a-new-crypto-return-policy](https://apidocs.bridge.xyz/api-reference/bounceback-refund-policies/create-a-new-crypto-return-policy)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bounceback-refund-policies/create-a-new-crypto-return-policy.md`

- [ ] **Update an existing crypto return policy**
  - Method: `PUT`
  - Path: `/crypto_return_policies/{policyID}`
  - Bridge Docs: [update-an-existing-crypto-return-policy](https://apidocs.bridge.xyz/api-reference/bounceback-refund-policies/update-an-existing-crypto-return-policy)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bounceback-refund-policies/update-an-existing-crypto-return-policy.md`

- [ ] **Delete a single crypto return policy object**
  - Method: `DELETE`
  - Path: `/crypto_return_policies/{policyID}`
  - Bridge Docs: [delete-a-single-crypto-return-policy-object](https://apidocs.bridge.xyz/api-reference/bounceback-refund-policies/delete-a-single-crypto-return-policy-object)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bounceback-refund-policies/delete-a-single-crypto-return-policy-object.md`


## Wallets

**Category:** `wallets` (6 endpoints) - **6/6 documented** ✅ COMPLETE!

- [x] **Get all Bridge Wallets** ✅
  - Method: `GET`
  - Path: `/wallets`
  - Bridge Docs: [get-all-bridge-wallets](https://apidocs.bridge.xyz/api-reference/wallets/get-all-bridge-wallets)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bridge_wallets/get-all-bridge-wallets.md` (actual folder)

- [x] **Get total balances of all Bridge Wallets** ✅
  - Method: `GET`
  - Path: `/wallets/total_balances`
  - Bridge Docs: [get-total-balances-of-all-bridge-wallets](https://apidocs.bridge.xyz/api-reference/wallets/get-total-balances-of-all-bridge-wallets)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bridge_wallets/get-total-balances-of-all-bridge-wallets.md` (actual folder)

- [x] **Get transaction history for a Bridge Wallet** ✅
  - Method: `GET`
  - Path: `/wallets/{bridgeWalletID}/history`
  - Bridge Docs: [get-transaction-history-for-a-bridge-wallet](https://apidocs.bridge.xyz/api-reference/wallets/get-transaction-history-for-a-bridge-wallet)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bridge_wallets/get-transaction-history-for-a-bridge-wallet.md` (actual folder)

- [x] **Get all Bridge Wallets for a customer** ✅
  - Method: `GET`
  - Path: `/customers/{customerID}/wallets`
  - Bridge Docs: [get-all-bridge-wallets-for-a-customer](https://apidocs.bridge.xyz/api-reference/wallets/get-all-bridge-wallets-for-a-customer)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bridge_wallets/get-all-bridge-wallets-for-a-customer.md` (actual folder)

- [x] **Create a Bridge Wallet** ✅
  - Method: `POST`
  - Path: `/customers/{customerID}/wallets`
  - Bridge Docs: [create-a-bridge-wallet](https://apidocs.bridge.xyz/api-reference/wallets/create-a-bridge-wallet)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bridge_wallets/create-a-bridge-wallet.md` (actual folder)

- [x] **Get a Bridge Wallet** ✅
  - Method: `GET`
  - Path: `/customers/{customerID}/wallets/{bridgeWalletID}`
  - Bridge Docs: [get-a-bridge-wallet](https://apidocs.bridge.xyz/api-reference/wallets/get-a-bridge-wallet)
  - Custom Docs: `.agent/System/bridge.xyz-docs/bridge_wallets/get-a-bridge-wallet.md` (actual folder)


## Batch Settlements

**Category:** `batch-settlements` (1 endpoints)

- [ ] **Create a Batch Settlement Schedule**
  - Method: `POST`
  - Path: `/customers/{customerID}/batch_settlement_schedules`
  - Bridge Docs: [create-a-batch-settlement-schedule](https://apidocs.bridge.xyz/api-reference/batch-settlements/create-a-batch-settlement-schedule)
  - Custom Docs: `.agent/System/bridge.xyz-docs/batch-settlements/create-a-batch-settlement-schedule.md`


## Kyc Links

**Category:** `kyc-links` (2 endpoints)

- [ ] **Generate the Links needs to complete KYC for an individual or business**
  - Method: `POST`
  - Path: `/kyc_links`
  - Bridge Docs: [generate-the-links-needs-to-complete-kyc-for-an-individual-or-business](https://apidocs.bridge.xyz/api-reference/kyc-links/generate-the-links-needs-to-complete-kyc-for-an-individual-or-business)
  - Custom Docs: `.agent/System/bridge.xyz-docs/kyc-links/generate-the-links-needs-to-complete-kyc-for-an-individual-or-business.md`

- [ ] **Check the status of a KYC link**
  - Method: `GET`
  - Path: `/kyc_links`
  - Bridge Docs: [check-the-status-of-a-kyc-link](https://apidocs.bridge.xyz/api-reference/kyc-links/check-the-status-of-a-kyc-link)
  - Custom Docs: `.agent/System/bridge.xyz-docs/kyc-links/check-the-status-of-a-kyc-link.md`


## Exchange Rates

**Category:** `exchange-rates` (1 endpoints)

- [ ] **Get current exchange rate between two currencies.**
  - Method: `GET`
  - Path: `/exchange_rates`
  - Bridge Docs: [get-current-exchange-rate-between-two-currencies](https://apidocs.bridge.xyz/api-reference/exchange-rates/get-current-exchange-rate-between-two-currencies)
  - Custom Docs: `.agent/System/bridge.xyz-docs/exchange-rates/get-current-exchange-rate-between-two-currencies.md`


---

## Summary by Category

| Category | Endpoints | Documentation Status |
|----------|-----------|---------------------|
| Customers | 7 | 4/7 (57%) |
| External Accounts | 4 | 0/4 (0%) |
| Transfers | 4 | 0/4 (0%) |
| Prefunded_Accounts | 2 | 0/2 (0%) |
| Liquidation Addresses | 5 | 0/5 (0%) |
| Developers | 4 | 0/4 (0%) |
| Plaid_Exchange_Public_Token | 2 | 0/2 (0%) |
| Virtual Accounts | 5 | 0/5 (0%) |
| Static Memos | 4 | 0/4 (0%) |
| Cards | 13 | 0/13 (0%) |
| Webhooks | 7 | 0/7 (0%) |
| Lists | 2 | 0/2 (0%) |
| Bounceback Refund Policies | 4 | 0/4 (0%) |
| Wallets | 6 | 6/6 (100%) ✅ |
| Batch Settlements | 1 | 0/1 (0%) |
| Kyc Links | 2 | 0/2 (0%) |
| Exchange Rates | 1 | 0/1 (0%) |

**Overall Progress: 10/73 endpoints (13.7%)**

---

## Priority Guide

When documenting endpoints, prioritize based on Peyo mobile app usage:

### High Priority (Mobile App Currently Uses)
1. **customers** - Customer creation and KYC
2. **external accounts** - Bank account linking
3. **transfers** - Money transfers and withdrawals
4. **liquidation addresses** - Crypto wallet addresses
5. **virtual accounts** - ACH deposits
6. **cards** - Card management operations

### Medium Priority (Important for Backend)
7. **wallets** - Bridge wallet operations
8. **webhooks** - Event notifications
9. **exchange rates** - Currency conversions

### Low Priority (Admin/Configuration)
10. **developers** - Fee configuration
11. **plaid_exchange_public_token** - Plaid integration
12. **static memos** - Static memo addresses
13. **prefunded_accounts** - Prefunded account details
14. **bounceback refund policies** - Return policies
15. **batch settlements** - Batch settlement schedules
16. **kyc links** - Hosted KYC links
17. **lists** - Reference data (countries, occupation codes)

---

## Documentation Template

When creating custom docs, use this template:

```markdown
# [Endpoint Name]

## Overview
Brief description of what this endpoint does in the context of Peyo.

## Bridge API Reference
- **Official Docs:** [Link to Bridge docs]
- **Method:** GET/POST/PUT/DELETE
- **Path:** `/path/to/endpoint`

## Request

### Path Parameters
- `param1` (string, required) - Description

### Query Parameters
- `param2` (string, optional) - Description

### Body Parameters
```json
{
  "field1": "string",
  "field2": 123
}
```

## Response

### Success Response (200/201)
```json
{
  "id": "abc123",
  "status": "success"
}
```

### Error Responses
- **400 Bad Request** - Invalid parameters
- **401 Unauthorized** - Missing/invalid API key
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server error

## Peyo Implementation Notes

### Database Models Used
- `profiles`
- `kyc_profiles`
- etc.

### Related Mobile Services
- `peyo-pagos-app/app/services/serviceName.ts`

### Backend API Endpoints
- `POST /api/v1/path/to/endpoint`

### Important Considerations
- Security notes
- Rate limiting
- Special Peyo-specific logic
- Known issues or limitations

## Examples

### Example 1: Basic Usage
```bash
curl -X POST https://api.bridge.xyz/v0/endpoint \
  -H "Api-Key: YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"field": "value"}'
```

### Example 2: Peyo-Specific Use Case
Description of how Peyo uses this endpoint differently.

## See Also
- Related endpoint 1
- Related endpoint 2
```

---

**Last Updated:** 2025-10-11

