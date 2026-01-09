# Estrategia de Sincronización de Transferencias Entrantes

**Fecha:** 2025-10-13
**Objetivo:** Sincronizar transferencias entrantes 1 vez, y luego cada 5 días automáticamente

## 📋 Requerimientos

1. ✅ Ejecutar sincronización solo 1 vez al iniciar
2. ✅ Marcar en la base de datos cuando se ejecutó exitosamente
3. ✅ No volver a ejecutar hasta que pasen 5 días
4. ✅ Ejecutar en segundo plano sin bloquear la UI
5. ✅ Persistir estado entre cierres de app

## 🗄️ Solución: Tabla de Sincronización

### Opción 1: Agregar campo a `profiles`

```prisma
// dashboard-peyo-pagos/prisma/schema.prisma
model profiles {
  id                         String    @id @default(dbgenerated("gen_random_uuid()"))
  userId                     String    @unique
  // ... otros campos

  // Nuevos campos para sincronización
  last_transfer_sync_at      DateTime?
  transfer_sync_status       SyncStatus? @default(pending)
  transfer_sync_count        Int        @default(0)

  createdAt                  DateTime  @default(now())
  updatedAt                  DateTime
}

enum SyncStatus {
  pending
  syncing
  completed
  failed
}
```

### Opción 2: Tabla dedicada `sync_logs`

```prisma
model sync_logs {
  id                String      @id @default(dbgenerated("gen_random_uuid()"))
  profile_id        String
  sync_type         SyncType
  status            SyncStatus  @default(pending)
  started_at        DateTime    @default(now())
  completed_at      DateTime?
  error_message     String?
  records_processed Int         @default(0)
  records_created   Int         @default(0)
  records_updated   Int         @default(0)

  profiles          profiles    @relation(fields: [profile_id], references: [id], onDelete: Cascade)

  @@index([profile_id])
  @@index([sync_type])
  @@index([status])
  @@index([started_at])
}

enum SyncType {
  incoming_transfers
  wallet_history
  liquidation_history
  card_transactions
}

enum SyncStatus {
  pending
  syncing
  completed
  failed
}
```

## 🔧 Backend: Endpoint de Sincronización

### Endpoint: `POST /api/v1/transfers/sync-incoming`

```typescript
// dashboard-peyo-pagos/src/app/api/v1/transfers/sync-incoming/route.ts
import { NextRequest } from "next/server";
import { successResponse, errorResponse } from "@/lib/api/response";
import { verifyAuth } from "@/lib/api/auth";
import { prisma } from "@/lib/prisma";
import { bridgeClient } from "@/lib/api/bridge";

const SYNC_INTERVAL_DAYS = 5;

/**
 * POST /api/v1/transfers/sync-incoming
 *
 * Sincronizar transferencias entrantes para el usuario autenticado
 *
 * - Solo se ejecuta si han pasado 5 días desde la última sincronización
 * - Ejecuta en segundo plano y retorna inmediatamente
 * - Marca estado en base de datos
 *
 * @authentication Required - Supabase JWT
 */
export async function POST(request: NextRequest) {
  // 1. Autenticar
  const auth = await verifyAuth(request);
  if (!auth.success) return auth.response;

  const userId = auth.user.id;

  try {
    // 2. Obtener perfil del usuario
    const profile = await prisma.profiles.findUnique({
      where: { userId },
      include: {
        kyc_profiles: true
      }
    });

    if (!profile?.kyc_profiles?.bridge_customer_id) {
      return errorResponse(
        "User has not completed KYC",
        400,
        "KYC_NOT_COMPLETED"
      );
    }

    const bridgeCustomerId = profile.kyc_profiles.bridge_customer_id;

    // 3. Verificar última sincronización
    const lastSyncLog = await prisma.sync_logs.findFirst({
      where: {
        profile_id: profile.id,
        sync_type: 'incoming_transfers',
        status: 'completed'
      },
      orderBy: {
        completed_at: 'desc'
      }
    });

    // 4. Verificar si debe ejecutarse
    const shouldSync = !lastSyncLog || shouldExecuteSync(lastSyncLog.completed_at);

    if (!shouldSync) {
      const nextSyncDate = new Date(lastSyncLog!.completed_at!);
      nextSyncDate.setDate(nextSyncDate.getDate() + SYNC_INTERVAL_DAYS);

      return successResponse({
        message: "Sync not needed yet",
        alreadySynced: true,
        lastSyncAt: lastSyncLog!.completed_at,
        nextSyncAt: nextSyncDate,
        daysRemaining: Math.ceil((nextSyncDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      });
    }

    // 5. Crear log de sincronización
    const syncLog = await prisma.sync_logs.create({
      data: {
        profile_id: profile.id,
        sync_type: 'incoming_transfers',
        status: 'syncing',
        started_at: new Date()
      }
    });

    // 6. Ejecutar sincronización en segundo plano (no bloquear respuesta)
    executeSyncInBackground(profile.id, bridgeCustomerId, syncLog.id);

    // 7. Retornar inmediatamente
    return successResponse({
      message: "Sync started in background",
      syncLogId: syncLog.id,
      status: 'syncing'
    }, 202); // 202 Accepted

  } catch (error: any) {
    console.error("[Sync Incoming] Error:", error);
    return errorResponse(
      "Failed to start sync",
      500,
      "SYNC_START_FAILED",
      { error: error.message }
    );
  }
}

/**
 * Verificar si deben pasar 5 días desde última sincronización
 */
function shouldExecuteSync(lastSyncDate: Date | null): boolean {
  if (!lastSyncDate) return true;

  const daysSinceLastSync = Math.floor(
    (Date.now() - lastSyncDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  return daysSinceLastSync >= SYNC_INTERVAL_DAYS;
}

/**
 * Ejecutar sincronización en segundo plano
 */
async function executeSyncInBackground(
  profileId: string,
  bridgeCustomerId: string,
  syncLogId: string
): Promise<void> {
  // Esta función se ejecuta de forma asíncrona sin bloquear la respuesta
  setImmediate(async () => {
    try {
      console.log(`[Background Sync] Starting for profile ${profileId}`);

      // 1. Obtener todas las wallets del usuario
      const userWallets = await prisma.wallets.findMany({
        where: { profile_id: profileId },
        select: {
          id: true,
          address: true,
          bridge_wallet_id: true
        }
      });

      const userAddresses = userWallets.map(w => w.address.toLowerCase());

      // 2. Obtener liquidation addresses
      const liquidationAddresses = await prisma.liquidation_addresses.findMany({
        where: {
          profiles: {
            id: profileId
          }
        },
        select: {
          id: true,
          address: true
        }
      });

      const liquidationAddrs = liquidationAddresses.map(a => a.address.toLowerCase());
      const allUserAddresses = [...userAddresses, ...liquidationAddrs];

      console.log(`[Background Sync] Found ${allUserAddresses.length} addresses for user`);

      // 3. Buscar transacciones con to_address del usuario
      const potentialIncoming = await prisma.transactions.findMany({
        where: {
          to_address: {
            in: allUserAddresses
          },
          OR: [
            { direction: { not: 'incoming' } },
            { direction: null }
          ]
        }
      });

      console.log(`[Background Sync] Found ${potentialIncoming.length} potential incoming transactions`);

      let recordsUpdated = 0;

      // 4. Procesar cada transacción
      for (const tx of potentialIncoming) {
        const fromIsUser = tx.from_address &&
          allUserAddresses.includes(tx.from_address.toLowerCase());

        if (!fromIsUser) {
          // Es incoming
          await prisma.transactions.update({
            where: { id: tx.id },
            data: {
              direction: 'incoming',
              description: tx.description || `Depósito desde ${tx.from_address?.slice(0, 10)}...`
            }
          });
          recordsUpdated++;
        } else {
          // Es internal
          await prisma.transactions.update({
            where: { id: tx.id },
            data: { direction: 'internal' }
          });
          recordsUpdated++;
        }
      }

      // 5. Marcar sincronización como completada
      await prisma.sync_logs.update({
        where: { id: syncLogId },
        data: {
          status: 'completed',
          completed_at: new Date(),
          records_processed: potentialIncoming.length,
          records_updated: recordsUpdated
        }
      });

      console.log(`[Background Sync] Completed: ${recordsUpdated} records updated`);

    } catch (error: any) {
      console.error("[Background Sync] Error:", error);

      // Marcar como fallida
      await prisma.sync_logs.update({
        where: { id: syncLogId },
        data: {
          status: 'failed',
          completed_at: new Date(),
          error_message: error.message
        }
      });
    }
  });
}

/**
 * GET /api/v1/transfers/sync-incoming/status
 *
 * Obtener estado de sincronización del usuario
 */
export async function GET(request: NextRequest) {
  const auth = await verifyAuth(request);
  if (!auth.success) return auth.response;

  const userId = auth.user.id;

  try {
    const profile = await prisma.profiles.findUnique({
      where: { userId }
    });

    if (!profile) {
      return errorResponse("Profile not found", 404, "PROFILE_NOT_FOUND");
    }

    // Obtener último log de sincronización
    const lastSync = await prisma.sync_logs.findFirst({
      where: {
        profile_id: profile.id,
        sync_type: 'incoming_transfers'
      },
      orderBy: {
        started_at: 'desc'
      }
    });

    if (!lastSync) {
      return successResponse({
        hasSynced: false,
        needsSync: true,
        message: "No sync history found"
      });
    }

    const needsSync = shouldExecuteSync(lastSync.completed_at);

    let nextSyncDate = null;
    let daysRemaining = null;

    if (lastSync.completed_at) {
      nextSyncDate = new Date(lastSync.completed_at);
      nextSyncDate.setDate(nextSyncDate.getDate() + SYNC_INTERVAL_DAYS);
      daysRemaining = Math.ceil((nextSyncDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    }

    return successResponse({
      hasSynced: true,
      needsSync,
      lastSync: {
        status: lastSync.status,
        startedAt: lastSync.started_at,
        completedAt: lastSync.completed_at,
        recordsProcessed: lastSync.records_processed,
        recordsUpdated: lastSync.records_updated,
        errorMessage: lastSync.error_message
      },
      nextSyncAt: nextSyncDate,
      daysRemaining: Math.max(0, daysRemaining || 0)
    });

  } catch (error: any) {
    console.error("[Sync Status] Error:", error);
    return errorResponse(
      "Failed to get sync status",
      500,
      "SYNC_STATUS_FAILED",
      { error: error.message }
    );
  }
}
```

## 📱 Mobile App: Servicio de Sincronización

### Servicio: `app/services/transferSyncService.ts`

```typescript
// peyo-pagos-app/app/services/transferSyncService.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '@/lib/supabase';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';
const SYNC_STORAGE_KEY = 'transfer_sync_status';

interface SyncStatus {
  hasSynced: boolean;
  needsSync: boolean;
  lastSyncAt: string | null;
  nextSyncAt: string | null;
  daysRemaining: number;
  status: 'pending' | 'syncing' | 'completed' | 'failed';
}

export class TransferSyncService {
  /**
   * Verificar si necesita sincronización
   */
  static async checkSyncStatus(): Promise<SyncStatus> {
    try {
      // 1. Obtener token de autenticación
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        throw new Error('No authenticated session');
      }

      // 2. Llamar al endpoint de estado
      const response = await fetch(`${API_BASE_URL}/api/v1/transfers/sync-incoming/status`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      // 3. Guardar estado en AsyncStorage
      await AsyncStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify(result.data));

      return result.data;

    } catch (error) {
      console.error('[TransferSync] Check status error:', error);

      // Fallback: leer desde AsyncStorage
      const cached = await AsyncStorage.getItem(SYNC_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }

      return {
        hasSynced: false,
        needsSync: true,
        lastSyncAt: null,
        nextSyncAt: null,
        daysRemaining: 0,
        status: 'pending'
      };
    }
  }

  /**
   * Ejecutar sincronización
   */
  static async executeSyncIfNeeded(): Promise<{
    executed: boolean;
    message: string;
    syncLogId?: string;
  }> {
    try {
      // 1. Verificar si necesita sincronización
      const status = await this.checkSyncStatus();

      if (!status.needsSync) {
        return {
          executed: false,
          message: `Sync not needed. Next sync in ${status.daysRemaining} days`
        };
      }

      // 2. Ejecutar sincronización
      console.log('[TransferSync] Starting sync...');

      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.access_token) {
        throw new Error('No authenticated session');
      }

      const response = await fetch(`${API_BASE_URL}/api/v1/transfers/sync-incoming`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();

      // 3. Actualizar estado local
      await AsyncStorage.setItem(SYNC_STORAGE_KEY, JSON.stringify({
        hasSynced: true,
        needsSync: false,
        lastSyncAt: new Date().toISOString(),
        nextSyncAt: null,
        daysRemaining: 5,
        status: 'syncing'
      }));

      console.log('[TransferSync] Sync started:', result.data);

      return {
        executed: true,
        message: result.data.message,
        syncLogId: result.data.syncLogId
      };

    } catch (error: any) {
      console.error('[TransferSync] Execute error:', error);
      throw error;
    }
  }

  /**
   * Limpiar estado local (útil para testing)
   */
  static async clearSyncStatus(): Promise<void> {
    await AsyncStorage.removeItem(SYNC_STORAGE_KEY);
  }
}
```

### Integración en `_layout.tsx` o `home.tsx`

```typescript
// peyo-pagos-app/app/(private)/_layout.tsx
import { TransferSyncService } from '@/app/services/transferSyncService';
import { useEffect, useState } from 'react';
import { useAuthStore } from '@/app/store/authStore';

export default function PrivateLayout() {
  const { user } = useAuthStore();
  const [syncExecuted, setSyncExecuted] = useState(false);

  useEffect(() => {
    // Ejecutar solo una vez cuando el usuario esté autenticado
    if (user && !syncExecuted) {
      executeSyncInBackground();
    }
  }, [user, syncExecuted]);

  const executeSyncInBackground = async () => {
    try {
      console.log('[App] Checking transfer sync status...');

      const result = await TransferSyncService.executeSyncIfNeeded();

      if (result.executed) {
        console.log('[App] ✅ Transfer sync started in background');
      } else {
        console.log('[App] ℹ️ Transfer sync not needed:', result.message);
      }

      setSyncExecuted(true);

    } catch (error) {
      console.error('[App] Transfer sync error:', error);
      // No bloquear la UI, solo loguear el error
    }
  };

  return (
    // ... tu layout normal
  );
}
```

## 🧪 Testing

### 1. Verificar estado de sincronización

```bash
# Desde la app o Postman
GET http://localhost:3000/api/v1/transfers/sync-incoming/status
Authorization: Bearer <token>

# Respuesta esperada:
{
  "success": true,
  "data": {
    "hasSynced": false,
    "needsSync": true,
    "lastSyncAt": null,
    "nextSyncAt": null,
    "daysRemaining": 0
  }
}
```

### 2. Ejecutar sincronización

```bash
POST http://localhost:3000/api/v1/transfers/sync-incoming
Authorization: Bearer <token>

# Respuesta esperada (inmediata):
{
  "success": true,
  "data": {
    "message": "Sync started in background",
    "syncLogId": "abc-123-...",
    "status": "syncing"
  }
}
```

### 3. Verificar después de 1 minuto

```bash
GET http://localhost:3000/api/v1/transfers/sync-incoming/status
Authorization: Bearer <token>

# Respuesta esperada:
{
  "success": true,
  "data": {
    "hasSynced": true,
    "needsSync": false,
    "lastSync": {
      "status": "completed",
      "recordsProcessed": 10,
      "recordsUpdated": 5
    },
    "nextSyncAt": "2025-10-18T...",
    "daysRemaining": 5
  }
}
```

## ✅ Beneficios de esta Arquitectura

1. ✅ **No bloquea la UI**: Retorna inmediatamente con código 202
2. ✅ **Persistencia**: Estado guardado en `sync_logs` table
3. ✅ **Control de frecuencia**: Solo ejecuta cada 5 días
4. ✅ **Verificación local**: App puede verificar estado sin hacer sync
5. ✅ **Histórico**: Tabla `sync_logs` mantiene registro de todas las ejecuciones
6. ✅ **Seguro**: Requiere autenticación JWT
7. ✅ **Escalable**: Proceso en background no afecta rendimiento

## 📝 Próximos Pasos

1. ✅ Crear migración para tabla `sync_logs`
2. ✅ Implementar endpoints POST y GET
3. ✅ Crear servicio en mobile app
4. ✅ Integrar en `_layout.tsx` o `home.tsx`
5. ✅ Testing end-to-end
