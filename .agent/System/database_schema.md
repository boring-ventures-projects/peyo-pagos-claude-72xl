# Database Schema

## Overview

**Database**: PostgreSQL 16.x (hosted on Supabase)
**ORM**: Prisma 6.16.3
**Total Models**: 36
**Prisma Output**: `dashboard-peyo-pagos/src/generated/prisma/` (gitignored)

## Connection Configuration

### Prisma Configuration

```prisma
generator client {
  provider      = "prisma-client-js"
  output        = "../src/generated/prisma"
  binaryTargets = ["native", "debian-openssl-3.0.x", "windows"]
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")      # Pooled connection (port 6543)
  directUrl = env("DIRECT_URL")        # Direct connection (port 5432)
}
```

### Environment Variables

- **DATABASE_URL**: Pooled connection via pgBouncer (port 6543) for serverless functions
- **DIRECT_URL**: Direct connection (port 5432) for migrations and schema operations

---

## Entity Relationship Overview

```
┌─────────────┐
│  profiles   │ (Central User Entity)
│  - id (PK)  │
│  - userId   │ ← Links to Supabase Auth
└──────┬──────┘
       │
       ├──────────────────────────────────────────────────┐
       │                                                   │
       ▼                                                   ▼
┌──────────────┐                                   ┌──────────────┐
│ kyc_profiles │ (1:1)                             │   wallets    │ (1:N)
│  - id (PK)   │                                   │  - id (PK)   │
│  - profile_id│                                   │  - profile_id│
└──────┬───────┘                                   └──────┬───────┘
       │                                                  │
       ▼                                                  ▼
┌──────────────┐                                   ┌──────────────┐
│  addresses   │ (1:1)                             │ transactions │ (1:N)
└──────────────┘                                   │  - wallet_id │
                                                   └──────────────┘
       │
       ├──────────────────────────────────────────┐
       │                                          │
       ▼                                          ▼
┌──────────────┐                          ┌──────────────────┐
│    cards     │ (1:N)                    │ virtual_accounts │ (1:N)
│  - id (PK)   │                          │  - id (PK)       │
│  - profile_id│                          │  - profile_id    │
└──────┬───────┘                          └──────┬───────────┘
       │                                         │
       ▼                                         ▼
┌──────────────────────┐              ┌───────────────────────────┐
│ card_balance_additions│ (1:N)       │ virtual_account_activities│ (1:N)
└──────────────────────┘              └───────────────────────────┘
```

---

## Model Categories

### 1. User & Profile Management

#### profiles
**Purpose**: Central user entity linked to Supabase Auth

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Profile UUID | Primary Key |
| userId | String | Supabase Auth UID | Unique, Indexed |
| email | String? | User email | Unique, Indexed |
| first_name | String? | First name | - |
| last_name | String? | Last name | - |
| role | UserRole | User role | Enum: USER, ADMIN, SUPERADMIN |
| status | UserStatus | Account status | Enum: active, disabled, deleted |
| user_tag | String? | Unique username/tag | Unique |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- 1:1 with `kyc_profiles`
- 1:1 with `user_preferences`
- 1:N with `wallets`, `cards`, `virtual_accounts`, `events`, `external_accounts`, `liquidation_addresses`, `deposit_qr_requests`, `qr_generation_logs`, `card_balance_additions`, `card_recharge_transactions`, `user_sessions`, `address_book`, `transfer_sync_status`

**Indexes:**
- `userId`, `email`, `role`, `status`

---

#### kyc_profiles
**Purpose**: KYC (Know Your Customer) verification data

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | KYC profile UUID | Primary Key |
| profile_id | String | Reference to profiles | Unique, FK → profiles.id |
| bridge_customer_id | String? | Bridge.xyz customer ID | Unique, Indexed |
| customer_type | CustomerType | Individual or business | Enum: individual, business |
| kyc_status | KYCStatus | Verification status | Enum (9 values), Indexed |
| email | String? | Email for KYC | Unique |
| first_name | String? | First name | - |
| last_name | String? | Last name | - |
| middle_name | String? | Middle name | - |
| birth_date | DateTime? | Date of birth | - |
| nationality | String? | Nationality code | - |
| phone | String? | Phone number | - |
| kyc_submitted_at | DateTime? | Submission timestamp | - |
| kyc_approved_at | DateTime? | Approval timestamp | - |
| kyc_rejected_at | DateTime? | Rejection timestamp | - |
| kyc_rejection_reason | String? | Rejection reason | - |
| account_purpose | AccountPurpose? | Account usage purpose | Enum (12 values) |
| employment_status | EmploymentStatus? | Employment status | Enum (6 values) |
| expected_monthly_payments_usd | ExpectedMonthlyPaymentsUSD? | Expected volume | Enum (4 ranges) |
| payin_crypto | CapabilityStatus? | Crypto deposit capability | Enum: pending, active, inactive, rejected |
| payin_fiat | CapabilityStatus? | Fiat deposit capability | - |
| payout_crypto | CapabilityStatus? | Crypto withdrawal capability | - |
| payout_fiat | CapabilityStatus? | Fiat withdrawal capability | - |
| requirements_due | String[] | Missing requirements | Array |
| future_requirements_due | String[] | Future requirements | Array |
| has_accepted_terms_of_service | Boolean? | TOS acceptance | Default: false |
| bridge_raw_request | Json? | Bridge API request | - |
| bridge_raw_response | Json? | Bridge API response | - |

**Relationships:**
- 1:1 with `profiles` (parent)
- 1:1 with `addresses`
- 1:N with `documents`, `identifying_information`, `endorsements`, `rejection_reasons`

**Indexes:**
- `bridge_customer_id`, `kyc_status`

**KYC Status Enum Values:**
- `not_started` - No KYC submission
- `incomplete` - Missing information
- `under_review` - Being reviewed
- `active` - Approved & active
- `awaiting_questionnaire` - Needs questionnaire
- `awaiting_ubo` - Awaiting UBO info (business)
- `rejected` - KYC rejected
- `paused` - Temporarily paused
- `offboarded` - Customer offboarded

---

#### addresses
**Purpose**: User residential address for KYC compliance

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Address UUID | Primary Key |
| kyc_profile_id | String | Reference to KYC profile | Unique, FK → kyc_profiles.id |
| street_line_1 | String | Street address line 1 | Required |
| street_line_2 | String? | Street address line 2 | Optional |
| city | String | City | Required |
| subdivision | String? | State/province | Optional |
| postal_code | String? | Postal/ZIP code | Optional |
| country | String | Country code (ISO) | Required |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- 1:1 with `kyc_profiles` (parent)

---

#### user_preferences
**Purpose**: User application settings and preferences

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Preference UUID | Primary Key |
| profile_id | String | Reference to profiles | Unique, FK → profiles.id |
| defaultWalletView | String | Default wallet view | Default: "consolidated" |
| preferred_language | String | Preferred language | Default: "es" |
| preferred_currency | String | Preferred currency | Default: "USD" |
| push_notifications | Boolean | Push notifications enabled | Default: true |
| email_notifications | Boolean | Email notifications enabled | Default: true |
| transaction_alerts | Boolean | Transaction alerts enabled | Default: true |
| require_pin_on_open | Boolean | Require PIN on app open | Default: false |
| session_timeout | Int | Session timeout (seconds) | Default: 300 |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- 1:1 with `profiles` (parent)

---

### 2. Financial Accounts

#### wallets
**Purpose**: Cryptocurrency wallet management

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Wallet UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| bridge_wallet_id | String | Bridge.xyz wallet ID | Unique, Indexed |
| peyo_wallet_id | String? | Custom Peyo wallet ID | Unique |
| chain | WalletChain | Blockchain network | Enum: solana, base |
| address | String | Wallet address | Indexed |
| wallet_name | String | User-defined name | Default: "Mi Billetera Principal" |
| wallet_tag | WalletTag | Wallet purpose tag | Enum: general_use, p2p |
| wallet_color | String | UI color hex | Default: "#6366F1" |
| wallet_icon | String | Icon identifier | Default: "wallet" |
| is_active | Boolean | Wallet active status | Default: true |
| is_default | Boolean | Default wallet flag | Default: false |
| display_order | Int | Sort order in UI | Default: 0 |
| last_selected_at | DateTime? | Last selection timestamp | - |
| cached_balance | Decimal | Cached balance amount | Default: 0, Precision: 20.8 |
| cached_balance_currency | String | Balance currency | Default: "USDC" |
| cached_balance_updated_at | DateTime? | Balance cache timestamp | - |
| balance_sync_status | String | Sync status | Default: "pending" |
| bridge_balance_raw | Json? | Raw Bridge balance data | - |
| bridge_tags | String[] | Bridge.xyz tags | Array |
| bridge_created_at | DateTime? | Bridge creation time | - |
| bridge_updated_at | DateTime? | Bridge update time | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- 1:N with `transactions` (3 foreign keys: wallet_id, sender_wallet_id, recipient_wallet_id)
- 1:N with `deposit_qr_requests`, `qr_generation_logs`, `liquidation_addresses`, `card_recharge_transactions`

**Indexes:**
- `profile_id`, `bridge_wallet_id`, `address`

---

#### virtual_accounts
**Purpose**: Virtual banking accounts (IBAN, ACH, etc.)

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Virtual account UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| bridge_virtual_account_id | String | Bridge.xyz account ID | Unique, Indexed |
| customer_id | String | Bridge customer ID | Indexed |
| account_type | VirtualAccountType | Account type | Enum: iban, account_number, routing_number |
| account_number | String | Account number | Indexed |
| routing_number | String? | Routing number (US) | - |
| bank_name | String | Bank name | - |
| bank_code | String? | Bank code (SWIFT, BIC) | - |
| country | String | Country code | Indexed |
| currency | String | Currency code | Default: "USD", Indexed |
| status | VirtualAccountStatus | Account status | Enum: active, inactive, suspended, closed |
| is_active | Boolean | Active flag | Default: true, Indexed |
| current_balance | Decimal | Current balance | Default: 0, Precision: 20.8 |
| available_balance | Decimal | Available balance | Default: 0, Precision: 20.8 |
| pending_balance | Decimal | Pending balance | Default: 0, Precision: 20.8 |
| description | String? | User description | - |
| tags | String[] | Custom tags | Array |
| metadata | Json? | Additional metadata | - |
| liquidation_address_id | String? | Linked liquidation address | FK → liquidation_addresses.bridge_liquidation_id |
| bridge_created_at | DateTime | Bridge creation time | - |
| bridge_updated_at | DateTime | Bridge update time | - |
| last_activity_at | DateTime? | Last activity timestamp | - |
| bridge_raw_data | Json? | Raw Bridge data | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- N:1 with `liquidation_addresses` (optional)
- 1:N with `virtual_account_activities`, `transactions`

**Indexes:**
- `profile_id`, `bridge_virtual_account_id`, `customer_id`, `account_number`, `country`, `currency`, `status`, `is_active`

---

#### cards
**Purpose**: Virtual/physical payment card management

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Card UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| moon_card_id | String | Moon API card ID | Unique, Indexed |
| pan | String | Primary account number (card number) | Sensitive |
| cvv | String | Card CVV | Sensitive |
| expiration | DateTime | Expiration date | - |
| display_expiration | String | Formatted expiration (MM/YY) | - |
| card_product_id | String | Moon card product ID | - |
| support_token | String | Support token for Moon API | - |
| balance | Decimal | Card balance | Precision: 10.2 |
| available_balance | Decimal | Available balance | Precision: 10.2 |
| frozen | Boolean | Card frozen flag | Default: false, Indexed |
| terminated | Boolean | Card terminated flag | Default: false, Indexed |
| is_active | Boolean | Card active flag | Default: true, Indexed |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- 1:N with `card_balance_additions`, `card_recharge_transactions`

**Indexes:**
- `profile_id`, `moon_card_id`, `frozen`, `terminated`, `is_active`

**Security Note**: PAN and CVV are highly sensitive and should be encrypted at rest.

---

### 3. Transactions & History

#### transactions
**Purpose**: Unified transaction ledger for all financial operations

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Transaction UUID | Primary Key |
| bridge_transaction_id | String? | Bridge.xyz transaction ID | Unique, Indexed |
| customer_id | String | Bridge customer ID | Indexed |
| wallet_id | String? | Related wallet | FK → wallets.id, Indexed |
| sender_wallet_id | String? | Sender wallet (P2P) | FK → wallets.id, Indexed |
| recipient_wallet_id | String? | Recipient wallet (P2P) | FK → wallets.id, Indexed |
| external_account_id | String? | Related external account | FK → external_accounts.id, Indexed |
| virtual_account_id | String? | Related virtual account | FK → virtual_accounts.id, Indexed |
| liquidation_address_id | String? | Related liquidation address | FK → liquidation_addresses.id, Indexed |
| type | String? | Transaction type | Indexed |
| status | String? | Transaction status | Indexed |
| state | String? | Transaction state | Indexed |
| direction | TransferDirection | Transfer direction | Enum: incoming, outgoing, internal, Indexed |
| transfer_source | TransferSource | Transaction source | Enum (5 values), Indexed |
| currency | String | Currency code | Required |
| amount | String? | Transaction amount | - |
| initial_amount | String? | Initial amount before fees | - |
| final_amount | String? | Final amount after fees | - |
| subtotal_amount | String? | Subtotal amount | - |
| developer_fee | String? | Developer fee amount | - |
| exchange_fee | String? | Exchange fee | - |
| gas_fee | String? | Gas fee (crypto) | - |
| fee_currency | String? | Fee currency | - |
| exchange_rate | String? | Exchange rate | - |
| from_address | String? | Source address | Indexed |
| to_address | String? | Destination address | Indexed |
| blockchain_tx_id | String? | Blockchain transaction hash | - |
| deposit_tx_hash | String? | Deposit transaction hash | Indexed |
| destination_tx_hash | String? | Destination transaction hash | Indexed |
| confirmation_count | Int? | Blockchain confirmations | - |
| required_confirmations | Int? | Required confirmations | - |
| source_payment_rail | String? | Source payment rail | - |
| source_currency | String? | Source currency | - |
| destination_payment_rail | String? | Destination payment rail | - |
| destination_currency | String? | Destination currency | - |
| description | String? | Transaction description | - |
| user_notes | String? | User-added notes | - |
| display_category | String? | UI category | - |
| is_favorite | Boolean | Favorite transaction flag | Default: false |
| client_reference_id | String? | Client reference ID | Indexed |
| transfer_id | String? | Transfer ID | - |
| trace_number | String? | ACH trace number | - |
| on_behalf_of | String? | On behalf of (business) | - |
| receipt_data | Json? | Receipt data | - |
| bridge_raw_data | Json? | Raw Bridge data | - |
| bridge_created_at | DateTime? | Bridge creation time | Indexed |
| bridge_updated_at | DateTime? | Bridge update time | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `wallets` (3 possible FKs: wallet_id, sender_wallet_id, recipient_wallet_id)
- N:1 with `external_accounts`, `virtual_accounts`, `liquidation_addresses` (all optional)

**Indexes:**
- 19 indexes covering all major query patterns (status, type, direction, addresses, timestamps, etc.)

**Transfer Direction Enum:**
- `incoming` - Money coming in
- `outgoing` - Money going out
- `internal` - Internal transfers

**Transfer Source Enum:**
- `bridge_transfer` - Bridge.xyz transfer
- `wallet_transaction` - Blockchain transaction
- `liquidation_drain` - Liquidation address drain
- `qr_deposit` - QR code deposit
- `card_recharge` - Card recharge transaction

---

#### card_balance_additions
**Purpose**: Track card balance top-ups from various sources

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Addition UUID | Primary Key |
| card_id | String | Reference to cards | FK → cards.id, Indexed |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| source | BalanceAdditionSource | Top-up source | Enum (7 values), Indexed |
| method | BalanceAdditionMethod | Addition method | Enum: automatic, manual, api, dashboard |
| status | BalanceAdditionStatus | Status | Enum: pending, processing, completed, failed, cancelled, Indexed |
| amount | Decimal | Top-up amount | Precision: 10.2 |
| currency | String | Currency code | Default: "USD" |
| net_amount | Decimal | Amount after fees | Precision: 10.2 |
| fee_amount | Decimal? | Fee charged | Precision: 10.2 |
| fee_currency | String? | Fee currency | Default: "USD" |
| source_transaction_id | String? | Source transaction ID | Indexed |
| source_wallet_address | String? | Source wallet address | - |
| source_chain | String? | Source blockchain | - |
| source_currency | String? | Source currency | - |
| bank_account_number | String? | Bank account (if bank transfer) | - |
| bank_name | String? | Bank name | - |
| moon_transaction_id | String? | Moon transaction ID | Indexed |
| moon_response | Json? | Raw Moon API response | - |
| balance_before | Decimal | Balance before addition | Precision: 10.2 |
| balance_after | Decimal | Balance after addition | Precision: 10.2 |
| available_balance_before | Decimal | Available balance before | Precision: 10.2 |
| available_balance_after | Decimal | Available balance after | Precision: 10.2 |
| description | String? | Description | - |
| notes | String? | Admin notes | - |
| tags | String[] | Custom tags | Array |
| error_code | String? | Error code (if failed) | - |
| error_message | String? | Error message | - |
| retry_count | Int | Retry attempts | Default: 0 |
| initiated_by | String? | User who initiated | - |
| approved_by | String? | User who approved | - |
| processed_at | DateTime? | Processing timestamp | Indexed |
| failed_at | DateTime? | Failure timestamp | - |
| createdAt | DateTime | Creation timestamp | Default: now(), Indexed |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `cards` (parent)
- N:1 with `profiles` (parent)

**Indexes:**
- `card_id`, `profile_id`, `source`, `status`, `source_transaction_id`, `moon_transaction_id`, `processed_at`, `createdAt`

**Balance Addition Source Enum:**
- `crypto_deposit` - Cryptocurrency deposit
- `bank_transfer` - Bank transfer
- `card_top_up` - Card-to-card top-up
- `refund` - Refund to card
- `adjustment` - Manual adjustment
- `bonus` - Promotional bonus
- `other` - Other sources

---

#### card_recharge_transactions
**Purpose**: Track crypto-to-card recharge transactions via Moon invoices

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Recharge UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| card_id | String | Reference to cards | FK → cards.id, Indexed |
| wallet_id | String | Reference to wallets | FK → wallets.id, Indexed |
| amount | Decimal | Recharge amount | Precision: 10.2 |
| currency | String | Currency code | Default: "USDC" |
| moon_invoice_id | String | Moon invoice ID | Unique, Indexed |
| moon_invoice_status | String? | Moon invoice status | - |
| bridge_wallet_id | String | Bridge wallet ID | - |
| bridge_transaction_id | String? | Bridge transaction ID | Indexed |
| polygon_address | String | Polygon payment address | - |
| crypto_amount_owed | String? | Crypto amount owed | - |
| crypto_amount_paid | String? | Crypto amount paid | - |
| status | CardRechargeStatus | Recharge status | Enum (6 values), Indexed |
| description | String? | Description | - |
| metadata | Json? | Additional metadata | Default: {} |
| error_code | String? | Error code (if failed) | - |
| error_message | String? | Error message | - |
| retry_count | Int | Retry attempts | Default: 0 |
| created_at | DateTime | Creation timestamp | Default: now(), Indexed |
| updated_at | DateTime | Last update timestamp | Default: now() |
| completed_at | DateTime? | Completion timestamp | - |
| expired_at | DateTime? | Expiration timestamp | - |

**Relationships:**
- N:1 with `profiles`, `cards`, `wallets` (parents)

**Indexes:**
- `profile_id`, `card_id`, `wallet_id`, `moon_invoice_id`, `bridge_transaction_id`, `status`, `created_at`

**Card Recharge Status Enum:**
- `pending_payment` - Waiting for crypto payment
- `processing` - Processing payment
- `completed` - Recharge complete
- `failed` - Recharge failed
- `expired` - Invoice expired
- `cancelled` - Cancelled by user

---

#### deposit_qr_requests
**Purpose**: QR code deposit requests for local currency (Bolivares to USD)

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Request UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| bridge_customer_id | String | Bridge customer ID | - |
| target_wallet_id | String | Target wallet | FK → wallets.id |
| qr_reference_id | String | QR reference ID | Unique, Indexed |
| amount_bs | Decimal | Amount in Bolivares | Precision: 12.2 |
| amount_usd | Decimal | Amount in USD | Precision: 12.6 |
| exchange_rate | Decimal | Exchange rate (Bs → USD) | Precision: 10.4 |
| conversion_rate | Decimal | Conversion rate | Precision: 10.6 |
| fee_amount | Decimal? | Fee amount | Precision: 12.6 |
| status | QrDepositStatus | Deposit status | Enum (7 values), Indexed |
| priority | QrPriority | Processing priority | Enum: HIGH, MEDIUM, LOW, CLEANUP |
| verification_count | Int | Verification attempts | Default: 0 |
| last_verified_at | DateTime? | Last verification time | Indexed |
| bank_name | String? | Bank name | - |
| bank_reference | String? | Bank reference number | - |
| metadata | Json? | Additional metadata | - |
| expires_at | DateTime | Expiration time | - |
| paid_at | DateTime? | Payment timestamp | - |
| created_at | DateTime | Creation timestamp | Default: now() |
| updated_at | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- N:1 with `wallets` (target_wallet_id)

**Indexes:**
- `qr_reference_id`, `profile_id + status`, `status + priority + last_verified_at`

**QR Deposit Status Enum:**
- `PENDING` - Awaiting payment
- `PAID_UNCONFIRMED` - Payment detected, not confirmed
- `TRANSFERRING` - Transferring funds
- `COMPLETED` - Deposit complete
- `FAILED` - Deposit failed
- `EXPIRED` - QR expired
- `CANCELLED` - Cancelled by user

---

#### qr_generation_logs
**Purpose**: QR code generation logs for P2P transfers

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Log UUID | Primary Key |
| user_id | String | Supabase user ID | Indexed |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| wallet_id | String | Reference to wallets | FK → wallets.id, Indexed |
| transfer_id | String? | Bridge transfer ID | Unique, Indexed |
| bridge_transfer_id | String? | Bridge transfer ID | Indexed |
| qr_alias | String | QR code alias | Unique, Indexed |
| usd_amount | Decimal | Amount in USD | Precision: 12.6 |
| bob_amount | Decimal | Amount in Bolivares | Precision: 12.2 |
| exchange_rate | Decimal | Exchange rate | Precision: 10.4 |
| wallet_address | String | Wallet address | - |
| wallet_name | String? | Wallet name | - |
| description | String? | Transfer description | - |
| qr_image_data | String? | QR code image (base64) | - |
| expiration_hours | Int | Expiration hours | Default: 24 |
| status | QrGenerationStatus | QR status | Enum: PENDING, PAID, EXPIRED, CANCELLED, ERROR, Indexed |
| metadata | Json? | Additional metadata | - |
| expires_at | DateTime | Expiration timestamp | Indexed |
| paid_at | DateTime? | Payment timestamp | - |
| cancelled_at | DateTime? | Cancellation timestamp | - |
| generated_at | DateTime | Generation timestamp | Default: now(), Indexed |
| created_at | DateTime | Creation timestamp | Default: now() |
| updated_at | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- N:1 with `wallets` (parent)

**Indexes:**
- Multiple composite indexes for efficient querying by alias, status, user, expiration

---

#### virtual_account_activities
**Purpose**: Transaction history for virtual accounts

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Activity UUID | Primary Key |
| virtual_account_id | String | Reference to virtual_accounts | FK → virtual_accounts.id, Indexed |
| bridge_activity_id | String | Bridge.xyz activity ID | Unique, Indexed |
| customer_id | String | Bridge customer ID | Indexed |
| type | VirtualAccountActivityType | Activity type | Enum: credit, debit, fee, adjustment, reversal, Indexed |
| status | VirtualAccountActivityStatus | Activity status | Enum: pending, completed, failed, cancelled, Indexed |
| amount | Decimal | Activity amount | Precision: 20.8 |
| currency | String | Currency code | Default: "USD" |
| fee | Decimal? | Fee amount | Precision: 20.8 |
| description | String? | Activity description | - |
| reference | String? | External reference | - |
| memo | String? | Payment memo | - |
| source_account | String? | Source account number | - |
| destination_account | String? | Destination account number | - |
| source_name | String? | Source account name | - |
| destination_name | String? | Destination account name | - |
| balance_before | Decimal | Balance before activity | Precision: 20.8 |
| balance_after | Decimal | Balance after activity | Precision: 20.8 |
| available_balance_before | Decimal | Available balance before | Precision: 20.8 |
| available_balance_after | Decimal | Available balance after | Precision: 20.8 |
| bridge_created_at | DateTime | Bridge creation time | Indexed |
| bridge_updated_at | DateTime | Bridge update time | - |
| processed_at | DateTime? | Processing timestamp | Indexed |
| error_code | String? | Error code (if failed) | - |
| error_message | String? | Error message | - |
| bridge_raw_data | Json? | Raw Bridge data | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `virtual_accounts` (parent)

**Indexes:**
- `virtual_account_id`, `bridge_activity_id`, `customer_id`, `type`, `status`, `bridge_created_at`, `processed_at`

---

### 4. KYC & Compliance

#### documents
**Purpose**: KYC document uploads (ID, proof of address, etc.)

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Document UUID | Primary Key |
| kyc_profile_id | String | Reference to KYC profile | FK → kyc_profiles.id, Indexed |
| purposes | DocumentPurpose[] | Document purposes | Array of enums (8 values) |
| file_url | String? | Supabase Storage URL | - |
| file_size | Int? | File size in bytes | - |
| description | String? | Document description | - |
| createdAt | DateTime | Upload timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `kyc_profiles` (parent)

**Indexes:**
- `kyc_profile_id`

**Document Purpose Enum:**
- `proof_of_address` - Utility bill, lease agreement
- `proof_of_individual_name_change` - Marriage certificate, legal name change
- `proof_of_relationship` - Family relationship proof
- `proof_of_source_of_funds` - Employment letter, pay stubs
- `proof_of_source_of_wealth` - Investment statements
- `proof_of_tax_identification` - Tax ID document
- `proof_of_account_purpose` - Business registration, etc.
- `other` - Other documents

---

#### identifying_information
**Purpose**: Government-issued ID information

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Identification UUID | Primary Key |
| kyc_profile_id | String | Reference to KYC profile | FK → kyc_profiles.id, Indexed |
| document_type | DocumentType | ID type | Enum (8 values), Indexed |
| issuing_country | String | Issuing country code | - |
| number | String? | Document number | - |
| expiration | DateTime? | Expiration date | - |
| image_front | String? | Front image URL | - |
| image_back | String? | Back image URL | - |
| description | String? | Additional description | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `kyc_profiles` (parent)

**Indexes:**
- `kyc_profile_id`, `document_type`

**Document Type Enum:**
- `passport` - International passport
- `national_id` - National ID card
- `drivers_license` - Driver's license
- `state_or_provincial_id` - State/provincial ID
- `permanent_residency_id` - Permanent resident card
- `military_id` - Military ID
- `matriculate_id` - Matricula consular
- `visa` - Visa document

---

#### endorsements
**Purpose**: Account endorsements for specific payment rails

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Endorsement UUID | Primary Key |
| kyc_profile_id | String | Reference to KYC profile | FK → kyc_profiles.id, Indexed |
| endorsement_type | EndorsementType | Endorsement type | Enum: base, sepa, spei, Indexed |
| status | EndorsementStatus | Endorsement status | Enum: incomplete, approved, revoked |
| requirements | Json? | Required documents/info | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `kyc_profiles` (parent)

**Indexes:**
- `kyc_profile_id`, `endorsement_type`

**Endorsement Type Enum:**
- `base` - Base account endorsement
- `sepa` - SEPA transfer endorsement (Europe)
- `spei` - SPEI transfer endorsement (Mexico)

---

#### rejection_reasons
**Purpose**: KYC rejection reasons

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Reason UUID | Primary Key |
| kyc_profile_id | String | Reference to KYC profile | FK → kyc_profiles.id, Indexed |
| reason | String | User-facing reason | - |
| developer_reason | String | Technical reason | - |
| bridge_created_at | DateTime? | Bridge creation time | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `kyc_profiles` (parent)

**Indexes:**
- `kyc_profile_id`

---

### 5. External Integrations

#### external_accounts
**Purpose**: Linked external bank accounts for withdrawals

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Account UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| customer_id | String | Bridge customer ID | Indexed |
| bridge_external_account_id | String | Bridge account ID | Unique, Indexed |
| account_type | ExternalAccountType | Account type | Enum: us, iban, swift, clabe, sepa, Indexed |
| currency | String | Currency code | Default: "USD" |
| bank_name | String? | Bank name | - |
| account_owner_name | String? | Account owner name | - |
| account_owner_type | CustomerType? | Owner type | Enum: individual, business |
| first_name | String? | Owner first name | - |
| last_name | String? | Owner last name | - |
| business_name | String? | Business name | - |
| last_4 | String? | Last 4 digits | - |
| routing_number | String? | US routing number | - |
| checking_or_savings | CheckingOrSavings? | Account type (US) | Enum: checking, savings |
| iban | String? | IBAN (Europe) | - |
| bic | String? | BIC/SWIFT (Europe) | - |
| iban_country | String? | IBAN country | - |
| swift_account_number | String? | SWIFT account number | - |
| swift_bic | String? | SWIFT BIC | - |
| swift_country | String? | SWIFT country | - |
| clabe_number | String? | CLABE (Mexico) | - |
| street_line_1 | String? | Address line 1 | - |
| street_line_2 | String? | Address line 2 | - |
| city | String? | City | - |
| state | String? | State/province | - |
| postal_code | String? | Postal code | - |
| country | String? | Country code | - |
| active | Boolean | Account active flag | Default: true, Indexed |
| beneficiary_address_valid | Boolean? | Address validated | Default: false |
| bridge_created_at | DateTime? | Bridge creation time | - |
| bridge_updated_at | DateTime? | Bridge update time | - |
| bridge_raw_data | Json? | Raw Bridge data | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- 1:N with `transactions`

**Indexes:**
- `profile_id`, `customer_id`, `bridge_external_account_id`, `account_type`, `active`

---

#### liquidation_addresses
**Purpose**: Crypto deposit addresses that auto-convert to fiat

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Address UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| bridge_liquidation_id | String | Bridge liquidation ID | Unique, Indexed |
| customer_id | String | Bridge customer ID | Indexed |
| wallet_id | String? | Related wallet | FK → wallets.id |
| chain | String | Blockchain network | Indexed |
| address | String | Crypto address | - |
| currency | String | Crypto currency | - |
| blockchain_memo | String? | Blockchain memo/tag | - |
| destination_payment_rail | String | Destination rail | - |
| destination_currency | String | Destination currency | - |
| destination_address | String | Destination account | - |
| state | String | Liquidation state | Default: "active", Indexed |
| bridge_created_at | DateTime | Bridge creation time | - |
| bridge_updated_at | DateTime | Bridge update time | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- N:1 with `wallets` (optional)
- 1:N with `liquidation_drains`, `transactions`, `virtual_accounts`

**Indexes:**
- `profile_id`, `bridge_liquidation_id`, `customer_id`, `chain`, `state`

---

#### liquidation_drains
**Purpose**: Liquidation address withdrawal transactions

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Drain UUID | Primary Key |
| bridge_drain_id | String | Bridge drain ID | Unique, Indexed |
| liquidation_address_id | String | Reference to liquidation address | FK → liquidation_addresses.bridge_liquidation_id, Indexed |
| customer_id | String | Bridge customer ID | Indexed |
| amount | String | Withdrawal amount | - |
| currency | String | Currency code | - |
| destination_address | String | Destination address | - |
| destination_payment_rail | String? | Destination payment rail | - |
| destination_currency | String? | Destination currency | - |
| chain | String | Blockchain network | - |
| transaction_hash | String? | Blockchain transaction hash | - |
| state | String | Drain state | Indexed |
| fee_amount | String? | Fee amount | - |
| fee_currency | String? | Fee currency | - |
| bridge_created_at | DateTime | Bridge creation time | Indexed |
| bridge_updated_at | DateTime | Bridge update time | - |
| bridge_raw_data | Json? | Raw Bridge data | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `liquidation_addresses` (parent)

**Indexes:**
- `bridge_drain_id`, `liquidation_address_id`, `customer_id`, `state`, `bridge_created_at`

---

#### bridge_webhook_logs
**Purpose**: Bridge.xyz webhook event logs

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Log UUID | Primary Key |
| event_type | String | Webhook event type | Indexed |
| event_id | String | Bridge event ID | Unique |
| customer_id | String? | Bridge customer ID | Indexed |
| payload | Json | Webhook payload | - |
| status | String | Processing status | Default: "pending", Indexed |
| processed_at | DateTime? | Processing timestamp | - |
| error_message | String? | Error message (if failed) | - |
| createdAt | DateTime | Creation timestamp | Default: now() |

**Indexes:**
- `event_type`, `customer_id`, `status`

---

### 6. System Configuration

#### system_configs
**Purpose**: Dynamic system configuration

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Config UUID | Primary Key |
| key | String | Config key | Unique, Indexed |
| name | String | Display name | - |
| description | String? | Description | - |
| type | ConfigType | Config type | Enum: FEE, LIMIT, FEATURE_FLAG, INTEGRATION_SETTING, Indexed |
| status | ConfigStatus | Config status | Enum: active, inactive, deprecated, Indexed |
| value | Json | Current value | - |
| defaultValue | Json? | Default value | - |
| minValue | Json? | Minimum value (numeric) | - |
| maxValue | Json? | Maximum value (numeric) | - |
| allowedValues | Json? | Allowed values (enum) | - |
| validationRule | String? | Validation rule | - |
| category | String? | Config category | Indexed |
| tags | String[] | Custom tags | Array |
| last_modified_by | String? | Last modifier user ID | - |
| last_modified_at | DateTime? | Last modification time | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- 1:N with `system_config_history`, `events`

**Indexes:**
- `key`, `type`, `status`, `category`

---

#### system_config_history
**Purpose**: Audit trail for system config changes

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | History UUID | Primary Key |
| config_id | String | Reference to system_configs | FK → system_configs.id, Indexed |
| old_value | Json? | Previous value | - |
| new_value | Json | New value | - |
| change_reason | String? | Reason for change | - |
| modified_by | String | User who modified | - |
| modified_at | DateTime | Modification timestamp | Default: now(), Indexed |
| createdAt | DateTime | Creation timestamp | Default: now() |

**Relationships:**
- N:1 with `system_configs` (parent)

**Indexes:**
- `config_id`, `modified_at`

---

#### fee_configs
**Purpose**: Fee configuration for various operations

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Fee config UUID | Primary Key |
| fee_type | FeeType | Fee type | Enum (5 values), Indexed |
| name | String | Fee name | - |
| description | String? | Fee description | - |
| amount | Decimal | Fee amount | Precision: 10.4 |
| currency | String | Currency code | Default: "USD" |
| fee_structure | String | Fee structure | Default: "percentage" |
| min_amount | Decimal? | Minimum fee | Precision: 10.2 |
| max_amount | Decimal? | Maximum fee | Precision: 10.2 |
| is_active | Boolean | Fee active flag | Default: true, Indexed |
| applies_to | String[] | Applies to (user roles) | Array |
| excluded_from | String[] | Excluded from (user roles) | Array |
| category | String? | Fee category | Indexed |
| tags | String[] | Custom tags | Array |
| last_modified_by | String? | Last modifier user ID | - |
| last_modified_at | DateTime? | Last modification time | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- 1:N with `fee_config_history`, `events`

**Indexes:**
- `fee_type`, `is_active`, `category`

**Fee Type Enum:**
- `DEVELOPER_FEE` - Developer/platform fee
- `CREDIT_CARD_EMISSION_FEE` - Card issuance fee
- `TRANSACTION_FEE` - Per-transaction fee
- `WITHDRAWAL_FEE` - Withdrawal fee
- `DEPOSIT_FEE` - Deposit fee

---

#### fee_config_history
**Purpose**: Audit trail for fee config changes

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | History UUID | Primary Key |
| fee_id | String | Reference to fee_configs | FK → fee_configs.id, Indexed |
| old_amount | Decimal? | Previous amount | Precision: 10.4 |
| new_amount | Decimal | New amount | Precision: 10.4 |
| old_currency | String? | Previous currency | - |
| new_currency | String | New currency | - |
| change_reason | String? | Reason for change | - |
| modified_by | String | User who modified | - |
| modified_at | DateTime | Modification timestamp | Default: now(), Indexed |
| createdAt | DateTime | Creation timestamp | Default: now() |

**Relationships:**
- N:1 with `fee_configs` (parent)

**Indexes:**
- `fee_id`, `modified_at`

---

#### crypto_deposit_configs
**Purpose**: Crypto deposit configuration per chain

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Config UUID | Primary Key |
| chain_id | String | Blockchain chain ID | Unique, Indexed |
| chain_name | String | Chain name | - |
| display_name | String | Display name | - |
| is_enabled | Boolean | Chain enabled flag | Default: true, Indexed |
| deposit_instructions | String | Deposit instructions | - |
| minimum_amount | Decimal? | Minimum deposit | Precision: 20.8 |
| maximum_amount | Decimal? | Maximum deposit | Precision: 20.8 |
| network_fee | Decimal? | Network fee estimate | Precision: 20.8 |
| processing_time | String | Expected processing time | - |
| risk_level | RiskLevel | Risk assessment | Enum: low, medium, high, Indexed |
| icon_url | String? | Chain icon URL | - |
| explorer_url | String? | Block explorer URL | - |
| supported_tokens | Json | Supported token list | Default: [] |
| last_modified_by | String? | Last modifier user ID | - |
| last_modified_at | DateTime? | Last modification time | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- 1:N with `crypto_deposit_history`

**Indexes:**
- `chain_id`, `is_enabled`, `risk_level`

---

#### crypto_deposit_history
**Purpose**: Audit trail for crypto deposit config changes

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | History UUID | Primary Key |
| config_id | String | Reference to crypto_deposit_configs | FK → crypto_deposit_configs.id, Indexed |
| change_type | String | Type of change | Indexed |
| old_values | Json? | Previous values | - |
| new_values | Json | New values | - |
| change_reason | String? | Reason for change | - |
| modified_by | String | User who modified | - |
| modified_at | DateTime | Modification timestamp | Default: now(), Indexed |
| createdAt | DateTime | Creation timestamp | Default: now() |

**Relationships:**
- N:1 with `crypto_deposit_configs` (parent)

**Indexes:**
- `config_id`, `change_type`, `modified_at`

---

### 7. User Data & Analytics

#### address_book
**Purpose**: Saved cryptocurrency addresses

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Entry UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| name | String | Contact name | - |
| address | String | Crypto address | - |
| network | AddressBookNetwork | Blockchain network | Enum: stellar, polygon, ethereum, arbitrum, base, Indexed |
| memo | String? | Blockchain memo/tag | - |
| tag | String? | User tag | - |
| description | String? | Description | - |
| address_type | AddressBookAddressType | Address type | Enum: external, internal, exchange, contract |
| is_favorite | Boolean | Favorite flag | Default: false, Indexed |
| is_verified | Boolean | Verified flag | Default: false |
| verified_at | DateTime? | Verification timestamp | - |
| usage_count | Int | Number of times used | Default: 0 |
| last_used_at | DateTime? | Last usage timestamp | Indexed |
| metadata | Json? | Additional metadata | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)

**Indexes:**
- `profile_id`, `network`, `is_favorite`, `last_used_at`
- Unique constraint on `profile_id + address + network`

---

#### user_sessions
**Purpose**: Active user sessions for multi-device management

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Session UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| session_token | String | Session token | Unique, Indexed |
| device_id | String | Device identifier | - |
| device_type | String | Device type | - |
| is_active | Boolean | Session active flag | Default: true |
| last_activity | DateTime | Last activity timestamp | - |
| expires_at | DateTime | Expiration timestamp | - |
| createdAt | DateTime | Creation timestamp | Default: now() |

**Relationships:**
- N:1 with `profiles` (parent)

**Indexes:**
- `profile_id`, `session_token`

---

#### events
**Purpose**: System-wide event log

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Event UUID | Primary Key |
| type | EventType | Event type | Enum (10 values), Indexed |
| module | EventModule | Module name | Enum: AUTH, KYC, PROFILE, WALLET, SYSTEM_CONFIG, Indexed |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| description | String? | Event description | - |
| metadata | Json? | Event metadata | - |
| fee_config_id | String? | Related fee config | FK → fee_configs.id, Indexed |
| system_config_id | String? | Related system config | FK → system_configs.id, Indexed |
| createdAt | DateTime | Event timestamp | Default: now(), Indexed |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)
- N:1 with `fee_configs`, `system_configs` (optional)

**Indexes:**
- `type`, `module`, `profile_id`, `fee_config_id`, `system_config_id`, `createdAt`

**Event Type Enum:**
- `USER_SIGNED_UP` - New user registration
- `USER_SUBMITTED_KYC` - KYC submission
- `USER_KYC_UNDER_VERIFICATION` - KYC under review
- `USER_KYC_APPROVED` - KYC approved
- `USER_KYC_REJECTED` - KYC rejected
- `USER_WALLET_CREATED` - Wallet created
- `USER_CARD_CREATED` - Card created
- `SYSTEM_CONFIG_CREATED` - Config created
- `SYSTEM_CONFIG_UPDATED` - Config updated
- `SYSTEM_CONFIG_DELETED` - Config deleted

---

#### qr_analytics
**Purpose**: Daily QR payment analytics

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Analytics UUID | Primary Key |
| date | DateTime | Analytics date | Unique, @db.Date |
| total_generated | Int | Total QRs generated | Default: 0 |
| total_paid | Int | Total QRs paid | Default: 0 |
| unique_users | Int? | Unique users | Default: 0 |
| total_amount_bs | Decimal? | Total Bolivares | Precision: 15.2 |
| total_amount_usd | Decimal? | Total USD | Precision: 15.6 |
| avg_amount_usd | Decimal? | Average USD amount | Precision: 10.6 |
| avg_payment_time_min | Int? | Average payment time (minutes) | - |
| success_rate | Decimal? | Success rate (0-1) | Precision: 5.4 |
| api_calls_count | Int | Total API calls | Default: 0 |
| avg_response_time_ms | Int? | Average response time (ms) | - |
| created_at | DateTime | Creation timestamp | Default: now() |
| updated_at | DateTime | Last update timestamp | - |

**Indexes:**
- `date` (unique)

---

#### qr_system_config
**Purpose**: QR system configuration key-value store

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| key | String | Config key | Primary Key |
| value | String | Config value | - |
| description | String? | Description | - |
| updated_at | DateTime? | Last update timestamp | Default: now() |

---

#### registration_drafts
**Purpose**: Incomplete user registrations (KYC drafts)

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Draft UUID | Primary Key |
| user_id | String | Supabase user ID | Unique |
| form_data | Json | Draft form data | - |
| files | Json | Uploaded files | Default: {} |
| current_step | Int | Current step number | Default: 1 |
| created_at | DateTime | Creation timestamp | Default: now() |
| updated_at | DateTime | Last update timestamp | - |

---

#### transfer_sync_status
**Purpose**: Transfer synchronization status tracking

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Sync status UUID | Primary Key |
| profile_id | String | Reference to profiles | FK → profiles.id, Indexed |
| source_type | TransferSyncSource | Source type | Enum: bridge_transfer, wallet_transaction, liquidation_drain, Indexed |
| source_id | String | Source identifier | - |
| last_sync_at | DateTime | Last sync timestamp | Indexed |
| last_sync_count | Int | Items synced | Default: 0 |
| sync_status | String | Sync status | Default: "success", Indexed |
| error_message | String? | Error message (if failed) | - |
| next_page_token | String? | Pagination token | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Relationships:**
- N:1 with `profiles` (parent)

**Indexes:**
- `profile_id`, `source_type`, `sync_status`, `last_sync_at`
- Unique constraint on `profile_id + source_type + source_id`

---

#### transaction_syncs
**Purpose**: Transaction synchronization status per wallet

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Sync UUID | Primary Key |
| wallet_id | String | Wallet identifier | Indexed |
| last_sync_at | DateTime | Last sync timestamp | Indexed |
| last_sync_transaction_count | Int | Transactions synced | Default: 0 |
| new_transactions_found | Int | New transactions | Default: 0 |
| sync_status | String | Sync status | Default: "success" |
| error_message | String? | Error message (if failed) | - |
| last_processed_bridge_created_at | DateTime? | Last processed timestamp | - |
| createdAt | DateTime | Creation timestamp | Default: now() |
| updatedAt | DateTime | Last update timestamp | - |

**Indexes:**
- `wallet_id`, `last_sync_at`

---

#### system_logs
**Purpose**: General system logs

| Field | Type | Description | Constraints |
|-------|------|-------------|-------------|
| id | String | Log UUID | Primary Key |
| event_type | String | Event type | - |
| event_data | Json? | Event data | - |
| created_at | DateTime? | Creation timestamp | Default: now() |

---

## Key Enums & Types

### User Roles
- `USER` - Regular user
- `ADMIN` - Administrator
- `SUPERADMIN` - Super administrator

### User Status
- `active` - Active account
- `disabled` - Temporarily disabled
- `deleted` - Soft deleted

### Wallet Chain
- `solana` - Solana blockchain
- `base` - Base (Ethereum L2)

### Wallet Tag
- `general_use` - General purpose wallet
- `p2p` - Peer-to-peer wallet

### Risk Level
- `low` - Low risk
- `medium` - Medium risk
- `high` - High risk

---

## Migration Strategy

### Creating Migrations

```bash
cd dashboard-peyo-pagos

# Create new migration
npx prisma migrate dev --name description_of_change

# Apply migrations (production)
npx prisma migrate deploy

# Regenerate Prisma Client
npx prisma generate
```

### Schema Modifications

1. Edit `dashboard-peyo-pagos/prisma/schema.prisma`
2. Run `npx prisma migrate dev` to create migration
3. Run `npx prisma generate` to regenerate client
4. Update mobile app types: `cd ../peyo-pagos-app && npx prisma generate`

### Connection URLs

- **Development**: Use `DATABASE_URL` (pooled)
- **Migrations**: Use `DIRECT_URL` (direct connection)
- **Production**: Use `DATABASE_URL` (pooled via pgBouncer)

---

## Related Documentation

- **Project Architecture**: [project_architecture.md](./project_architecture.md) - System overview & tech stack
- **API Endpoints**: [dashboard-peyo-pagos/docs/api/v1/] - Endpoint documentation
- **Prisma Documentation**: https://www.prisma.io/docs
