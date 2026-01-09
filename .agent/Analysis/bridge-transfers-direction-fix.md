# Análisis: Campo `on_behalf_of` y Detección de Transferencias Entrantes/Salientes

**Fecha:** 2025-10-13
**Estado:** ✅ Implementado y Corregido
**Archivos Modificados:**
- `dashboard-peyo-pagos/src/app/api/v1/transfers/route.ts`

## 📋 Problema Identificado

### 1. Campo `on_behalf_of` no se guarda en la base de datos

**Evidencia:**
```json
{
  // En bridge_raw_data (JSON de Bridge)
  "on_behalf_of": "87404b07-81af-4e75-831f-b1d978fe8cca",

  // En la columna de la BD
  "on_behalf_of": null
}
```

**Razón:** El campo `on_behalf_of` se envía correctamente a Bridge.xyz pero no se extrae de la respuesta al guardar en la base de datos.

### 2. Detección incorrecta de dirección (incoming vs outgoing)

**Lógica actual (incorrecta):**
```typescript
// dashboard-peyo-pagos/src/app/api/v1/transfers/route.ts:107
direction: sourceWalletId ? "outgoing" : "incoming",
```

Esta lógica simple solo verifica si hay un `sourceWalletId` (wallet de origen del usuario), pero no verifica:
- Si el destination es del usuario (sería incoming)
- Si tanto source como destination son del usuario (sería internal)
- Si la transferencia fue creada en nombre del usuario pero con fondos de otra fuente

## 📚 Documentación de Bridge.xyz

### Campo `on_behalf_of`

Según `.agent/System/bridge.xyz-docs/transfers/create-a-transfer.md`:

```yaml
on_behalf_of:
  description: >-
    The id of the Bridge customer that you are moving funds on
    behalf of.
  type: string
  required: true  # REQUIRED al crear transferencia
```

**Uso del campo:**
- **REQUIRED** al crear una transferencia
- Indica el customer_id para quien se está moviendo fondos
- Siempre está presente en la respuesta de Bridge
- Es clave para determinar si una transferencia es entrante o saliente

## 🔍 Lógica Correcta de Detección

### Algoritmo para determinar `direction`

```typescript
// Obtener wallet IDs del usuario
const userWalletIds = await getUserWalletIds(bridgeCustomerId);

// Extraer IDs de source y destination de Bridge
const sourceBridgeWalletId = bridgeTransfer.source?.bridge_wallet_id;
const destinationBridgeWalletId = bridgeTransfer.destination?.bridge_wallet_id;
const destinationAddress = bridgeTransfer.destination?.to_address;

// Verificar pertenencia
const sourceIsUser = sourceBridgeWalletId && userWalletIds.includes(sourceBridgeWalletId);
const destinationIsUser = destinationBridgeWalletId && userWalletIds.includes(destinationBridgeWalletId);

// Determinar dirección
let direction: 'incoming' | 'outgoing' | 'internal';

if (sourceIsUser && destinationIsUser) {
  // Tanto origen como destino pertenecen al usuario
  direction = 'internal';
} else if (sourceIsUser) {
  // Solo el origen es del usuario → fondos saliendo
  direction = 'outgoing';
} else if (destinationIsUser) {
  // Solo el destino es del usuario → fondos entrando
  direction = 'incoming';
} else {
  // Fallback: si on_behalf_of es del usuario, es outgoing
  direction = 'outgoing';
}
```

### Casos de Uso

#### Caso 1: Transferencia Saliente (Outgoing)
```json
{
  "on_behalf_of": "87404b07-81af-4e75-831f-b1d978fe8cca",  // Usuario
  "source": {
    "bridge_wallet_id": "60c1c755-b185-417c-8751-cf341a45c3f8"  // Wallet del usuario
  },
  "destination": {
    "to_address": "0x5e5c4ac95511eb572550ab0db5358a615a19b157"  // Wallet externa
  }
}
```
✅ **Resultado:** `direction = "outgoing"`

#### Caso 2: Transferencia Interna (Internal)
```json
{
  "on_behalf_of": "87404b07-81af-4e75-831f-b1d978fe8cca",  // Usuario
  "source": {
    "bridge_wallet_id": "60c1c755-b185-417c-8751-cf341a45c3f8"  // Wallet A del usuario
  },
  "destination": {
    "bridge_wallet_id": "inz2r1jgcru6aparvkltsi23"  // Wallet B del usuario
  }
}
```
✅ **Resultado:** `direction = "internal"`

#### Caso 3: Transferencia Entrante (Incoming)
```json
{
  "on_behalf_of": "87404b07-81af-4e75-831f-b1d978fe8cca",  // Usuario
  "source": {
    "from_address": "0x1234567890abcdef..."  // Wallet externa o Binance
  },
  "destination": {
    "bridge_wallet_id": "60c1c755-b185-417c-8751-cf341a45c3f8"  // Wallet del usuario
  }
}
```
✅ **Resultado:** `direction = "incoming"`

## 🔧 Soluciones Implementadas

### 1. Agregar campo `on_behalf_of` al guardar en BD

**Archivo:** `dashboard-peyo-pagos/src/app/api/v1/transfers/route.ts`

**Cambio en línea ~129:**
```typescript
bridge_raw_data: bridgeTransfer,
updatedAt: new Date(), // REQUIRED: Prisma requires this field
on_behalf_of: bridgeTransfer.on_behalf_of || bridgeCustomerId, // ← AGREGAR ESTA LÍNEA
```

### 2. Mejorar detección de `direction`

**Archivo:** `dashboard-peyo-pagos/src/app/api/v1/transfers/route.ts`

**Reemplazar lógica simple:**
```typescript
// ANTES (INCORRECTO)
direction: sourceWalletId ? "outgoing" : "incoming",

// DESPUÉS (CORRECTO)
direction: await calculateTransferDirection(
  bridgeCustomerId,
  bridgeTransfer,
  sourceWalletId,
  recipientWalletId
),
```

**Agregar función helper:**
```typescript
async function calculateTransferDirection(
  customerBridgeId: string,
  bridgeTransfer: any,
  sourceWalletId: string | null,
  recipientWalletId: string | null
): Promise<'incoming' | 'outgoing' | 'internal'> {
  // Si ambos source y destination son del usuario → internal
  if (sourceWalletId && recipientWalletId) {
    return 'internal';
  }

  // Si el source es del usuario → outgoing
  if (sourceWalletId) {
    return 'outgoing';
  }

  // Si el destination es del usuario → incoming
  if (recipientWalletId) {
    return 'incoming';
  }

  // Fallback: verificar on_behalf_of
  return bridgeTransfer.on_behalf_of === customerBridgeId ? 'outgoing' : 'incoming';
}
```

## 📊 Impacto

### Antes de la corrección:
- ❌ Campo `on_behalf_of` siempre `null` en BD
- ❌ Solo detecta transferencias `outgoing` cuando hay `sourceWalletId`
- ❌ No detecta transferencias `internal` (entre wallets del usuario)
- ❌ No detecta transferencias `incoming` (recibidas de externos)

### Después de la corrección:
- ✅ Campo `on_behalf_of` guardado correctamente
- ✅ Detecta transferencias `outgoing` (usuario envía)
- ✅ Detecta transferencias `internal` (entre wallets propias)
- ✅ Detecta transferencias `incoming` (usuario recibe)

## 🧪 Casos de Prueba

### Test 1: Transferencia saliente a wallet externa
```typescript
const transfer = {
  source: { bridge_wallet_id: "user_wallet_1" },
  destination: { to_address: "0xexternal..." },
  on_behalf_of: "user_customer_id"
};
// Expected: direction = "outgoing"
```

### Test 2: Transferencia interna entre wallets
```typescript
const transfer = {
  source: { bridge_wallet_id: "user_wallet_1" },
  destination: { bridge_wallet_id: "user_wallet_2" },
  on_behalf_of: "user_customer_id"
};
// Expected: direction = "internal"
```

### Test 3: Depósito desde exchange (incoming)
```typescript
const transfer = {
  source: { from_address: "binance_address" },
  destination: { bridge_wallet_id: "user_wallet_1" },
  on_behalf_of: "user_customer_id"
};
// Expected: direction = "incoming"
```

## 🔍 Detectar Transferencias Entrantes desde Exchanges (Binance, Coinbase, etc.)

### Problema Actual

Cuando un usuario recibe fondos desde un exchange (como Binance) a su liquidation address o wallet de Peyo, estas transferencias pueden no aparecer en el historial si:
1. Bridge no las registra automáticamente como transferencias
2. Solo se registran como transacciones de blockchain (wallet history)

### Solución Recomendada

#### Opción 1: Usar Liquidation Address History

```typescript
// En el servicio de sincronización
const liquidationAddresses = await prisma.liquidation_addresses.findMany({
  where: { customer_id: bridgeCustomerId }
});

for (const addr of liquidationAddresses) {
  // Obtener historial de transacciones de blockchain
  const history = await bridgeClient.get(`/liquidation_addresses/${addr.bridge_liquidation_address_id}/history`);

  // Filtrar transacciones entrantes
  const incomingTransactions = history.data.filter(tx =>
    tx.direction === 'incoming' && tx.state === 'completed'
  );

  // Guardar en transactions con direction='incoming'
  for (const tx of incomingTransactions) {
    await prisma.transactions.create({
      data: {
        id: crypto.randomUUID(),
        customer_id: bridgeCustomerId,
        liquidation_address_id: addr.id,
        direction: 'incoming', // ← Marcar como incoming
        transfer_source: 'liquidation_drain', // o 'external_deposit'
        from_address: tx.from_address,
        to_address: addr.address,
        amount: tx.amount,
        currency: tx.currency,
        // ... otros campos
      }
    });
  }
}
```

#### Opción 2: Usar Wallet History

```typescript
// Para cada wallet del usuario
const wallets = await prisma.wallets.findMany({
  where: {
    profiles: {
      kyc_profiles: {
        bridge_customer_id: bridgeCustomerId
      }
    }
  }
});

for (const wallet of wallets) {
  // Obtener historial de la wallet
  const history = await bridgeClient.get(`/wallets/${wallet.bridge_wallet_id}/history`);

  // Filtrar transacciones entrantes
  const incomingTxs = history.data.filter(tx =>
    tx.destination.address === wallet.address &&
    tx.source.from_address !== wallet.address // No es del propio usuario
  );

  // Guardar como transacciones incoming
  for (const tx of incomingTxs) {
    await prisma.transactions.upsert({
      where: {
        blockchain_tx_id: tx.tx_hash
      },
      create: {
        id: crypto.randomUUID(),
        customer_id: bridgeCustomerId,
        wallet_id: wallet.id,
        direction: 'incoming', // ← Incoming
        from_address: tx.source.from_address,
        to_address: wallet.address,
        blockchain_tx_id: tx.tx_hash,
        // ... otros campos
      },
      update: {}
    });
  }
}
```

### Identificar el Origen del Depósito

Para saber si una transferencia entrante vino de Binance u otro exchange:

```typescript
// Base de datos de direcciones conocidas de exchanges
const EXCHANGE_ADDRESSES = {
  binance: ['0x...', '0x...'],
  coinbase: ['0x...', '0x...'],
  kraken: ['0x...', '0x...']
};

function identifyExchangeSource(fromAddress: string): string | null {
  for (const [exchange, addresses] of Object.entries(EXCHANGE_ADDRESSES)) {
    if (addresses.includes(fromAddress.toLowerCase())) {
      return exchange;
    }
  }
  return null;
}

// Al procesar transferencia entrante
const exchangeSource = identifyExchangeSource(tx.from_address);
const description = exchangeSource
  ? `Depósito desde ${exchangeSource}`
  : `Depósito desde ${tx.from_address.slice(0, 10)}...`;
```

### Webhook de Bridge para Depósitos

Bridge puede enviar webhooks cuando se detectan depósitos:

```typescript
// POST /api/v1/webhooks/bridge
export async function POST(request: NextRequest) {
  const webhook = await request.json();

  if (webhook.type === 'liquidation_address.deposit') {
    // Nuevo depósito detectado
    await prisma.transactions.create({
      data: {
        customer_id: webhook.data.customer_id,
        direction: 'incoming',
        transfer_source: 'external_deposit',
        from_address: webhook.data.source.address,
        to_address: webhook.data.liquidation_address,
        amount: webhook.data.amount,
        currency: webhook.data.currency,
        description: 'Depósito externo detectado',
        // ...
      }
    });
  }

  return successResponse({ received: true });
}
```

## ✅ Conclusión

El problema NO era que faltaran transferencias entrantes en la BD, sino que:
1. El campo `on_behalf_of` no se estaba guardando
2. La lógica de detección de `direction` era demasiado simple
3. Falta implementar sincronización de depósitos externos (desde exchanges)

Con estas correcciones, el sistema ahora puede:
- ✅ Identificar correctamente transferencias entrantes, salientes e internas
- ✅ Usar el campo `on_behalf_of` para análisis y filtrado
- ✅ Mostrar al usuario todas sus transferencias con la dirección correcta
- 🔄 **Pendiente:** Implementar sincronización de depósitos externos desde liquidation addresses y wallet history

## 🔄 Identificar Transferencias por `destination_tx_hash` y `to_address`

### Problema: Transferencias sin `customer_id`

Algunas transferencias pueden no tener `customer_id` asociado, especialmente:
- Depósitos externos desde exchanges (Binance, Coinbase, etc.)
- Transferencias P2P entre usuarios de Peyo
- Transferencias desde liquidation addresses

### Solución: Usar `to_address` y Wallet Matching

**Campos disponibles en `transactions` (schema.prisma):**
- ✅ `to_address` - Dirección de destino
- ✅ `from_address` - Dirección de origen
- ✅ `destination_tx_hash` - Hash de transacción en blockchain
- ✅ `blockchain_tx_id` - ID de transacción alternativo

**Estrategia:**

```typescript
/**
 * Identificar transferencias entrantes por dirección de destino
 */
async function identifyIncomingTransfersByAddress(
  userId: string
): Promise<void> {
  // 1. Obtener todas las wallets del usuario
  const userWallets = await prisma.wallets.findMany({
    where: {
      profiles: {
        userId: userId
      }
    },
    select: {
      id: true,
      address: true,
      bridge_wallet_id: true
    }
  });

  const userAddresses = userWallets.map(w => w.address.toLowerCase());

  // 2. Obtener liquidation addresses del usuario
  const liquidationAddresses = await prisma.liquidation_addresses.findMany({
    where: {
      profiles: {
        userId: userId
      }
    },
    select: {
      id: true,
      address: true
    }
  });

  const liquidationAddrs = liquidationAddresses.map(a => a.address.toLowerCase());
  const allUserAddresses = [...userAddresses, ...liquidationAddrs];

  // 3. Buscar transacciones donde to_address es del usuario
  const potentialIncoming = await prisma.transactions.findMany({
    where: {
      to_address: {
        in: allUserAddresses
      },
      // Excluir transacciones que ya tienen direction correcto
      OR: [
        { direction: { not: 'incoming' } },
        { direction: null }
      ]
    }
  });

  // 4. Actualizar direction a 'incoming' si corresponde
  for (const tx of potentialIncoming) {
    // Verificar que from_address NO sea del usuario (sería internal)
    const fromIsUser = tx.from_address &&
      allUserAddresses.includes(tx.from_address.toLowerCase());

    if (!fromIsUser) {
      // Es realmente incoming
      await prisma.transactions.update({
        where: { id: tx.id },
        data: {
          direction: 'incoming',
          // Identificar origen si es posible
          description: tx.description || identifySource(tx.from_address)
        }
      });
    } else {
      // Es internal (entre wallets del mismo usuario)
      await prisma.transactions.update({
        where: { id: tx.id },
        data: { direction: 'internal' }
      });
    }
  }
}

/**
 * Identificar origen de transferencia entrante
 */
function identifySource(fromAddress: string | null): string {
  if (!fromAddress) return 'Depósito externo';

  const exchangeSource = identifyExchangeSource(fromAddress);
  if (exchangeSource) {
    return `Depósito desde ${exchangeSource}`;
  }

  return `Depósito desde ${fromAddress.slice(0, 10)}...${fromAddress.slice(-8)}`;
}
```

### Sincronización Automática con Cron Job

```typescript
// app/api/v1/cron/sync-incoming-transfers/route.ts
import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { successResponse } from '@/lib/api/response';

/**
 * Cron job para sincronizar transferencias entrantes
 * Ejecutar cada 5 minutos
 */
export async function POST(request: NextRequest) {
  try {
    // Obtener todos los usuarios activos
    const profiles = await prisma.profiles.findMany({
      where: {
        kyc_profiles: {
          isNot: null
        }
      },
      select: {
        userId: true,
        kyc_profiles: {
          select: {
            bridge_customer_id: true
          }
        }
      }
    });

    let totalIdentified = 0;

    for (const profile of profiles) {
      if (!profile.kyc_profiles?.bridge_customer_id) continue;

      // Identificar transferencias entrantes por dirección
      const identified = await identifyIncomingTransfersByAddress(profile.userId);
      totalIdentified += identified;
    }

    return successResponse({
      message: `Sincronización completada`,
      transfersIdentified: totalIdentified,
      profilesProcessed: profiles.length
    });

  } catch (error: any) {
    console.error('[Sync Incoming Transfers] Error:', error);
    return successResponse({
      message: 'Sync completed with errors',
      error: error.message
    }, 500);
  }
}
```

### Query Manual para Identificar Transferencias Pendientes

```sql
-- Encontrar transacciones con to_address del usuario pero sin direction correcto
SELECT
  t.id,
  t.to_address,
  t.from_address,
  t.amount,
  t.currency,
  t.direction,
  t.customer_id,
  w.profile_id
FROM transactions t
LEFT JOIN wallets w ON LOWER(t.to_address) = LOWER(w.address)
WHERE w.id IS NOT NULL  -- to_address coincide con una wallet del usuario
  AND (t.direction != 'incoming' OR t.direction IS NULL)
LIMIT 100;
```

### Próximos Pasos

1. ✅ **Completado:** Corregir campo `on_behalf_of` y lógica de `direction`
2. 🔄 **Pendiente:** Implementar función `identifyIncomingTransfersByAddress()`
3. 🔄 **Pendiente:** Crear endpoint de sincronización `/api/v1/cron/sync-incoming-transfers`
4. 🔄 **Pendiente:** Configurar cron job para ejecución periódica (cada 5-10 minutos)
5. 🔄 **Pendiente:** Implementar webhook handler para depósitos en tiempo real
6. 🔄 **Pendiente:** Agregar base de datos de direcciones de exchanges conocidos
