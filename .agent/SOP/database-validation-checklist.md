# Database Validation Checklist

## Purpose
Esta checklist DEBE consultarse ANTES de escribir cualquier código que interactúe con la base de datos a través de Prisma.

## Proceso de Validación

### 1. Consultar Schema de Prisma
**Archivo**: `dashboard-peyo-pagos/prisma/schema.prisma`

Antes de crear/actualizar registros:
1. Buscar el modelo en el schema
2. Identificar TODOS los campos requeridos
3. Identificar valores por defecto
4. Identificar relaciones obligatorias

### 2. Identificar Campos Requeridos

Un campo es **REQUERIDO** si:
- ✅ NO tiene `?` después del tipo
- ✅ NO tiene `@default(...)`
- ✅ NO es `@id @default(dbgenerated(...))`

#### Ejemplo: Modelo `transactions`

```prisma
model transactions {
  id                    String            @id                    // ✅ Generado por app
  createdAt             DateTime          @default(now())        // ✅ Tiene default
  updatedAt             DateTime                                  // ❌ REQUERIDO - NO DEFAULT
  customer_id           String                                    // ❌ REQUERIDO
  currency              String                                    // ❌ REQUERIDO
  direction             TransferDirection                         // ❌ REQUERIDO (enum)
  transfer_source       TransferSource                            // ❌ REQUERIDO (enum)
  amount                String?                                   // ✅ Opcional
  bridge_transaction_id String?           @unique                 // ✅ Opcional
  wallet_id             String?                                   // ✅ Opcional
  // ... más campos opcionales
}
```

**Campos REQUERIDOS para `transactions`:**
1. `id` (String) - Generar con `crypto.randomUUID()`
2. `updatedAt` (DateTime) - **SIEMPRE incluir `new Date()`**
3. `customer_id` (String) - Bridge customer ID
4. `currency` (String) - Código de moneda
5. `direction` (TransferDirection) - `incoming`, `outgoing`, o `internal`
6. `transfer_source` (TransferSource) - `bridge_transfer`, `wallet_transaction`, etc.

### 3. Validación de Enums

Siempre verificar los valores válidos de enums:

```prisma
enum TransferDirection {
  incoming
  outgoing
  internal
}

enum TransferSource {
  bridge_transfer
  wallet_transaction
  liquidation_drain
  qr_deposit
  card_recharge
}
```

### 4. Checklist Pre-Create/Update

Antes de ejecutar `prisma.[model].create()` o `.update()`:

- [ ] ¿He leído el modelo completo en `schema.prisma`?
- [ ] ¿He identificado TODOS los campos sin `?` y sin `@default`?
- [ ] ¿Estoy pasando `updatedAt: new Date()` si el modelo lo requiere?
- [ ] ¿Los valores de enum son exactamente los definidos en el schema?
- [ ] ¿Las relaciones FK apuntan a registros existentes?
- [ ] ¿Los tipos de datos coinciden (String, Int, DateTime, Decimal, etc.)?

### 5. Modelos Comunes y sus Campos Requeridos

#### `transactions`
```typescript
{
  id: crypto.randomUUID(),           // ✅ Requerido
  updatedAt: new Date(),             // ✅ Requerido
  customer_id: string,               // ✅ Requerido
  currency: string,                  // ✅ Requerido
  direction: "incoming" | "outgoing" | "internal",  // ✅ Requerido
  transfer_source: "bridge_transfer" | ...,         // ✅ Requerido
  // Resto son opcionales
}
```

#### `profiles`
```typescript
{
  id: string,                        // ✅ Requerido
  userId: string,                    // ✅ Requerido (Supabase Auth)
  updatedAt: new Date(),             // ✅ Requerido
  role: "USER" | "ADMIN" | "SUPERADMIN",  // @default(USER) - Opcional
  status: "active" | "disabled" | "deleted", // @default(active) - Opcional
  // Resto son opcionales
}
```

#### `wallets`
```typescript
{
  id: string,                        // ✅ Requerido
  profile_id: string,                // ✅ Requerido
  bridge_wallet_id: string,          // ✅ Requerido
  chain: "solana" | "base",          // ✅ Requerido (enum)
  address: string,                   // ✅ Requerido
  updatedAt: new Date(),             // ✅ Requerido
  // Resto tienen defaults o son opcionales
}
```

#### `kyc_profiles`
```typescript
{
  id: string,                        // ✅ Requerido
  profile_id: string,                // ✅ Requerido
  updatedAt: new Date(),             // ✅ Requerido
  customer_type: "individual" | "business",  // @default(individual) - Opcional
  kyc_status: ...,                   // @default(not_started) - Opcional
  // Resto son opcionales
}
```

#### `cards`
```typescript
{
  id: string,                        // ✅ Requerido
  profile_id: string,                // ✅ Requerido
  moon_card_id: string,              // ✅ Requerido
  balance: Decimal,                  // ✅ Requerido
  available_balance: Decimal,        // ✅ Requerido
  expiration: DateTime,              // ✅ Requerido
  display_expiration: string,        // ✅ Requerido
  card_product_id: string,           // ✅ Requerido
  pan: string,                       // ✅ Requerido
  cvv: string,                       // ✅ Requerido
  support_token: string,             // ✅ Requerido
  updatedAt: new Date(),             // ✅ Requerido
  // Resto tienen defaults
}
```

#### `virtual_accounts`
```typescript
{
  id: string,                        // ✅ Requerido
  profile_id: string,                // ✅ Requerido
  bridge_virtual_account_id: string, // ✅ Requerido
  customer_id: string,               // ✅ Requerido
  account_number: string,            // ✅ Requerido
  bank_name: string,                 // ✅ Requerido
  country: string,                   // ✅ Requerido
  bridge_created_at: DateTime,       // ✅ Requerido
  bridge_updated_at: DateTime,       // ✅ Requerido
  updatedAt: new Date(),             // ✅ Requerido
  // Resto tienen defaults
}
```

### 6. Campos con `@default` Comunes

Estos campos NO necesitan ser especificados (pero pueden serlo):

```typescript
// Timestamps
createdAt: DateTime @default(now())  // Auto-generado

// Booleans
is_active: Boolean @default(true)
frozen: Boolean @default(false)

// Strings
status: String @default("pending")
currency: String @default("USD")

// Numbers/Decimals
cached_balance: Decimal @default(0)
retry_count: Int @default(0)

// Arrays
tags: String[] @default([])

// Enums
role: UserRole @default(USER)
kyc_status: KYCStatus @default(not_started)
```

### 7. Errores Comunes y Soluciones

#### Error: "Argument `updatedAt` is missing"
```typescript
// ❌ INCORRECTO
await prisma.transactions.create({
  data: {
    id: crypto.randomUUID(),
    // updatedAt falta
  }
})

// ✅ CORRECTO
await prisma.transactions.create({
  data: {
    id: crypto.randomUUID(),
    updatedAt: new Date(),  // Agregado
  }
})
```

#### Error: "Argument `customer_id` is missing"
```typescript
// ❌ INCORRECTO
await prisma.transactions.create({
  data: {
    id: crypto.randomUUID(),
    updatedAt: new Date(),
    // customer_id falta
  }
})

// ✅ CORRECTO
await prisma.transactions.create({
  data: {
    id: crypto.randomUUID(),
    updatedAt: new Date(),
    customer_id: "cust_123",  // Agregado
  }
})
```

#### Error: Enum inválido
```typescript
// ❌ INCORRECTO
direction: "in"  // No existe en TransferDirection

// ✅ CORRECTO
direction: "incoming"  // Valor válido del enum
```

### 8. Herramientas de Verificación

#### VSCode Extension
- Instalar: **Prisma** (prisma.prisma)
- Proporciona autocompletado y validación en tiempo real

#### Comando Prisma
```bash
# Validar schema
npx prisma validate

# Ver el schema generado
npx prisma format
```

### 9. Referencias Rápidas

- **Schema Prisma**: `dashboard-peyo-pagos/prisma/schema.prisma`
- **Documentación de Schema**: `.agent/System/database_schema.md`
- **Prisma Docs**: https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference

---

## Resumen: Regla de Oro

**ANTES de crear/actualizar cualquier registro en la base de datos:**

1. Abrir `dashboard-peyo-pagos/prisma/schema.prisma`
2. Buscar el modelo (Ctrl+F)
3. Copiar TODOS los campos sin `?` y sin `@default`
4. Agregar `updatedAt: new Date()` si el modelo tiene `updatedAt DateTime` sin default
5. Verificar enums en el schema
6. Solo entonces escribir el código

**Esta checklist evita el 99% de errores de base de datos.**
