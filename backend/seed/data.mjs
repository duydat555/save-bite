// Nguồn dữ liệu seed cho D1. Mirror src/data/mock/* của app (3 merchant + 5 offer lấy từ Figma) + các món 0đ.
// `image` là đường dẫn tương đối dưới assets/images/ (deploy.mjs copy vào public/img/).
export const merchants = [
  { id: 'merchant-tiem-banh-a', name: 'Tiệm Bánh A', distanceM: 450, pickupPoint: 'Điểm nhận A · ĐH Đà Nẵng · 450m', photo: 'store-bakery.jpg', lat: 15.9747, lng: 108.2545 },
  { id: 'merchant-bep-xanh-campus', name: 'Bếp Xanh Campus', distanceM: 350, lat: 15.9761, lng: 108.2517 },
  { id: 'merchant-quay-rau-c', name: 'Quầy Rau C', lat: 15.9769, lng: 108.2547 },
  // --- Merchant của các món 0đ (toạ độ mẫu quanh khu học xá, không phải địa chỉ thật) ---
  { id: 'merchant-hu-tieu-co-ba', name: 'Hủ Tiếu Cô Ba', distanceM: 280, lat: 15.9758, lng: 108.2538 },
  { id: 'merchant-banh-mi-ba-hai', name: 'Bánh Mì Bà Hai', distanceM: 190, lat: 15.9742, lng: 108.2531 },
  { id: 'merchant-xoi-chi-lan', name: 'Xôi Chị Lan', distanceM: 320, lat: 15.9764, lng: 108.2509 },
  { id: 'merchant-com-tam-sai-gon', name: 'Cơm Tấm Sài Gòn', distanceM: 410, lat: 15.9738, lng: 108.2549 },
  { id: 'merchant-pho-ong-tu', name: 'Phở Ông Tư', distanceM: 520, lat: 15.9771, lng: 108.2536 },
  { id: 'merchant-bun-hue-di-nam', name: 'Bún Huế Dì Năm', distanceM: 600, lat: 15.9733, lng: 108.2514 },
  { id: 'merchant-chao-bac-sau', name: 'Cháo Bác Sáu', distanceM: 240, lat: 15.9752, lng: 108.2541 },
  { id: 'merchant-bun-rieu-di-bay', name: 'Bún Riêu Dì Bảy', distanceM: 380, lat: 15.9766, lng: 108.2522 },
  { id: 'merchant-banh-cuon-co-huong', name: 'Bánh Cuốn Cô Hương', distanceM: 450, lat: 15.9745, lng: 108.2557 },
  // --- Đợt 2: đa dạng món (Đà Nẵng, Hà Nội, Sài Gòn) ---
  { id: 'merchant-mi-quang-ba-tu', name: 'Mì Quảng Bà Tư', distanceM: 330, lat: 15.976, lng: 108.2551 },
  { id: 'merchant-banh-xeo-co-lua', name: 'Bánh Xèo Cô Lụa', distanceM: 470, lat: 15.9736, lng: 108.2533 },
  { id: 'merchant-bun-cha-ha-noi', name: 'Bún Chả Hà Nội 36', distanceM: 290, lat: 15.9749, lng: 108.2512 },
  { id: 'merchant-goi-cuon-chi-mai', name: 'Gỏi Cuốn Chị Mai', distanceM: 360, lat: 15.9767, lng: 108.2543 },
  { id: 'merchant-banh-bao-co-hong', name: 'Bánh Bao Cô Hồng', distanceM: 210, lat: 15.9741, lng: 108.2526 },
  { id: 'merchant-che-di-sau', name: 'Chè Dì Sáu', distanceM: 430, lat: 15.9757, lng: 108.256 },
  { id: 'merchant-banh-canh-chu-bay', name: 'Bánh Canh Cua Chú Bảy', distanceM: 540, lat: 15.973, lng: 108.2542 },
  { id: 'merchant-bun-thit-nuong-anh-tin', name: 'Bún Thịt Nướng Anh Tín', distanceM: 390, lat: 15.9772, lng: 108.2529 },
  { id: 'merchant-banh-beo-ba-lai', name: 'Bánh Bèo Bà Lài', distanceM: 260, lat: 15.9754, lng: 108.2519 },
  { id: 'merchant-trai-cay-co-nga', name: 'Trái Cây Cô Nga', distanceM: 180, lat: 15.9744, lng: 108.2537 },
];

export const offers = [
  { id: 'offer-banh-mi-men-tu-nhien', merchantId: 'merchant-tiem-banh-a', title: 'Bánh mì men tự nhiên', category: 'bakery', priceVnd: 25000, stock: 3, start: '17:00', end: '18:00', image: 'offers/bread-sourdough.jpg' },
  { id: 'offer-banh-sung-bo-bo-phap', merchantId: 'merchant-tiem-banh-a', title: 'Bánh sừng bò bơ Pháp', category: 'bakery', priceVnd: 30000, stock: 2, start: '17:00', end: '18:00', image: 'offers/croissant.jpg' },
  { id: 'offer-com-ga-ap-chao', merchantId: 'merchant-bep-xanh-campus', title: 'Cơm gà áp chảo & rau củ', category: 'meal', priceVnd: 35000, stock: 4, start: '17:30', end: '19:00', image: 'offers/chicken-rice-thumb.jpg' },
  { id: 'offer-combo-rau-cu', merchantId: 'merchant-quay-rau-c', title: 'Combo rau củ tươi trong ngày', category: 'produce', priceVnd: 30000, stock: 5, start: '16:00', end: '17:30', image: 'offers/veggie-combo-thumb.jpg' },
  { id: 'offer-tui-banh-bat-ngo', merchantId: 'merchant-tiem-banh-a', title: 'Túi bánh bất ngờ', category: 'surprise', priceVnd: 29000, stock: 2, unit: 'túi', listTitle: 'Túi bánh bất ngờ cuối ngày', start: '18:00', end: '19:00', image: 'surprise-bag.png' },
  // --- Món 0đ (cứu thực phẩm cuối ngày, tặng miễn phí) ---
  { id: 'offer-hu-tieu-nam-vang', merchantId: 'merchant-hu-tieu-co-ba', title: 'Hủ tiếu Nam Vang', category: 'meal', priceVnd: 0, stock: 6, start: '20:00', end: '21:00', image: 'offers/free/hu-tieu.jpg' },
  { id: 'offer-banh-mi-thit-0d', merchantId: 'merchant-banh-mi-ba-hai', title: 'Bánh mì thịt nguội', category: 'bakery', priceVnd: 0, stock: 8, start: '19:30', end: '20:30', image: 'offers/free/banh-mi.jpg' },
  { id: 'offer-xoi-ga-xe', merchantId: 'merchant-xoi-chi-lan', title: 'Xôi gà xé hành phi', category: 'meal', priceVnd: 0, stock: 5, start: '19:00', end: '20:00', image: 'offers/free/xoi.jpg' },
  { id: 'offer-com-tam-suon', merchantId: 'merchant-com-tam-sai-gon', title: 'Cơm tấm sườn bì chả', category: 'meal', priceVnd: 0, stock: 4, start: '20:30', end: '21:30', image: 'offers/free/com-tam.jpg' },
  { id: 'offer-pho-bo-tai', merchantId: 'merchant-pho-ong-tu', title: 'Phở bò tái', category: 'meal', priceVnd: 0, stock: 5, start: '20:00', end: '21:00', image: 'offers/free/pho.jpg' },
  { id: 'offer-bun-bo-hue', merchantId: 'merchant-bun-hue-di-nam', title: 'Bún bò Huế', category: 'meal', priceVnd: 0, stock: 3, start: '20:00', end: '21:00', image: 'offers/free/bun-bo-hue.jpg' },
  { id: 'offer-chao-long', merchantId: 'merchant-chao-bac-sau', title: 'Cháo lòng', category: 'meal', priceVnd: 0, stock: 7, start: '19:30', end: '20:30', image: 'offers/free/chao.jpg' },
  { id: 'offer-bun-rieu-cua', merchantId: 'merchant-bun-rieu-di-bay', title: 'Bún riêu cua', category: 'meal', priceVnd: 0, stock: 4, start: '19:00', end: '20:00', image: 'offers/free/bun-rieu.jpg' },
  { id: 'offer-banh-cuon-nong', merchantId: 'merchant-banh-cuon-co-huong', title: 'Bánh cuốn nhân thịt', category: 'meal', priceVnd: 0, stock: 6, start: '18:30', end: '19:30', image: 'offers/free/banh-cuon.jpg' },
  // --- Đợt 2: đa dạng món, có cả món 0đ và món giá thấp ---
  { id: 'offer-mi-quang', merchantId: 'merchant-mi-quang-ba-tu', title: 'Mì Quảng', category: 'meal', priceVnd: 0, stock: 5, start: '19:00', end: '20:00', image: 'offers/free/mi-quang.jpg' },
  { id: 'offer-banh-xeo', merchantId: 'merchant-banh-xeo-co-lua', title: 'Bánh xèo tôm thịt', category: 'meal', priceVnd: 0, stock: 4, start: '19:30', end: '20:30', image: 'offers/free/banh-xeo.jpg' },
  { id: 'offer-bun-cha', merchantId: 'merchant-bun-cha-ha-noi', title: 'Bún chả Hà Nội', category: 'meal', priceVnd: 0, stock: 3, start: '20:00', end: '21:00', image: 'offers/free/bun-cha.jpg' },
  { id: 'offer-banh-beo', merchantId: 'merchant-banh-beo-ba-lai', title: 'Bánh bèo chén', category: 'meal', priceVnd: 0, stock: 8, start: '18:30', end: '19:30', image: 'offers/free/banh-beo.jpg' },
  { id: 'offer-trai-cay-cat-san', merchantId: 'merchant-trai-cay-co-nga', title: 'Trái cây cắt sẵn', category: 'produce', priceVnd: 0, stock: 6, start: '20:00', end: '21:30', image: 'offers/free/trai-cay.jpg' },
  { id: 'offer-goi-cuon-tom', merchantId: 'merchant-goi-cuon-chi-mai', title: 'Gỏi cuốn tôm thịt', category: 'meal', priceVnd: 15000, stock: 6, start: '18:00', end: '19:00', image: 'offers/free/goi-cuon.jpg' },
  { id: 'offer-banh-bao-nhan-thit', merchantId: 'merchant-banh-bao-co-hong', title: 'Bánh bao nhân thịt', category: 'bakery', priceVnd: 12000, stock: 7, start: '18:30', end: '19:30', image: 'offers/free/banh-bao.jpg' },
  { id: 'offer-che-dau-xanh', merchantId: 'merchant-che-di-sau', title: 'Chè đậu xanh nha đam', category: 'meal', priceVnd: 10000, stock: 5, start: '19:00', end: '20:00', image: 'offers/free/che.jpg' },
  { id: 'offer-banh-canh-cua', merchantId: 'merchant-banh-canh-chu-bay', title: 'Bánh canh cua', category: 'meal', priceVnd: 20000, stock: 4, start: '19:30', end: '20:30', image: 'offers/free/banh-canh.jpg' },
  { id: 'offer-bun-thit-nuong', merchantId: 'merchant-bun-thit-nuong-anh-tin', title: 'Bún thịt nướng', category: 'meal', priceVnd: 25000, stock: 3, start: '19:00', end: '20:00', image: 'offers/free/bun-thit-nuong.jpg' },
];

export const demoUser = {
  id: 'user-minh-anh',
  email: 'minhanh@example.com',
  displayName: 'Minh Anh',
  area: 'Đà Nẵng · Khu học xá',
  password: 'savebite',
};
