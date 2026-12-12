import { api, ApiError, remoteOr } from '@/data/api/client';
import { storage } from '@/data/storage';
import type { Reservation } from '@/types';

import { simulateLatency } from './latency';

const KEY = 'savebite.reservations';

async function readAll(): Promise<Reservation[]> {
  return (await storage.get<Reservation[]>(KEY)) ?? [];
}

export const reservationRepository = {
  list(): Promise<Reservation[]> {
    return remoteOr(
      () => api<Reservation[]>('/api/reservations'),
      async () => {
        await simulateLatency();
        return readAll();
      },
    );
  },

  getById(id: string): Promise<Reservation | undefined> {
    return remoteOr(
      async () => {
        try {
          return await api<Reservation>(`/api/reservations/${encodeURIComponent(id)}`);
        } catch (e) {
          if (e instanceof ApiError && e.status === 404) return undefined;
          throw e;
        }
      },
      async () => {
        await simulateLatency();
        return (await readAll()).find((r) => r.id === id);
      },
    );
  },

  async setStatus(id: string, status: Reservation['status']): Promise<void> {
    await remoteOr(
      async () => {
        await api<Reservation>(`/api/reservations/${encodeURIComponent(id)}`, {
          method: 'PATCH',
          body: { status },
        });
      },
      async () => {
        await simulateLatency();
        const all = await readAll();
        await storage.set(
          KEY,
          all.map((x) => (x.id === id ? { ...x, status } : x)),
        );
      },
    );
  },

  /**
   * Server: decrements stock atomically (throws ApiError 409 `sold_out`). Offline mock: always succeeds.
   * First order is "SB-001" / "SB-A125" as in Figma; later ones count up.
   */
  create(input: {
    offerId: string;
    quantity: number;
    slotStart: string;
    slotEnd: string;
  }): Promise<Reservation> {
    return remoteOr(
      () =>
        api<Reservation>('/api/reservations', {
          method: 'POST',
          body: { offerId: input.offerId, quantity: input.quantity },
        }),
      async () => {
        await simulateLatency();
        const all = await readAll();
        const n = all.length + 1;
        const reservation: Reservation = {
          id: `res-${Date.now()}`,
          ...input,
          status: 'awaiting_pickup',
          ticketNo: `SB-${String(n).padStart(3, '0')}`,
          code: `SB-A${124 + n}`,
          createdAt: new Date().toISOString(),
        };
        await storage.set(KEY, [reservation, ...all]);
        return reservation;
      },
    );
  },
};
