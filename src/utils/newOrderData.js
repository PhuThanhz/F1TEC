// Fake catalog có biến thể
export const productCatalog = [
  {
    id: 1,
    name: "Cá hồi tươi",
    variants: [
      { id: "small", name: "500g", price: 120000 },
      { id: "big", name: "1kg", price: 230000 }
    ]
  },
  {
    id: 2,
    name: "Tôm sú",
    variants: [
      { id: "medium", name: "1kg", price: 200000 },
      { id: "large", name: "2kg", price: 380000 }
    ]
  },
  {
    id: 3,
    name: "Sữa tươi",
    variants: [
      { id: "box", name: "Hộp 1L", price: 30000 },
      { id: "pack", name: "Thùng 12 hộp", price: 340000 }
    ]
  }
];

export const platformOptions = [
  { value: "website", label: "Website Lotus" },
  { value: "shopee", label: "Shopee" },
  { value: "lazada", label: "Lazada" },
  { value: "tiki", label: "Tiki" },
  { value: "sendo", label: "Sendo" }
];

export const sellerOptions = [
  { value: "Lotus Hải Sản", label: "Lotus Hải Sản" },
  { value: "Lotus Sữa & Bé", label: "Lotus Sữa & Bé" },
  { value: "Lotus Rau Củ", label: "Lotus Rau Củ" },
  { value: "Lotus Thịt Chế Biến", label: "Lotus Thịt Chế Biến" }
];

export const paymentOptions = [
  { value: "COD", label: "COD" },
  { value: "VNPAY", label: "VNPAY" },
  { value: "Momo", label: "Momo" },
  { value: "Chuyển khoản", label: "Chuyển khoản" },
  { value: "Thẻ ngân hàng", label: "Thẻ ngân hàng" }
];

export const shippingOptions = [
  { value: "GHTK", label: "GHTK" },
  { value: "GHN", label: "GHN" },
  { value: "Viettel Post", label: "Viettel Post" },
  { value: "J&T", label: "J&T" },
  { value: "Kerry", label: "Kerry" }
];

// Fake phí ship
export const shippingFees = {
  GHTK: 25000,
  GHN: 30000,
  "Viettel Post": 35000,
  "J&T": 28000,
  Kerry: 40000
};
