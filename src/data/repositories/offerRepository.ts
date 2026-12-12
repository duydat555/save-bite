import { api, ApiError, remoteOr } from '@/data/api/client';
import { merchants } from '@/data/mock/merchants';
import { offers } from '@/data/mock/offers';
import type { Merchant, Offer, OfferWithMerchant } from '@/types';

import { simulateLatency } from './latency';

function withMerchant(offer: Offer): OfferWithMerchant {
  const merchant = merchants.find((m) => m.id === offer.merchantId) as Merchant;
  return { ...offer, merchant };
}

/** Lower-case, accent-insensitive key so "banh mi" finds "Bánh mì". */
export const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase().trim();

// ---- API payloads (backend/src/index.ts) → app models: image URLs become expo-image sources ----
type ApiMerchant = Omit<Merchant, 'photo'> & { photo?: string };
type ApiOffer = Omit<OfferWithMerchant, 'image' | 'merchant'> & {
  image: string;
  merchant: ApiMerchant;
};

const fromApi = (o: ApiOffer): OfferWithMerchant => ({
  ...o,
  image: { uri: o.image },
  merchant: { ...o.merchant, photo: o.merchant.photo ? { uri: o.merchant.photo } : undefined },
});

export const offerRepository = {
  /** Search by offer title or merchant name (server-side when the API is configured). */
  search(query: string): Promise<OfferWithMerchant[]> {
    return remoteOr(
      async () =>
        (await api<ApiOffer[]>(`/api/offers/search?q=${encodeURIComponent(query)}`)).map(fromApi),
      async () => {
        await simulateLatency();
        const q = normalize(query);
        if (!q) return [];
        return offers
          .map(withMerchant)
          .filter((o) => normalize(o.title).includes(q) || normalize(o.merchant.name).includes(q));
      },
    );
  },

  list(): Promise<OfferWithMerchant[]> {
    return remoteOr(
      async () => (await api<ApiOffer[]>('/api/offers')).map(fromApi),
      async () => {
        await simulateLatency();
        return offers.map(withMerchant);
      },
    );
  },

  getById(id: string): Promise<OfferWithMerchant | undefined> {
    return remoteOr(
      async () => {
        try {
          return fromApi(await api<ApiOffer>(`/api/offers/${encodeURIComponent(id)}`));
        } catch (e) {
          if (e instanceof ApiError && e.status === 404) return undefined;
          throw e;
        }
      },
      async () => {
        await simulateLatency();
        const offer = offers.find((o) => o.id === id);
        return offer ? withMerchant(offer) : undefined;
      },
    );
  },
};
