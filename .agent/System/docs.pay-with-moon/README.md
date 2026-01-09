# Moon Pay API V1 Documentation

This directory contains fetched documentation for the Moon Pay V1 API.

## 📚 Quick Access

### 🎴 Cards API

#### User-Facing Endpoints
- [Get All Cards](cards/get_v1-api-gateway-card.md) - `GET /v1/api-gateway/card`
- [Create a Card](cards/post_v1-api-gateway-card-card-product-id.md) - `POST /v1/api-gateway/card/:cardProductId`
- [Get Card by ID](cards/get_v1-api-gateway-card-card-id.md) - `GET /v1/api-gateway/card/:cardId`
- [Add Balance to Card](cards/post_v1-api-gateway-card-card-id-add-balance.md) - `POST /v1/api-gateway/card/:cardId/add-balance`
- [Get Card Transactions](cards/get_v1-api-gateway-card-card-id-transactions.md) - `GET /v1/api-gateway/card/:cardId/transactions`
- [Get Card Products](cards/get_v1-api-gateway-card-card-products.md) - `GET /v1/api-gateway/card/card-products`
- [Activate Card](cards/post_v1-api-gateway-card-card-id-activate-1.md) - `POST /v1/api-gateway/card/:cardId/activate`

#### ⚠️ Admin-Only Endpoints
- [Freeze Card](cards/patch_v1-api-gateway-card-card-id-freeze.md) - `PATCH /v1/api-gateway/card/:cardId/freeze`  
  **⚠️ DO NOT EXPOSE TO END USERS** - Admin/Internal functionality only

### 🧾 Invoices API (On-Chain)
- [Get All Invoices](invoices/get_v1-api-gateway-onchain-invoice.md) - `GET /v1/api-gateway/onchain/invoice`
- [Create an Invoice](invoices/post_v1-api-gateway-onchain-invoice.md) - `POST /v1/api-gateway/onchain/invoice`

### 💰 Moon Reserve API
- [Get Moon Reserve Balance](moon-reserve/get_v1-api-gateway-moon-reserve.md) - `GET /v1/api-gateway/moon-reserve`

---

## 🔄 Updating Documentation

To fetch new endpoints or update existing ones:

1. Edit `moon-api-endpoints.json` to add/modify endpoints
2. Run the fetch script:
   ```bash
   node fetch-moon-docs.js
   ```

The script will:
- ✅ Skip files that already exist
- ✅ Download new documentation
- ✅ Create error files for failed fetches
- ✅ Generate a detailed log

---

## 📊 Current Status

**Last Fetch:** October 12, 2025  
**API Version:** V1  
**Success Rate:** 100% (11/11 endpoints)  
**Coverage:** Complete for Cards, Invoices, and Moon Reserve APIs

See [FETCH_REPORT.md](FETCH_REPORT.md) for detailed information.

---

## ⚠️ Important Security Note

The **Freeze Card** endpoint should **NOT** be exposed to end users. This is an admin/internal-only function used for:
- Compliance requirements
- Fraud prevention
- Dispute resolution
- Administrative actions

Only expose this endpoint in admin dashboards with proper elevated permissions.

---

## 💡 Typical User Flow

### Creating and Using a Card:

1. **Get Card Products** → See available card types
2. **Create Card** → User creates a card from a product
3. **Activate Card** → Activate the newly created card
4. **Add Balance** → Fund the card
5. **View Card** → Check balance and details
6. **View Transactions** → See spending history

### Making Crypto Payments:

1. **Create Invoice** → Generate on-chain payment request
2. **Get Invoice** → Check payment status

---

## 🔗 Official Documentation

- **Main Docs:** https://docs.paywithmoon.com/
- **V1 API Reference:** https://docs.paywithmoon.com/reference (V1 endpoints)

---

## 📋 Endpoint Count by Category

| Category | Count | Status |
|----------|-------|--------|
| Cards | 8 | 🟢 Complete |
| Invoices | 2 | 🟢 Complete |
| Moon Reserve | 1 | 🟢 Complete |
| **Total** | **11** | **🟢 100%** |

