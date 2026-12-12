import type { Merchant } from '@/types';

import { MERCHANT_COORDS } from './mapPins';

// Only merchants visible in Figma so far (SB-015). Add more as screens are read.
export const merchants: Merchant[] = [
  {
    id: 'merchant-tiem-banh-a',
    coord: MERCHANT_COORDS['merchant-tiem-banh-a'],
    name: 'Tiệm Bánh A',
    distanceM: 450,
    pickupPoint: 'Điểm nhận A · ĐH Đà Nẵng · 450m',
    photo: require('@assets/images/store-bakery.jpg'),
  },
  {
    id: 'merchant-bep-xanh-campus',
    name: 'Bếp Xanh Campus',
    distanceM: 350,
    coord: MERCHANT_COORDS['merchant-bep-xanh-campus'],
  },
  { id: 'merchant-quay-rau-c', name: 'Quầy Rau C', coord: MERCHANT_COORDS['merchant-quay-rau-c'] }, // figma: no distance shown
  // Merchants of the free (0đ) dishes — see docs/06-MOCK-DATA.md.
  {
    id: 'merchant-hu-tieu-co-ba',
    name: 'Hủ Tiếu Cô Ba',
    distanceM: 280,
    coord: MERCHANT_COORDS['merchant-hu-tieu-co-ba'],
  },
  {
    id: 'merchant-banh-mi-ba-hai',
    name: 'Bánh Mì Bà Hai',
    distanceM: 190,
    coord: MERCHANT_COORDS['merchant-banh-mi-ba-hai'],
  },
  {
    id: 'merchant-xoi-chi-lan',
    name: 'Xôi Chị Lan',
    distanceM: 320,
    coord: MERCHANT_COORDS['merchant-xoi-chi-lan'],
  },
  {
    id: 'merchant-com-tam-sai-gon',
    name: 'Cơm Tấm Sài Gòn',
    distanceM: 410,
    coord: MERCHANT_COORDS['merchant-com-tam-sai-gon'],
  },
  {
    id: 'merchant-pho-ong-tu',
    name: 'Phở Ông Tư',
    distanceM: 520,
    coord: MERCHANT_COORDS['merchant-pho-ong-tu'],
  },
  {
    id: 'merchant-bun-hue-di-nam',
    name: 'Bún Huế Dì Năm',
    distanceM: 600,
    coord: MERCHANT_COORDS['merchant-bun-hue-di-nam'],
  },
  {
    id: 'merchant-chao-bac-sau',
    name: 'Cháo Bác Sáu',
    distanceM: 240,
    coord: MERCHANT_COORDS['merchant-chao-bac-sau'],
  },
  {
    id: 'merchant-bun-rieu-di-bay',
    name: 'Bún Riêu Dì Bảy',
    distanceM: 380,
    coord: MERCHANT_COORDS['merchant-bun-rieu-di-bay'],
  },
  {
    id: 'merchant-banh-cuon-co-huong',
    name: 'Bánh Cuốn Cô Hương',
    distanceM: 450,
    coord: MERCHANT_COORDS['merchant-banh-cuon-co-huong'],
  },
];
