import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeftIcon,
  XMarkIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  CurrencyDollarIcon,
  ClipboardDocumentCheckIcon,
  TruckIcon,
  PhotoIcon,
  CheckIcon,
  ShoppingBagIcon,
  MinusIcon
} from "@heroicons/react/24/outline";

const NewComboPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    description: "",
    images: [],
    price: "",
    comparePrice: "",
    continueSellingOutOfStock: false,
    sku: "",
    barcode: "",
    stock: "",
    weight: "",
    shippingEnabled: false,
    comboProducts: []
  });

  // Sidebar states
  const [displayChannels, setDisplayChannels] = useState({
    website: false,
    editProductList: false,
    haravanPOS: false,
    harasocial: false
  });

  const [noPromotion, setNoPromotion] = useState(false);
  const [productGroup, setProductGroup] = useState("");
  const [productCitation, setProductCitation] = useState("");

  const [availableProducts, setAvailableProducts] = useState([]);
  const [searchComboProduct, setSearchComboProduct] = useState("");
  const [showProductSearch, setShowProductSearch] = useState(false);

  // Mock data
  const brands = ["Lotus Japan", "Nissin", "Marumi", "Lotte", "Hakubaku"];
  const categories = [
    "Thực phẩm Nhật Bản",
    "Mì & Phở",
    "Rau củ đông lạnh",
    "Bánh kẹo",
    "Bỉm/Tã"
  ];

  const productGroups = [
    "Nhóm khuyến mãi",
    "Nhóm hot deal",
    "Nhóm sản phẩm mới",
    "Nhóm sản phẩm nổi bật"
  ];

  useEffect(() => {
    const mockProducts = [
      {
        id: 1,
        name: "Mì Nissin tôm chua cay",
        price: 15000,
        costPrice: 12000,
        stock: 197
      },
      {
        id: 2,
        name: "Bánh kẹo Lotus Japan",
        price: 25000,
        costPrice: 20000,
        stock: 199
      },
      {
        id: 3,
        name: "Rau củ đông lạnh Marumi",
        price: 35000,
        costPrice: 30000,
        stock: 45
      },
      { id: 4, name: "Phở Lò te", price: 20000, costPrice: 15000, stock: 120 }
    ];
    setAvailableProducts(mockProducts);
  }, []);

  const filteredAvailableProducts = availableProducts.filter((p) =>
    p.name.toLowerCase().includes(searchComboProduct.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const addComboProduct = (product) => {
    if (formData.comboProducts.find((cp) => cp.id === product.id)) {
      alert("Sản phẩm đã có trong combo!");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      comboProducts: [
        ...prev.comboProducts,
        { ...product, quantity: 1, costPrice: product.costPrice }
      ]
    }));
    setSearchComboProduct("");
    setShowProductSearch(false);
  };

  const updateComboQuantity = (id, quantity) => {
    setFormData((prev) => ({
      ...prev,
      comboProducts: prev.comboProducts.map((cp) =>
        cp.id === id ? { ...cp, quantity } : cp
      )
    }));
  };

  const updateCostPrice = (id, costPrice) => {
    setFormData((prev) => ({
      ...prev,
      comboProducts: prev.comboProducts.map((cp) =>
        cp.id === id ? { ...cp, costPrice: parseInt(costPrice) || 0 } : cp
      )
    }));
  };

  const removeComboProduct = (id) => {
    setFormData((prev) => ({
      ...prev,
      comboProducts: prev.comboProducts.filter((cp) => cp.id !== id)
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36)
    }));
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...newImages]
    }));
  };

  const removeImage = (id) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img.id !== id)
    }));
  };

  const calculateTotalCost = () => {
    return formData.comboProducts.reduce(
      (total, cp) => total + (cp.costPrice || 0) * cp.quantity,
      0
    );
  };

  const calculateTotalSell = () => {
    return formData.comboProducts.reduce(
      (total, cp) => total + cp.price * cp.quantity,
      0
    );
  };

  const handleDecrementStock = () => {
    setFormData((prev) => ({
      ...prev,
      stock: prev.stock ? (parseInt(prev.stock) - 1).toString() : "0"
    }));
  };

  const handleIncrementStock = () => {
    setFormData((prev) => ({
      ...prev,
      stock: prev.stock ? (parseInt(prev.stock) + 1).toString() : "1"
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.comboProducts.length === 0 || !formData.name.trim()) {
      alert("Vui lòng chọn sản phẩm và điền tên combo!");
      return;
    }
    console.log("Tạo combo:", formData);
    alert("Combo đã được tạo thành công!");
    navigate("/products/all");
  };

  const handleDisplayChannelChange = (channel) => {
    setDisplayChannels((prev) => ({
      ...prev,
      [channel]: !prev[channel]
    }));
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/products/all")}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Tạo combo</h1>
        </div>

        <div className="flex gap-6">
          {/* Main Content */}
          <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Thông tin chung */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ClipboardDocumentCheckIcon className="w-5 h-5 text-gray-500" />
                  Thông tin chung
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tên sản phẩm <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      placeholder="VD: Combo Mì Nissin + Bánh kẹo"
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Thương hiệu <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="brand"
                        value={formData.brand}
                        onChange={handleInputChange}
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      >
                        <option value="">Chọn thương hiệu</option>
                        {brands.map((brand) => (
                          <option key={brand} value={brand}>
                            {brand}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Loại sản phẩm <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      >
                        <option value="">Chọn loại sản phẩm</option>
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mô tả sản phẩm
                    </label>
                    <div className="border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 transition-all">
                      <div className="flex items-center gap-1 mb-2 text-xs text-gray-500">
                        <button
                          type="button"
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          B
                        </button>
                        <button
                          type="button"
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          I
                        </button>
                        <button
                          type="button"
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          U
                        </button>
                        <button
                          type="button"
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          S
                        </button>
                        <button
                          type="button"
                          className="p-1 hover:bg-gray-100 rounded"
                        >
                          X
                        </button>
                        {/* Add more toolbar buttons as needed */}
                      </div>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        rows={3}
                        placeholder="Nhập mô tả chi tiết về combo..."
                        className="w-full border-0 focus:ring-0 resize-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Hình ảnh sản phẩm */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <PhotoIcon className="w-5 h-5 text-gray-500" />
                  Hình ảnh sản phẩm
                </h3>
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-3">
                    {formData.images.map((img) => (
                      <div
                        key={img.id}
                        className="relative w-20 h-20 rounded overflow-hidden border-2 border-gray-200 group"
                      >
                        <img
                          src={img.preview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(img.id)}
                          className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <XMarkIcon className="w-5 h-5 text-white" />
                        </button>
                      </div>
                    ))}
                    <label className="w-20 h-20 border-2 border-dashed border-gray-300 rounded flex items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                      <PlusIcon className="w-5 h-5 text-gray-400" />
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <p className="text-xs text-gray-500">
                    Tải lên tối đa 10 ảnh. Ảnh đầu tiên là đại diện.
                  </p>
                </div>
              </div>

              {/* Giá sản phẩm */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <CurrencyDollarIcon className="w-5 h-5 text-gray-500" />
                  Giá sản phẩm
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Giá bán <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleInputChange}
                        required
                        placeholder="0"
                        className="w-full border border-gray-300 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                        VNĐ
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Giá so sánh
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name="comparePrice"
                        value={formData.comparePrice}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full border border-gray-300 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                        VNĐ
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quản lý tồn kho */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <ClipboardDocumentCheckIcon className="w-5 h-5 text-gray-500" />
                  Quản lý tồn kho
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        SKU
                      </label>
                      <input
                        type="text"
                        name="sku"
                        value={formData.sku}
                        onChange={handleInputChange}
                        placeholder="VD: COMBO-001"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Barcode
                      </label>
                      <input
                        type="text"
                        name="barcode"
                        value={formData.barcode}
                        onChange={handleInputChange}
                        placeholder="VD: 8934567890123"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="continueSellingOutOfStock"
                      checked={formData.continueSellingOutOfStock}
                      onChange={handleInputChange}
                      className="rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Đồng ý cho đặt hàng khi hết hàng
                    </span>
                  </label>

                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm font-medium text-gray-700">
                      <span>Tồn kho khả dụng</span>
                    </div>
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        type="button"
                        onClick={handleDecrementStock}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <MinusIcon className="w-4 h-4 text-gray-500" />
                      </button>
                      <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleInputChange}
                        className="w-full border-0 p-3 text-center focus:ring-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <button
                        type="button"
                        onClick={handleIncrementStock}
                        className="p-2 hover:bg-gray-100 transition-colors"
                      >
                        <PlusIcon className="w-4 h-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Vận chuyển */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <TruckIcon className="w-5 h-5 text-gray-500" />
                  Vận chuyển
                </h3>
                <div className="space-y-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="shippingEnabled"
                      checked={formData.shippingEnabled}
                      onChange={handleInputChange}
                      className="rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Cho phép giao hàng
                    </span>
                  </label>
                  {formData.shippingEnabled && (
                    <div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Khối lượng
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            name="weight"
                            value={formData.weight}
                            onChange={handleInputChange}
                            placeholder="0"
                            className="w-full border border-gray-300 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                            grams
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => navigate("/products/all")}
                  className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      console.log("Save as draft:", formData);
                      alert("Đã lưu nháp!");
                    }}
                    className="px-6 py-2.5 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    Lưu nháp
                  </button>
                  <button
                    type="submit"
                    disabled={formData.comboProducts.length === 0}
                    className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium disabled:opacity-50"
                  >
                    Tạo combo
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <aside className="w-80 bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6">
            {/* Nhóm sản phẩm */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Nhóm sản phẩm
              </h3>
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Chọn nhóm
                </label>
                <select
                  value={productGroup}
                  onChange={(e) => setProductGroup(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                >
                  <option value="">Chọn nhóm sản phẩm</option>
                  {productGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Khuyến mãi */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Khuyến mãi
              </h3>
              <div className="space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={noPromotion}
                    onChange={(e) => setNoPromotion(e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Không áp dụng khuyến mãi
                  </span>
                </label>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default NewComboPage;
