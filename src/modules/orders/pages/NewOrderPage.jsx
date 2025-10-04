import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import React from "react";
import {
  ArrowLeftIcon,
  CheckIcon,
  PlusIcon,
  XMarkIcon,
  ClipboardIcon,
  PlayIcon,
  PauseIcon,
  ShoppingBagIcon,
  UserIcon,
  TruckIcon,
  CreditCardIcon
} from "@heroicons/react/24/outline";
import { CalendarIcon } from "@heroicons/react/24/outline";

const productCatalog = [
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
  },
  // Thêm sản phẩm không có biến thể để demo
  {
    id: 4,
    name: "Bánh mì sandwich",
    price: 25000, // Giá mặc định cho sản phẩm không có variants
    variants: []
  }
];

const platformOptions = [
  { value: "website", label: "Website Lotus" },
  { value: "shopee", label: "Shopee" },
  { value: "lazada", label: "Lazada" },
  { value: "tiki", label: "Tiki" },
  { value: "sendo", label: "Sendo" }
];

const sellerOptions = [
  { value: "Lotus Hải Sản", label: "Lotus Hải Sản" },
  { value: "Lotus Sữa & Bé", label: "Lotus Sữa & Bé" },
  { value: "Lotus Rau Củ", label: "Lotus Rau Củ" },
  { value: "Lotus Thịt Chế Biến", label: "Lotus Thịt Chế Biến" }
];

const paymentOptions = [
  { value: "COD", label: "COD" },
  { value: "VNPAY", label: "VNPAY" },
  { value: "Momo", label: "Momo" },
  { value: "Chuyển khoản", label: "Chuyển khoản" },
  { value: "Thẻ ngân hàng", label: "Thẻ ngân hàng" }
];

const shippingOptions = [
  { value: "GHTK", label: "GHTK" },
  { value: "GHN", label: "GHN" },
  { value: "Viettel Post", label: "Viettel Post" },
  { value: "J&T", label: "J&T" },
  { value: "Kerry", label: "Kerry" }
];

const shippingFees = {
  GHTK: 25000,
  GHN: 30000,
  "Viettel Post": 35000,
  "J&T": 28000,
  Kerry: 40000
};

// Promotion options based on the image
const promotionOptions = [
  { id: 1, name: "Nhập mã khuyến mãi", type: "code" },
  { id: 2, name: "Nhập mã khuyến mãi", type: "code" }, // Duplicate in image, perhaps keep as is
  { id: 3, name: "Nhập mã khuyến mãi tùy ý", type: "custom_code" },
  { id: 4, name: "Đúng khuyến mãi chốt khách hàng thiết", type: "fixed" }
];

const additionalPromoCheckboxes = [
  { id: "gia", label: "Nhập giá" },
  { id: "khach_hang", label: "Khách hàng" },
  { id: "bang_gia", label: "Bằng giá" },
  { id: "bang_gia_mac_dinh", label: "Bằng giá mặc định" }
];

export default function NewOrderPage() {
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState("");
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customProduct, setCustomProduct] = useState({
    name: "",
    price: "",
    quantity: 1
  });

  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    email: "",
    address: "",
    platform: "website",
    seller: "Lotus Hải Sản",
    paymentMethod: "COD",
    shippingProvider: "GHTK",
    notes: "",
    paymentStatus: "unpaid"
  });

  const [discountCode, setDiscountCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [shippingFee, setShippingFee] = useState(shippingFees["GHTK"]);
  const [total, setTotal] = useState(0);

  // New states for promotion modal
  const [showPromotionModal, setShowPromotionModal] = useState(false);
  const [selectedPromotion, setSelectedPromotion] = useState(null);
  const [selectedAdditionalPromos, setSelectedAdditionalPromos] = useState([]);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const calculateTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  useEffect(() => setTotal(calculateTotal()), [cart]);

  useEffect(() => {
    setShippingFee(shippingFees[formData.shippingProvider] || 0);
  }, [formData.shippingProvider]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const addProductFromCatalog = () => {
    if (!selectedProduct) return;

    let newItem;
    if (selectedProduct.variants && selectedProduct.variants.length > 0) {
      // Sản phẩm có biến thể
      if (!selectedVariant) return;
      const variant = selectedProduct.variants.find(
        (v) => v.id === selectedVariant
      );
      if (!variant) return;
      newItem = {
        id: Date.now(),
        name: selectedProduct.name,
        variant: variant.name,
        price: variant.price,
        quantity: 1
      };
    } else {
      // Sản phẩm không có biến thể
      if (!selectedProduct.price) return; // Đảm bảo có giá
      newItem = {
        id: Date.now(),
        name: selectedProduct.name,
        price: selectedProduct.price,
        quantity: 1
      };
    }

    setCart((prev) => [...prev, newItem]);
    setSelectedProduct(null);
    setSelectedVariant("");
    setSearch("");
  };

  const addCustomProduct = () => {
    if (!customProduct.name || !customProduct.price) return;
    const newItem = {
      id: Date.now(),
      name: customProduct.name,
      price: Number(customProduct.price),
      quantity: customProduct.quantity
    };
    setCart((prev) => [...prev, newItem]);
    setCustomProduct({ name: "", price: "", quantity: 1 });
    setShowCustomModal(false);
  };

  const updateQuantity = (id, qty) =>
    setCart((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantity: Math.max(1, qty) } : i))
    );

  const removeItem = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const applyDiscount = () => {
    if (discountCode === "SALE10") setDiscount(total * 0.1);
    else {
      setDiscount(0);
      alert("Mã không hợp lệ");
    }
  };

  // New function to handle promotion selection
  const handlePromotionSelect = (promo) => {
    setSelectedPromotion(promo);
  };

  const handleAdditionalPromoToggle = (id) => {
    setSelectedAdditionalPromos((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const savePromotion = () => {
    if (selectedPromotion) {
      // Logic to apply promotion based on type
      if (
        selectedPromotion.type === "code" ||
        selectedPromotion.type === "custom_code"
      ) {
        // Use the existing discount code logic or enhance
        setDiscountCode(selectedPromotion.name); // Or prompt for code
        applyDiscount(); // Apply if valid
      } else if (selectedPromotion.type === "fixed") {
        // Apply fixed discount, e.g., 10% or fixed amount
        setDiscount(total * 0.1); // Example
      }
    }
    // Additional promos can adjust discount further if needed
    setShowPromotionModal(false);
    setSelectedPromotion(null);
    setSelectedAdditionalPromos([]);
  };

  const removePromotion = () => {
    setDiscount(0);
    setDiscountCode("");
    setSelectedPromotion(null);
    setSelectedAdditionalPromos([]);
  };

  const nextStep = () => {
    if (currentStep === 1 && cart.length === 0) return;
    if (
      currentStep === 2 &&
      (!formData.customerName || !formData.phone || !formData.address)
    )
      return;
    if (currentStep === 3 && !formData.paymentMethod) return;
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleTabClick = (stepNumber) => {
    // Optional: Add validation here if needed, e.g., only allow forward if previous completed
    setCurrentStep(stepNumber);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep < totalSteps) return;
    setShowConfirmModal(true);
  };

  const handleConfirmPayment = ({ paid, method, confirmOrder }) => {
    setShowConfirmModal(false);
    setLoading(true);

    const status = paid ? "paid" : "unpaid";
    const finalTotal = total - discount + shippingFee;

    setTimeout(() => {
      console.log("Đơn hàng:", {
        ...formData,
        id: Date.now().toString(),
        products: cart,
        total,
        discount,
        shippingFee,
        finalTotal,
        paymentStatus: status,
        paymentMethod: method,
        confirmed: confirmOrder
      });
      alert(
        `Đơn hàng đã được tạo (${
          status === "paid" ? "ĐÃ THANH TOÁN" : "CHƯA THANH TOÁN"
        })`
      );
      navigate("/orders");
      setLoading(false);
    }, 1000);
  };

  const formatPrice = (p) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(p);

  const filteredProducts = productCatalog.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const steps = [
    {
      number: 1,
      title: "Sản phẩm",
      icon: ShoppingBagIcon,
      description: "Chọn sản phẩm"
    },
    {
      number: 2,
      title: "Khách hàng",
      icon: UserIcon,
      description: "Thông tin KH"
    },
    {
      number: 3,
      title: "Vận chuyển",
      icon: TruckIcon,
      description: "Phương thức"
    },
    {
      number: 4,
      title: "Thanh toán",
      icon: CreditCardIcon,
      description: "Xác nhận"
    }
  ];

  // Preview data for right sidebar
  const previewData = {
    summary: [
      `Tiền hàng: ${formatPrice(total)}`,
      `Giảm giá: -${formatPrice(discount)}`,
      `Phí ship: ${formatPrice(shippingFee)}`,
      `Tổng: ${formatPrice(total - discount + shippingFee)}`
    ],
    details: [
      `Sản phẩm: ${cart.length} items`,
      `Khách: ${formData.customerName || "Chưa nhập"}`,
      `Địa chỉ: ${
        formData.address
          ? formData.address.substring(0, 30) + "..."
          : "Chưa nhập"
      }`,
      `Thanh toán: ${
        paymentOptions.find((opt) => opt.value === formData.paymentMethod)
          ?.label || "Chưa chọn"
      }`
    ]
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Center Main Form - Full width without left sidebar */}
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              disabled={loading}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Tạo đơn hàng
              </h1>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <div className="flex gap-1 p-2">
              {steps.map((step) => (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => handleTabClick(step.number)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    currentStep === step.number
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <step.icon className="w-4 h-4" />
                  {step.title}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Step 1: Sản phẩm */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold">Chọn sản phẩm</h3>
                <div className="space-y-4">
                  {/* Search */}
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Tìm sản phẩm..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                    {search && (
                      <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                        {filteredProducts.map((p) => (
                          <div
                            key={p.id}
                            onClick={() => {
                              setSelectedProduct(p);
                              setSearch(""); // Clear search to hide dropdown after selection
                            }}
                            className={`p-3 cursor-pointer hover:bg-blue-50 border-b border-gray-100 last:border-b-0 ${
                              selectedProduct?.id === p.id
                                ? "bg-blue-100 font-medium"
                                : ""
                            }`}
                          >
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="text-sm font-medium">{p.name}</p>
                                {p.variants && p.variants.length > 0 && (
                                  <p className="text-xs text-gray-500">
                                    Có biến thể
                                  </p>
                                )}
                              </div>
                              {p.price && (
                                <p className="text-sm font-medium text-green-600">
                                  {formatPrice(p.price)}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Variant Selection or Direct Add - Improved UI */}
                  <div className="pt-4">
                    {selectedProduct && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <div className="flex-1 bg-blue-50 p-3 rounded-lg">
                            <p className="text-sm font-medium text-blue-800">
                              {selectedProduct.name}
                            </p>
                            {selectedProduct.variants &&
                              selectedProduct.variants.length > 0 && (
                                <p className="text-xs text-blue-600">
                                  Chọn biến thể để thêm
                                </p>
                              )}
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProduct(null);
                              setSelectedVariant("");
                            }}
                            className="p-2 text-gray-500 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <XMarkIcon className="w-5 h-5" />
                          </button>
                        </div>

                        {selectedProduct.variants &&
                        selectedProduct.variants.length > 0 ? (
                          // Hiển thị select cho sản phẩm có biến thể
                          <div className="flex gap-3 items-center">
                            <select
                              value={selectedVariant}
                              onChange={(e) =>
                                setSelectedVariant(e.target.value)
                              }
                              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                            >
                              <option value="">-- Chọn biến thể --</option>
                              {selectedProduct.variants.map((v) => (
                                <option key={v.id} value={v.id}>
                                  {v.name} ({formatPrice(v.price)})
                                </option>
                              ))}
                            </select>
                            <button
                              type="button"
                              onClick={addProductFromCatalog}
                              disabled={!selectedVariant}
                              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2 text-sm font-medium"
                            >
                              <PlusIcon className="w-4 h-4" />
                              Thêm
                            </button>
                          </div>
                        ) : (
                          // Direct add button cho sản phẩm không có biến thể
                          <div className="flex gap-3 items-center">
                            <p className="text-sm text-gray-600 flex-1">
                              Giá: {formatPrice(selectedProduct.price)}
                            </p>
                            <button
                              type="button"
                              onClick={addProductFromCatalog}
                              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2 text-sm font-medium"
                            >
                              <PlusIcon className="w-4 h-4" />
                              Thêm
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Custom Product Button */}
                  <button
                    type="button"
                    onClick={() => setShowCustomModal(true)}
                    className="w-full px-6 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors text-sm font-medium text-gray-600 hover:text-blue-600 flex items-center justify-center gap-2"
                  >
                    <PlusIcon className="w-4 h-4" />
                    Thêm sản phẩm tùy ý
                  </button>

                  {/* Cart */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">
                      Giỏ hàng ({cart.length} sản phẩm)
                    </h4>
                    {cart.length === 0 ? (
                      <p className="text-sm text-gray-500 text-center py-8">
                        Chưa có sản phẩm nào
                      </p>
                    ) : (
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {cart.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex-1">
                              <p className="text-sm font-medium">{item.name}</p>
                              <p className="text-xs text-gray-500">
                                {item.variant || ""}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm font-medium">
                                {formatPrice(item.price)}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity - 1)
                                  }
                                  className="w-6 h-6 bg-white border rounded flex items-center justify-center text-gray-600 hover:text-gray-900"
                                >
                                  -
                                </button>
                                <span className="w-8 text-center text-sm">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(item.id, item.quantity + 1)
                                  }
                                  className="w-6 h-6 bg-white border rounded flex items-center justify-center text-gray-600 hover:text-gray-900"
                                >
                                  +
                                </button>
                              </div>
                              <p className="text-xs font-medium mt-1">
                                {formatPrice(item.price * item.quantity)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeItem(item.id)}
                              className="ml-2 p-1 text-red-600 hover:text-red-800"
                            >
                              <XMarkIcon className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Khách hàng */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Thông tin khách hàng
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Tên khách hàng <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="customerName"
                      value={formData.customerName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Số điện thoại <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Địa chỉ giao hàng <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Vận chuyển */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Vận chuyển & Thông tin khác
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Nền tảng
                    </label>
                    <select
                      name="platform"
                      value={formData.platform}
                      onChange={handleSelectChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    >
                      {platformOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Nhà bán
                    </label>
                    <select
                      name="seller"
                      value={formData.seller}
                      onChange={handleSelectChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    >
                      {sellerOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Đơn vị vận chuyển
                    </label>
                    <select
                      name="shippingProvider"
                      value={formData.shippingProvider}
                      onChange={handleSelectChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    >
                      {shippingOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Phương thức thanh toán
                    </label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleSelectChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    >
                      {paymentOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Ghi chú
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Thanh toán */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h3 className="text-lg font-semibold mb-4">
                  Thanh toán & Xác nhận
                </h3>
                <div className="space-y-4">
                  {/* Existing discount code input */}
                  <div className="flex gap-3 items-center">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder="Nhập mã khuyến mãi"
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    />
                    <button
                      type="button"
                      onClick={applyDiscount}
                      className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      Áp dụng
                    </button>
                  </div>

                  {/* New: Add Promotion Button */}
                  <button
                    type="button"
                    onClick={() => setShowPromotionModal(true)}
                    className="w-full px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center justify-center gap-2"
                  >
                    + Thêm khuyến mãi
                  </button>

                  {/* Promotion Summary if applied */}
                  {discount > 0 && (
                    <div className="bg-green-50 p-3 rounded-lg text-sm">
                      <div className="flex justify-between items-center">
                        <span>
                          Khuyến mãi đã áp dụng:{" "}
                          {discountCode || selectedPromotion?.name}
                        </span>
                        <button
                          type="button"
                          onClick={removePromotion}
                          className="text-red-600 hover:text-red-800 text-xs"
                        >
                          Xóa
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Tiền hàng</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-red-600">
                      <span>Giảm giá</span>
                      <span>-{formatPrice(discount)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Phí vận chuyển</span>
                      <span>{formatPrice(shippingFee)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold pt-2 border-t">
                      <span>Tổng tiền</span>
                      <span>{formatPrice(total - discount + shippingFee)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 border-t border-gray-200">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1 || loading}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Quay lại
              </button>
              <div className="flex gap-3">
                {currentStep === totalSteps ? (
                  <button
                    type="submit"
                    disabled={loading || cart.length === 0}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Đang tạo...
                      </>
                    ) : (
                      <>
                        <CalendarIcon className="w-4 h-4" />
                        Tạo đơn hàng
                      </>
                    )}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={loading}
                    className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Tiếp theo
                    <CheckIcon className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </main>

      {/* Right Sidebar - Order Summary */}
      <aside className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Tóm tắt đơn hàng</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {previewData.summary.map((item, i) => (
                <li key={i} className="flex items-center justify-between">
                  <span>{item.split(": ")[0]}</span>
                  <span className="font-medium">{item.split(": ")[1]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Chi tiết</h3>
            <ul className="space-y-2 text-xs text-gray-500">
              {previewData.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Sản phẩm trong giỏ</h3>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {cart.slice(0, 3).map((item) => (
                <div key={item.id} className="flex justify-between text-xs">
                  <span>
                    {item.name} x{item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
              {cart.length > 3 && (
                <p className="text-xs text-gray-500">
                  ... và {cart.length - 3} sản phẩm khác
                </p>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Custom Product Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Thêm sản phẩm tùy ý</h3>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Tên sản phẩm"
                value={customProduct.name}
                onChange={(e) =>
                  setCustomProduct({ ...customProduct, name: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
              <input
                type="number"
                placeholder="Giá (₫)"
                value={customProduct.price}
                onChange={(e) =>
                  setCustomProduct({ ...customProduct, price: e.target.value })
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
              <input
                type="number"
                placeholder="Số lượng"
                value={customProduct.quantity}
                onChange={(e) =>
                  setCustomProduct({
                    ...customProduct,
                    quantity: Number(e.target.value)
                  })
                }
                min={1}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowCustomModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={addCustomProduct}
                disabled={!customProduct.name || !customProduct.price}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Thêm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New: Promotion Modal */}
      {showPromotionModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[80vh] overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Thêm khuyến mãi</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-medium">Chọn loại khuyến mãi</p>
                {promotionOptions.map((promo) => (
                  <label
                    key={promo.id}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="promotionType"
                      value={promo.id}
                      checked={selectedPromotion?.id === promo.id}
                      onChange={() => handlePromotionSelect(promo)}
                      className="rounded border-gray-300 text-blue-600 h-4 w-4"
                    />
                    <span className="text-sm">{promo.name}</span>
                  </label>
                ))}
              </div>

              {selectedPromotion && (
                <div className="space-y-3 pt-4 border-t">
                  <p className="text-sm font-medium">Khuyến mãi thêm</p>
                  {additionalPromoCheckboxes.map((checkbox) => (
                    <label
                      key={checkbox.id}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedAdditionalPromos.includes(checkbox.id)}
                        onChange={() =>
                          handleAdditionalPromoToggle(checkbox.id)
                        }
                        className="rounded border-gray-300 text-blue-600 h-4 w-4"
                      />
                      <span className="text-sm">{checkbox.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowPromotionModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-900"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={savePromotion}
                disabled={!selectedPromotion}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Xác nhận đơn hàng</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, paymentStatus: "unpaid" })
                  }
                  className={`flex-1 py-3 border-2 rounded-lg transition-colors ${
                    formData.paymentStatus === "unpaid"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-300 text-gray-600"
                  }`}
                >
                  Thanh toán sau
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, paymentStatus: "paid" })
                  }
                  className={`flex-1 py-3 border-2 rounded-lg transition-colors ${
                    formData.paymentStatus === "paid"
                      ? "border-blue-500 bg-blue-50 text-blue-700"
                      : "border-gray-300 text-gray-600"
                  }`}
                >
                  Đã thanh toán
                </button>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-500 mb-1">Tổng tiền</p>
                <p className="text-lg font-bold">
                  {formatPrice(total - discount + shippingFee)}
                </p>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium">
                  Phương thức thanh toán
                </label>
                <select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleSelectChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                >
                  {paymentOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  defaultChecked
                  className="rounded border-gray-300 text-blue-600 h-4 w-4"
                />
                <span className="text-sm">Xác thực đơn hàng</span>
              </label>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={() =>
                  handleConfirmPayment({
                    paid: formData.paymentStatus === "paid",
                    method: formData.paymentMethod,
                    confirmOrder: true
                  })
                }
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Tạo đơn hàng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
