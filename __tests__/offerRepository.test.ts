import { offerRepository } from '@/data/repositories/offerRepository';
import { toCardProps } from '@/features/discovery/offerPresenter';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('@/data/repositories/latency', () => ({ simulateLatency: () => Promise.resolve() }));

describe('offerRepository', () => {
  it('has free (0đ) dishes such as hủ tiếu and bánh mì', async () => {
    const free = (await offerRepository.list()).filter((o) => o.priceVnd === 0);
    expect(free.map((o) => o.title)).toEqual(
      expect.arrayContaining(['Hủ tiếu Nam Vang', 'Bánh mì thịt nguội']),
    );
    expect(free.length).toBeGreaterThanOrEqual(14);
  });

  it('lists offers joined with their merchant', async () => {
    const list = await offerRepository.list();
    expect(list).toHaveLength(24); // 5 Figma offers + 9 free (0đ) dishes + 10 more
    expect(list.slice(0, 5).map((o) => o.id)).toContain('offer-banh-mi-men-tu-nhien');
    expect(list.every((o) => o.merchant?.id === o.merchantId)).toBe(true);
  });

  it('matches the SB-015 card text exactly', async () => {
    const offer = await offerRepository.getById('offer-banh-mi-men-tu-nhien');
    expect(offer).toBeDefined();
    const card = toCardProps(offer!);
    expect(card.stockLabel).toBe('Còn 3 phần');
    expect(card.merchantLine).toBe('Tiệm Bánh A · 450m');
    expect(card.pickupLabel).toBe('Nhận 17:00–18:00');
    expect(card.priceLabel).toBe('25.000đ');
  });

  it('searches accent-insensitively by title or merchant', async () => {
    expect((await offerRepository.search('banh mi')).map((o) => o.id)).toContain(
      'offer-banh-mi-men-tu-nhien',
    );
    expect(await offerRepository.search('COM GA')).toHaveLength(1);
    expect(await offerRepository.search('bánh chay')).toHaveLength(0);
  });

  it('returns undefined for an unknown offer', async () => {
    expect(await offerRepository.getById('nope')).toBeUndefined();
  });
});
