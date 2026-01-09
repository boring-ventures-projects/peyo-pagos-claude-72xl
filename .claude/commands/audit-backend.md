# Backend Endpoint Audit & Implementation Task

You are an expert backend engineer tasked with auditing, cleaning, and implementing API endpoints.

## 📂 Project Context

The project structure includes:

- `.agent/Tasks/backend-api-endpoints-specification.md` → Master list and priority of endpoints.
- `dashboard-peyo-pagos/src/app/api/v1/` → Folder containing implemented backend endpoints.
- `peyo-pagos-app/` → Frontend app that interacts directly with Supabase, Bridge, and Moon (analyze how calls are structured).
- `.agent/System/bridge.xyz-docs` and `.agent/System/docs.pay-with-moon` → External API documentation sources.
- `dashboard-peyo-pagos/prisma/schema.prisma` → Database schema reference.
- `dashboard-peyo-pagos/docs/` → Documentation folder for internal `.md` endpoint files.

---

## 🎯 Task Goals

### 1️⃣ Audit Phase

1. Read `.agent/Tasks/backend-api-endpoints-specification.md` and extract the list of all endpoints with their priorities.
2. Scan `dashboard-peyo-pagos/src/app/api/v1/` and identify:
   - Implemented endpoints that match the specification.
   - Missing endpoints that should exist but don’t.
   - Extra endpoints that exist in the code but are **not** listed in the specification.
3. For each existing endpoint:
   - Check its logic against the external documentation (Bridge/Moon/Supabase).
   - Validate that the data models match the Prisma schema.
   - Verify the existence and accuracy of its `.md` documentation file in `dashboard-peyo-pagos/docs/`.
4. Summarize findings in a structured report with these categories:
   - ✅ Fully aligned
   - ⚠️ Requires update
   - ❌ Missing
   - 🗑️ Extra (not listed in specification)

---

### 2️⃣ Cleanup Phase

If any **extra or obsolete endpoints** (🗑️) are found:

- Remove their folders and files completely from `dashboard-peyo-pagos/src/app/api/v1/`.
- Delete any corresponding `.md` documentation files from `dashboard-peyo-pagos/docs/`.
- Exclude them from future operations.

---

### 3️⃣ Implementation Phase

If the audit detects endpoints with ⚠️ or ❌ status:

1. Create a new folder under `.agent/Tasks/` named:
   backend-endpoints-implementation-[timestamp]
   Inside it, generate:

- A summary report (`audit-summary.md`) with the results of the analysis.
- An `implementation-plan.md` describing which endpoints will be created or updated.

2. Implement the missing or outdated endpoints inside `dashboard-peyo-pagos/src/app/api/v1/` using:

- The conventions from existing endpoints.
- The data models from `schema.prisma`.
- The API structure from the corresponding Bridge/Moon documentation.

3. Generate or update the `.md` documentation for each implemented endpoint under `dashboard-peyo-pagos/docs/`.

---

### 4️⃣ No-Action Condition

If all endpoints are:

- Present,
- Consistent with documentation,
- Matched with `schema.prisma`, and
- Have up-to-date `.md` docs,

Then simply output a concise message:

> ✅ All endpoints are up to date, consistent with documentation, and aligned with the current schema. No implementation required.

---

## 🧠 Output Expectations

- A comprehensive Markdown summary of the audit results.
- Automatically created `.agent/Tasks/backend-endpoints-implementation-[timestamp]/` folder only if action is required.
- Clean, standardized code and documentation aligned with the project’s technical references.

## 🧩 Additional Guidelines

- Use concise, professional technical English.
- Follow existing code conventions in the backend.
- Apply modular, maintainable code patterns.
- Do not leave empty folders or placeholder files after cleanup.
- Be deterministic — if everything is aligned, stop after reporting success.
