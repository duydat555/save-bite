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
  {
    id: 'merchant-mi-quang-ba-tu',
    name: 'Mì Quảng Bà Tư',
    distanceM: 330,
    coord: MERCHANT_COORDS['merchant-mi-quang-ba-tu'],
  },
  {
    id: 'merchant-banh-xeo-co-lua',
    name: 'Bánh Xèo Cô Lụa',
    distanceM: 470,
    coord: MERCHANT_COORDS['merchant-banh-xeo-co-lua'],
  },
  {
    id: 'merchant-bun-cha-ha-noi',
    name: 'Bún Chả Hà Nội 36',
    distanceM: 290,
    coord: MERCHANT_COORDS['merchant-bun-cha-ha-noi'],
  },
  {
    id: 'merchant-goi-cuon-chi-mai',
    name: 'Gỏi Cuốn Chị Mai',
    distanceM: 360,
    coord: MERCHANT_COORDS['merchant-goi-cuon-chi-mai'],
  },
  {
    id: 'merchant-banh-bao-co-hong',
    name: 'Bánh Bao Cô Hồng',
    distanceM: 210,
    coord: MERCHANT_COORDS['merchant-banh-bao-co-hong'],
  },
  {
    id: 'merchant-che-di-sau',
    name: 'Chè Dì Sáu',
    distanceM: 430,
    coord: MERCHANT_COORDS['merchant-che-di-sau'],
  },
  {
    id: 'merchant-banh-canh-chu-bay',
    name: 'Bánh Canh Cua Chú Bảy',
    distanceM: 540,
    coord: MERCHANT_COORDS['merchant-banh-canh-chu-bay'],
  },
  {
    id: 'merchant-bun-thit-nuong-anh-tin',
    name: 'Bún Thịt Nướng Anh Tín',
    distanceM: 390,
    coord: MERCHANT_COORDS['merchant-bun-thit-nuong-anh-tin'],
  },
  {
    id: 'merchant-banh-beo-ba-lai',
    name: 'Bánh Bèo Bà Lài',
    distanceM: 260,
    coord: MERCHANT_COORDS['merchant-banh-beo-ba-lai'],
  },
  {
    id: 'merchant-trai-cay-co-nga',
    name: 'Trái Cây Cô Nga',
    distanceM: 180,
    coord: MERCHANT_COORDS['merchant-trai-cay-co-nga'],
  },
];
