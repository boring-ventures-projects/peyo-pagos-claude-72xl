# KYC Flow Analysis - Peyo Pagos

**Generated:** 2025-10-10
**Source:** peyo-diagram-kyc.txt (Excalidraw diagram)
**Priority:** P0 (Critical - Core User Onboarding)
**Status:** Analysis Complete - Implementation Required

---

## Executive Summary

The KYC (Know Your Customer) flow is the **core onboarding process** for Peyo Pagos users. This document analyzes the complete KYC flow based on the official diagram and provides comprehensive endpoint specifications for backend implementation.

### Key Insights from Diagram

1. **Multi-Step KYC Process** - Users complete KYC in multiple steps, with progress saved after each step
2. **Bridge.xyz Integration** - Final KYC data is submitted to Bridge.xyz after all steps are complete
3. **Supabase Storage** - Images (ID documents, selfies) are uploaded directly to Supabase Storage
4. **Unified Endpoints** - Both mobile and web dashboard use the same `/users` endpoints
5. **Step-Based Tracking** - KYC profile includes a `step` property to track progress

---

## Architecture Overview

```
User (Mobile/Web)
    ↓
    ├─→ POST /users/kyc/progress          # Create initial KYC profile (after auth)
    ├─→ PUT /users/kyc/progress/{id}      # Update progress on each step completion
    ├─→ POST /users/{id}                  # Submit complete KYC to Bridge.xyz (final step)
    ├─→ GET /users/{id}                   # Get user + KYC status (mobile re-entry)
    └─→ GET /users/                       # Get all users (dashboard, paginated)
         ↓
Backend (Next.js API)
    ↓
    ├─→ Supabase (Database + Storage)    # Store KYC data + documents
    └─→ Bridge.xyz API                    # Submit customer for compliance
```

---

## Required Endpoints

### 1. POST /users/kyc/progress
**Purpose:** Create initial KYC profile and link to Supabase Auth user

**When Called:**
- Immediately after creating Supabase Auth user during registration
- Links auth user with their KYC profile

**Request:**
```json
{
  "userId": "uuid",           // Supabase auth.users.id
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phone": "string?",
  "step": 0                   // Initial step
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "userId": "uuid",
    "step": 0,
    "status": "not_started",
    "createdAt": "timestamp"
  }
}
```

**Database Operations:**
1. Create record in `kyc_profiles` table
2. Link to `profiles.id` (user profile)
3. Initialize `step = 0` and `kyc_status = 'not_started'`

**Validations:**
- User must exist in auth.users
- User cannot have existing KYC profile (prevent duplicates)
- Email must be unique

---

### 2. PUT /users/kyc/progress/{id}
**Purpose:** Update KYC progress after completing each step

**When Called:**
- After user completes a KYC step (personal info, address, ID upload, selfie, etc.)
- Stores incremental progress
- Updates `step` counter

**Request:**
```json
{
  "step": 1,                           // Current step number (1-7)
  "data": {
    // Step-specific data
    // Step 1: Personal Info
    "dateOfBirth": "1990-01-15",
    "nationality": "BO",
    "gender": "male",

    // Step 2: Address
    "addressLine1": "Av. Arce 123",
    "city": "La Paz",
    "state": "La Paz",
    "postalCode": "00000",
    "country": "BO",

    // Step 3: ID Document
    "idType": "CI",                    // CI, Passport, Driver's License
    "idNumber": "12345678",
    "idIssuedDate": "2020-01-01",
    "idExpirationDate": "2030-01-01",
    "idFrontImageUrl": "supabase://storage/documents/front.jpg",  // Reference to Supabase Storage
    "idBackImageUrl": "supabase://storage/documents/back.jpg",

    // Step 4: Selfie
    "selfieImageUrl": "supabase://storage/documents/selfie.jpg",

    // Step 5: Economic Activity
    "occupation": "Software Engineer",
    "employer": "Tech Company",
    "monthlyIncome": 5000,
    "sourceOfFunds": "employment",

    // Step 6: Tax Info
    "taxId": "NIT-12345678",
    "taxCountry": "BO",

    // Step 7: Terms & Conditions
    "acceptedTerms": true,
    "acceptedPrivacyPolicy": true,
    "acceptedDate": "2025-10-10T12:00:00Z"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "userId": "uuid",
    "step": 1,
    "status": "in_progress",      // not_started → in_progress → under_review → active/rejected
    "completedSteps": [1],
    "updatedAt": "timestamp"
  }
}
```

**Business Logic:**
1. Validate step number (must be sequential, can't skip steps)
2. Store step-specific data in appropriate tables:
   - Personal info → `kyc_profiles`
   - Address → `addresses`
   - ID documents → `kyc_identifying_info`
   - Economic activity → `kyc_profiles.economic_activity`
3. Update `kyc_profiles.step` to current step
4. If `step === 7` (final step), set `kyc_status = 'under_review'`
5. Image references are just URLs - actual uploads happen via Supabase SDK

**Validations:**
- User must own this KYC profile
- Step must be current step + 1 (prevent skipping)
- Image URLs must be valid Supabase Storage paths
- Date formats must be ISO 8601
- Tax ID must be valid for country

---

### 3. POST /users/{id}
**Purpose:** Submit complete KYC profile to Bridge.xyz (final step)

**When Called:**
- After user completes all KYC steps
- Backend validates completeness and submits to Bridge.xyz

**Request:**
```json
{
  "submitToBridge": true
}
```

**Backend Operations:**
```typescript
// 1. Fetch complete KYC profile from Supabase
const kycProfile = await prisma.kyc_profiles.findUnique({
  where: { userId: params.id },
  include: {
    profile: true,
    address: true,
    identifyingInfo: true,
    documents: true
  }
});

// 2. Fetch images from Supabase Storage
const idFrontImage = await supabase.storage
  .from('documents')
  .download(kycProfile.identifyingInfo.idFrontImageUrl);

const idBackImage = await supabase.storage
  .from('documents')
  .download(kycProfile.identifyingInfo.idBackImageUrl);

const selfieImage = await supabase.storage
  .from('documents')
  .download(kycProfile.documents.selfieImageUrl);

// 3. Format request for Bridge.xyz
const bridgePayload = {
  type: "individual",
  email: kycProfile.profile.email,
  first_name: kycProfile.profile.firstName,
  last_name: kycProfile.profile.lastName,
  date_of_birth: kycProfile.dateOfBirth,
  address: {
    street_line_1: kycProfile.address.addressLine1,
    city: kycProfile.address.city,
    state: kycProfile.address.state,
    postal_code: kycProfile.address.postalCode,
    country: kycProfile.address.country
  },
  kyc_documents: [
    {
      type: "government_id",
      front_image: idFrontImage,      // Base64 or file upload
      back_image: idBackImage
    },
    {
      type: "selfie",
      image: selfieImage
    }
  ],
  // ... additional Bridge.xyz required fields
};

// 4. Submit to Bridge.xyz
const bridgeResponse = await bridgeClient.post('/v0/customers', bridgePayload);

// 5. Store Bridge customer ID and sync status
await prisma.kyc_profiles.update({
  where: { userId: params.id },
  data: {
    bridgeCustomerId: bridgeResponse.id,
    bridgeStatus: bridgeResponse.kyc_status,
    kyc_status: 'under_review',
    submittedAt: new Date()
  }
});
```

**Response:**
```json
{
  "success": true,
  "data": {
    "userId": "uuid",
    "bridgeCustomerId": "cus_xxxxx",
    "status": "under_review",
    "submittedAt": "2025-10-10T12:00:00Z",
    "estimatedReviewTime": "24-48 hours"
  }
}
```

**Error Scenarios:**
- **400** - Incomplete KYC data (missing required fields)
- **409** - Already submitted to Bridge.xyz
- **422** - Bridge.xyz validation failed (invalid data format)
- **500** - Bridge.xyz API error
- **503** - Bridge.xyz service unavailable

---

### 4. GET /users/{id}
**Purpose:** Get user profile + KYC status

**When Called:**
- Mobile: When user re-enters app (check KYC status)
- Dashboard: When viewing user details

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "phone": "+59174830949",
    "role": "USER",
    "status": "active",
    "userTag": "PY001234",
    "kyc": {
      "id": "uuid",
      "status": "under_review",        // not_started, in_progress, under_review, active, rejected
      "step": 7,
      "completedSteps": [1, 2, 3, 4, 5, 6, 7],
      "bridgeCustomerId": "cus_xxxxx",
      "bridgeStatus": "pending_review",
      "submittedAt": "2025-10-10T12:00:00Z",
      "lastUpdated": "2025-10-10T12:30:00Z"
    },
    "createdAt": "2025-10-10T10:00:00Z",
    "updatedAt": "2025-10-10T12:00:00Z"
  }
}
```

**Business Logic:**
1. Fetch user from `profiles` table
2. JOIN with `kyc_profiles` table
3. Return combined user + KYC status
4. If KYC not started, return `kyc: null`

**Use Cases:**
- **Mobile Login:** Determine next screen (home, kyc_onboarding, kyc_pending)
- **Profile Screen:** Show KYC progress bar
- **Dashboard:** Display user details and KYC status

---

### 5. GET /users/ (Paginated)
**Purpose:** Get all users for dashboard management

**When Called:**
- Dashboard: Loading user list
- Dashboard: User search/filter

**Query Parameters:**
```
?page=1
&limit=20
&status=active                    # active, disabled, deleted
&kycStatus=under_review          # not_started, in_progress, under_review, active, rejected
&search=john                     # Search by name, email, userTag
&sortBy=createdAt               # createdAt, firstName, lastName, kycStatus
&sortOrder=desc                  # asc, desc
```

**Response:**
```json
{
  "success": true,
  "data": {
    "users": [
      {
        "id": "uuid",
        "email": "user@example.com",
        "firstName": "John",
        "lastName": "Doe",
        "userTag": "PY001234",
        "status": "active",
        "role": "USER",
        "kyc": {
          "status": "under_review",
          "step": 7,
          "bridgeCustomerId": "cus_xxxxx",
          "submittedAt": "2025-10-10T12:00:00Z"
        },
        "createdAt": "2025-10-10T10:00:00Z"
      }
      // ... more users
    ],
    "pagination": {
      "page": 1,
      "limit": 20,
      "total": 150,
      "totalPages": 8,
      "hasNext": true,
      "hasPrev": false
    }
  }
}
```

**Database Query:**
```sql
SELECT
  p.id,
  p.email,
  p.first_name,
  p.last_name,
  p.user_tag,
  p.status,
  p.role,
  k.kyc_status,
  k.step,
  k.bridge_customer_id,
  k.submitted_at,
  p.created_at
FROM profiles p
LEFT JOIN kyc_profiles k ON p.id = k.profile_id
WHERE
  (p.status = $status OR $status IS NULL)
  AND (k.kyc_status = $kycStatus OR $kycStatus IS NULL)
  AND (
    p.first_name ILIKE $search
    OR p.last_name ILIKE $search
    OR p.email ILIKE $search
    OR p.user_tag ILIKE $search
  )
ORDER BY $sortBy $sortOrder
LIMIT $limit OFFSET $offset;
```

---

## KYC Step Definitions

### Step 0: Initial Profile Creation
- **Trigger:** After Supabase Auth user creation
- **Endpoint:** `POST /users/kyc/progress`
- **Data:** Basic user info (name, email, phone)

### Step 1: Personal Information
- **Fields:** Date of birth, nationality, gender
- **Validations:** Age >= 18, valid country code

### Step 2: Address Information
- **Fields:** Street, city, state, postal code, country
- **Validations:** Valid address format, country must match nationality

### Step 3: ID Document Upload
- **Fields:** ID type, number, issue date, expiration date, front image, back image
- **Image Upload:** Direct to Supabase Storage via SDK
- **Validations:** ID not expired, images must be clear (future: AI validation)

### Step 4: Selfie Verification
- **Fields:** Selfie image
- **Image Upload:** Direct to Supabase Storage via SDK
- **Validations:** Face must be clearly visible (future: liveness detection)

### Step 5: Economic Activity
- **Fields:** Occupation, employer, monthly income, source of funds
- **Validations:** Income must be realistic, source of funds required

### Step 6: Tax Information
- **Fields:** Tax ID, tax country
- **Validations:** Tax ID format matches country

### Step 7: Terms & Conditions
- **Fields:** Accept terms, accept privacy policy, timestamp
- **Validations:** Both must be true
- **Trigger:** After acceptance, submit to Bridge.xyz

---

## Database Schema Requirements

### Add to `kyc_profiles` table:

```prisma
model kyc_profiles {
  id                    String   @id @default(uuid())
  profile_id            String   @unique
  step                  Int      @default(0)              // ← NEW: Track current step
  kyc_status            KycStatus @default(not_started)
  bridge_customer_id    String?
  bridge_status         String?
  submitted_at          DateTime?

  // Personal info (Step 1)
  date_of_birth         DateTime?
  nationality           String?
  gender                String?

  // Economic activity (Step 5)
  occupation            String?
  employer              String?
  monthly_income        Decimal?
  source_of_funds       String?

  // Tax info (Step 6)
  tax_id                String?
  tax_country           String?

  // Terms (Step 7)
  accepted_terms        Boolean  @default(false)
  accepted_privacy      Boolean  @default(false)
  accepted_date         DateTime?

  // Timestamps
  created_at            DateTime @default(now())
  updated_at            DateTime @updatedAt

  // Relations
  profile               profiles @relation(fields: [profile_id], references: [id])
  address               addresses?
  identifyingInfo       kyc_identifying_info?
  documents             kyc_documents[]
}

enum KycStatus {
  not_started
  in_progress
  under_review
  active
  rejected
  expired
}
```

---

## Image Upload Flow

### Current Implementation (from diagram):
```
Mobile/Web Client
    ↓
    1. User selects image
    2. Upload directly to Supabase Storage (via SDK)
       - Bucket: 'documents'
       - Path: '{userId}/{documentType}/{filename}'
    3. Get public URL
    4. Send URL in PUT /users/kyc/progress/{id}
    ↓
Backend receives image reference (not the file itself)
```

### Recommended Implementation:
```typescript
// Mobile/Web Client
const { data, error } = await supabase.storage
  .from('documents')
  .upload(`${userId}/id_front.jpg`, file);

if (data) {
  const imageUrl = `supabase://storage/documents/${data.path}`;

  // Send reference to backend
  await fetch('/api/v1/users/kyc/progress/{id}', {
    method: 'PUT',
    body: JSON.stringify({
      step: 3,
      data: {
        idFrontImageUrl: imageUrl
      }
    })
  });
}
```

### Security Considerations:
- **Row Level Security (RLS):** Users can only upload to their own folder
- **File Size Limits:** Max 10MB per image
- **File Type Validation:** Only JPG, PNG allowed
- **Virus Scanning:** Consider adding ClamAV scan on upload

---

## Bridge.xyz Integration

### Endpoint: POST /v0/customers

**Required Fields:**
```json
{
  "type": "individual",
  "email": "user@example.com",
  "first_name": "John",
  "last_name": "Doe",
  "date_of_birth": "1990-01-15",
  "address": {
    "street_line_1": "Av. Arce 123",
    "city": "La Paz",
    "state": "La Paz",
    "postal_code": "00000",
    "country": "BO"
  },
  "kyc_documents": [
    {
      "type": "government_id",
      "front_image": "base64_encoded_image",
      "back_image": "base64_encoded_image"
    },
    {
      "type": "selfie",
      "image": "base64_encoded_image"
    }
  ],
  "tax_identification_number": "NIT-12345678",
  "occupation": "Software Engineer",
  "source_of_income": "employment"
}
```

**Response:**
```json
{
  "id": "cus_xxxxx",
  "kyc_status": "pending_review",  // pending_review, approved, rejected
  "created_at": "2025-10-10T12:00:00Z"
}
```

### Webhook Handling:
Bridge.xyz sends webhooks when KYC status changes:

```typescript
// POST /api/v1/webhooks/bridge
async function handleBridgeWebhook(event: BridgeWebhook) {
  if (event.type === 'customer.kyc.updated') {
    // Update user's KYC status
    await prisma.kyc_profiles.update({
      where: { bridgeCustomerId: event.data.id },
      data: {
        bridgeStatus: event.data.kyc_status,
        kyc_status: mapBridgeStatusToKycStatus(event.data.kyc_status)
      }
    });

    // Send notification to user
    if (event.data.kyc_status === 'approved') {
      await sendNotification(userId, 'KYC Approved! You can now use all features.');
    } else if (event.data.kyc_status === 'rejected') {
      await sendNotification(userId, 'KYC Rejected. Please review and resubmit.');
    }
  }
}
```

---

## Gap Analysis: Current vs Required

### Currently Implemented:
✅ Basic auth endpoints (register, login, logout)
✅ Profile endpoints (GET/PATCH /users/me)
✅ User tag generation
❌ KYC-specific endpoints
❌ Step-based progress tracking
❌ Bridge.xyz integration
❌ Image upload handling
❌ Webhook handlers

### Required Additions:

1. **New Endpoints:**
   - `POST /api/v1/users/kyc/progress` (create KYC profile)
   - `PUT /api/v1/users/kyc/progress/{id}` (update step)
   - `POST /api/v1/users/{id}` (submit to Bridge)
   - `GET /api/v1/users/` (paginated list)

2. **Database Migrations:**
   - Add `step` column to `kyc_profiles`
   - Add step-specific columns (economic activity, tax info, etc.)
   - Create `kyc_documents` table for image references

3. **Validation Schemas:**
   - `CreateKycProgressSchema`
   - `UpdateKycProgressSchema` (dynamic based on step)
   - `SubmitKycToBridgeSchema`
   - `GetUsersQuerySchema`

4. **Bridge.xyz Integration:**
   - Create `src/lib/api/bridge.ts` client
   - Implement customer creation
   - Implement webhook handler
   - Map Bridge KYC statuses to internal statuses

5. **Image Upload:**
   - Configure Supabase Storage buckets
   - Set up RLS policies
   - Add file validation

6. **Tests:**
   - Unit tests for each new endpoint
   - Integration tests for complete KYC flow
   - E2E test: Register → Complete KYC → Submit to Bridge

---

## Implementation Priority

### P0 (Critical - Week 1):
1. Add `step` column to database
2. `POST /users/kyc/progress` (create initial profile)
3. `PUT /users/kyc/progress/{id}` (update steps 1-7)
4. Configure Supabase Storage for documents

### P1 (High - Week 2):
5. `POST /users/{id}` (submit to Bridge.xyz)
6. Bridge.xyz client implementation
7. Image upload validation
8. Webhook handler for KYC status updates

### P2 (Medium - Week 3):
9. `GET /users/` (paginated list for dashboard)
10. Advanced validation (date logic, country matching)
11. Comprehensive tests
12. API documentation

### P3 (Nice-to-have):
13. AI-based document verification
14. Liveness detection for selfies
15. OCR for ID number extraction
16. Duplicate detection (same person, different accounts)

---

## Mobile App Changes Required

### authService.ts
```typescript
// After creating Supabase Auth user
const authUser = await supabase.auth.signUp({
  email,
  password,
  options: { data: { firstName, lastName, phone } }
});

// Create initial KYC profile
await fetch('/api/v1/users/kyc/progress', {
  method: 'POST',
  body: JSON.stringify({
    userId: authUser.user.id,
    firstName,
    lastName,
    email,
    phone,
    step: 0
  })
});
```

### kycService.ts (NEW)
```typescript
export const kycService = {
  async updateProgress(kycProfileId: string, step: number, data: any) {
    const response = await fetch(`/api/v1/users/kyc/progress/${kycProfileId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ step, data })
    });
    return response.json();
  },

  async submitToBridge(userId: string) {
    const response = await fetch(`/api/v1/users/${userId}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ submitToBridge: true })
    });
    return response.json();
  },

  async uploadDocument(userId: string, type: string, file: File) {
    // Upload directly to Supabase Storage
    const { data, error } = await supabase.storage
      .from('documents')
      .upload(`${userId}/${type}_${Date.now()}.jpg`, file);

    if (error) throw error;
    return `supabase://storage/documents/${data.path}`;
  }
};
```

---

## Testing Strategy

### Unit Tests:
- Test each endpoint independently
- Mock Supabase and Bridge.xyz calls
- Test all validation rules
- Test error scenarios

### Integration Tests:
- Complete KYC flow: Create → Update steps 1-7 → Submit to Bridge
- Image upload → Reference in KYC update
- Webhook → Status update → User notification

### E2E Tests:
- New user registration → KYC completion → Dashboard view
- Admin dashboard → View user → See KYC status
- KYC rejection → Resubmission flow

---

## Security Considerations

1. **Authorization:**
   - Users can only update their own KYC profile
   - Admins can view all KYC profiles
   - Bridge.xyz webhooks must be verified (signature check)

2. **Data Privacy:**
   - Sensitive documents stored securely in Supabase Storage
   - RLS policies prevent cross-user access
   - Audit log for all KYC status changes

3. **Bridge.xyz API Key:**
   - NEVER expose in mobile app
   - Store in backend environment variables
   - Rotate periodically

4. **Rate Limiting:**
   - Max 5 KYC update attempts per hour (prevent spam)
   - Max 3 Bridge.xyz submissions per user (prevent abuse)

---

## Monitoring & Analytics

### Key Metrics:
- **KYC Completion Rate:** % of users who complete all steps
- **Step Drop-off:** Which step has highest abandonment
- **Bridge.xyz Approval Rate:** % approved vs rejected
- **Average Review Time:** Time from submission to approval
- **Document Upload Success Rate:** % of successful uploads

### Alerts:
- 🚨 Bridge.xyz API errors (webhook failures)
- 🚨 High KYC rejection rate (> 20%)
- 🚨 Step 3 (ID upload) high failure rate
- 🚨 Duplicate KYC attempts (fraud detection)

---

## Next Steps

1. ✅ **Review this analysis with team**
2. ⏭️ **Create database migration** for `step` column and new fields
3. ⏭️ **Implement 3 new KYC endpoints**
4. ⏭️ **Create Bridge.xyz client** in `src/lib/api/bridge.ts`
5. ⏭️ **Configure Supabase Storage** buckets and RLS
6. ⏭️ **Build mobile KYC screens** (7 steps)
7. ⏭️ **Implement webhook handler** for status updates
8. ⏭️ **Write comprehensive tests**
9. ⏭️ **Deploy and monitor**

---

**Document Version:** 1.0
**Last Updated:** 2025-10-10
**Next Review:** After KYC endpoints implementation
