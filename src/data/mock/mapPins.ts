// Demo coordinates around ĐH CNTT & Truyền thông Việt–Hàn, Đà Nẵng. The design labels them "Ghim mẫu" — merchant
// coordinates are NOT real (see the "Vị trí và khoảng cách tham khảo" disclosure). One merchant = one location on every
// screen (SB-016, 032, 039, 065); `merchant.coord` in merchants.ts reads from MERCHANT_COORDS.
export type LatLng = { latitude: number; longitude: number };

export const CAMPUS: LatLng = { latitude: 15.9755, longitude: 108.2528 };
export const USER_SPOT: LatLng = { latitude: 15.9749, longitude: 108.2523 }; // the blue dot (Figma: by the school icon)

export const MERCHANT_COORDS: Record<string, LatLng> = {
  'merchant-tiem-banh-a': { latitude: 15.9747, longitude: 108.2545 },
  'merchant-bep-xanh-campus': { latitude: 15.9761, longitude: 108.2517 },
  'merchant-quay-rau-c': { latitude: 15.9769, longitude: 108.2547 },
  // Merchants of the free (0đ) dishes — NOT part of the Figma map pins ("Bản đồ · 3"), so MAP_PINS stays unchanged.
  'merchant-hu-tieu-co-ba': { latitude: 15.9758, longitude: 108.2538 },
  'merchant-banh-mi-ba-hai': { latitude: 15.9742, longitude: 108.2531 },
  'merchant-xoi-chi-lan': { latitude: 15.9764, longitude: 108.2509 },
  'merchant-com-tam-sai-gon': { latitude: 15.9738, longitude: 108.2549 },
  'merchant-pho-ong-tu': { latitude: 15.9771, longitude: 108.2536 },
  'merchant-bun-hue-di-nam': { latitude: 15.9733, longitude: 108.2514 },
  'merchant-chao-bac-sau': { latitude: 15.9752, longitude: 108.2541 },
  'merchant-bun-rieu-di-bay': { latitude: 15.9766, longitude: 108.2522 },
  'merchant-banh-cuon-co-huong': { latitude: 15.9745, longitude: 108.2557 },
  'merchant-mi-quang-ba-tu': { latitude: 15.976, longitude: 108.2551 },
  'merchant-banh-xeo-co-lua': { latitude: 15.9736, longitude: 108.2533 },
  'merchant-bun-cha-ha-noi': { latitude: 15.9749, longitude: 108.2512 },
  'merchant-goi-cuon-chi-mai': { latitude: 15.9767, longitude: 108.2543 },
  'merchant-banh-bao-co-hong': { latitude: 15.9741, longitude: 108.2526 },
  'merchant-che-di-sau': { latitude: 15.9757, longitude: 108.256 },
  'merchant-banh-canh-chu-bay': { latitude: 15.973, longitude: 108.2542 },
  'merchant-bun-thit-nuong-anh-tin': { latitude: 15.9772, longitude: 108.2529 },
  'merchant-banh-beo-ba-lai': { latitude: 15.9754, longitude: 108.2519 },
  'merchant-trai-cay-co-nga': { latitude: 15.9744, longitude: 108.2537 },
};

// SB-016 shows one price pin per offer ("Bản đồ · 3"). Tiệm Bánh A has two offers: the second pin is nudged ~55 m north
// so the two pills do not overlap; the pickup point itself (SB-039 / SB-065) uses the exact merchant coordinate.
export const MAP_PINS = [
  { offerId: 'offer-banh-mi-men-tu-nhien', merchantId: 'merchant-tiem-banh-a', nudge: 0 },
  { offerId: 'offer-banh-sung-bo-bo-phap', merchantId: 'merchant-tiem-banh-a', nudge: 0.0005 },
  { offerId: 'offer-com-ga-ap-chao', merchantId: 'merchant-bep-xanh-campus', nudge: 0 },
].map((p) => ({
  offerId: p.offerId,
  latitude: MERCHANT_COORDS[p.merchantId].latitude + p.nudge,
  longitude: MERCHANT_COORDS[p.merchantId].longitude,
}));

export const INITIAL_DELTA = { latitudeDelta: 0.0075, longitudeDelta: 0.0075 };
