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
];

export const demoUser = {
  id: 'user-minh-anh',
  email: 'minhanh@example.com',
  displayName: 'Minh Anh',
  area: 'Đà Nẵng · Khu học xá',
  password: 'savebite',
};
