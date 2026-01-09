# Test Users for Backend Validation

**Environment:** Production Bridge + Development Supabase
**Date:** 2025-10-13

---

## 🔐 Test Users

### User 1: Transfer Sender (with balance)

**Profile:**
```json
{
  "id": "9351c9e8-1b41-486b-8451-00a6744160b8",
  "userId": "9351c9e8-1b41-486b-8451-00a6744160b8",
  "email": "MIGUEL.LUIZAGABOL@GMAIL.COM",
  "first_name": "Miguel",
  "last_name": "Luizaga",
  "status": "active",
  "user_tag": "miguel",
  "createdAt": "2025-08-14T16:18:58.000Z"
}
```

**Wallet Balance:**
- 11.95 USDC (confirmed on production)

**Use Cases:**
- ✅ Send transfers
- ✅ Test wallet operations
- ✅ Test card top-ups
- ✅ Test external account withdrawals

---

### User 2: Transfer Receiver

**Profile:**
```json
{
  "id": "c54f6b90-a4fb-4b7b-a218-700088d82ec0",
  "userId": "c54f6b90-a4fb-4b7b-a218-700088d82ec0",
  "email": "alezambrana98@gmail.com",
  "first_name": "Alejandro",
  "last_name": "Zambrana",
  "status": "active",
  "user_tag": "PY498016",
  "createdAt": "2025-07-23T22:00:53.415Z"
}
```

**Wallet Balance:**
- To be verified

**Use Cases:**
- ✅ Receive transfers
- ✅ Test transaction history
- ✅ Test wallet balance queries

---

## 🧪 Test Scenarios

### Scenario 1: Complete User Onboarding
1. Register new user (generate unique email)
2. Login with credentials
3. Complete KYC steps 1-7
4. Submit to Bridge (create customer)
5. Create first wallet
6. Create first card
7. Create virtual accounts (USA, MXN, EUR)

### Scenario 2: Transfer Flow
1. Login as Miguel (sender)
2. Get wallet balance
3. Initiate transfer to Alejandro
4. Verify transfer status
5. Login as Alejandro (receiver)
6. Verify received funds
7. Check transaction history

### Scenario 3: Card Operations
1. Login as Miguel
2. Create virtual card
3. Top up card from wallet
4. Check card balance
5. Get card transactions
6. Freeze/unfreeze card

### Scenario 4: Virtual Accounts
1. Login as user
2. Create virtual account (USD)
3. Create virtual account (MXN)
4. Create virtual account (EUR)
5. Get all virtual accounts
6. Get account transactions

### Scenario 5: External Accounts
1. Login as user
2. Link external bank account
3. Verify with micro-deposits
4. Execute withdrawal
5. Delete external account

---

## ⚠️ Important Notes

### Bridge API Configuration
- **Environment:** Production (not sandbox)
- **Reason:** Sandbox doesn't support wallet creation, ToS links, and other critical features
- **Risk Mitigation:** Using real users with small balances only

### Supabase Configuration
- **Environment:** Development database
- **Reason:** Safe to test without affecting production users
- **Database:** Separate from production

### Security Considerations
- ✅ Never commit real passwords or API keys
- ✅ Use test users with minimal balance
- ✅ Monitor all test transactions
- ✅ Document all operations for audit trail

### Test Data Management
- **Generate unique emails** for new registrations (use timestamp)
- **Clean up test data** after validation (optional)
- **Track Bridge customer IDs** created during testing

---

## 📊 Test User Allocation

| Category | Primary User | Secondary User | Notes |
|----------|-------------|----------------|-------|
| Utility | None | None | Public endpoint |
| Auth | New (generated) | - | Register new test users |
| KYC | New (generated) | - | Complete KYC flow |
| Bridge Customers | New (generated) | - | Create Bridge customers |
| Wallets | Miguel | Alejandro | Get/create wallets |
| Cards | Miguel | - | Card operations |
| Virtual Accounts | Miguel | - | Create accounts |
| External Accounts | Miguel | - | Link bank accounts |
| Transfers | Miguel (sender) | Alejandro (receiver) | Send/receive USDC |
| User Profile | Miguel | New (generated) | Profile CRUD |
| Admin | Admin user | Miguel | Admin operations |

---

## 🔑 Credentials Storage

**DO NOT STORE PASSWORDS IN THIS FILE**

Credentials should be:
- Stored in `.env` file (gitignored)
- Provided via environment variables
- Generated dynamically for test users

For test scripts, use:
```javascript
const TEST_USERS = {
  sender: {
    email: process.env.TEST_SENDER_EMAIL,
    password: process.env.TEST_SENDER_PASSWORD,
  },
  receiver: {
    email: process.env.TEST_RECEIVER_EMAIL,
    password: process.env.TEST_RECEIVER_PASSWORD,
  },
};
```

---

## 📝 Test Execution Log

Track all test executions with timestamps:

| Date | Category | User | Result | Notes |
|------|----------|------|--------|-------|
| - | - | - | - | - |

---

**Last Updated:** 2025-10-13
**Security Level:** Test Environment (Development Supabase + Production Bridge with test users)
