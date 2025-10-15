import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeftIcon,
  XMarkIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  ClipboardDocumentCheckIcon,
  TruckIcon,
  PhotoIcon,
  MinusIcon,
  CheckIcon
} from "@heroicons/react/24/outline";

const NewProductPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    description: "",
    images: [],
    type: "single",
    price: "",
    comparePrice: "",
    lotNumber: "",
    profitMargin: "",
    profit: "",
    basicUnit: "",
    useMultipleUnits: false,
    sellingUnits: [],
    variantOptions: [],
    variants: [],
    hasInventoryManagement: false,
    continueSellingOutOfStock: false,
    sku: "",
    barcode: "",
    stock: "",
    weight: "",
    shippingEnabled: false,
    seoTitle: "",
    seoMetaDesc: "",
    seoSlug: ""
  });

  // Modal state for adding new attribute name
  const [showAddAttributeModal, setShowAddAttributeModal] = useState(false);
  const [newAttributeName, setNewAttributeName] = useState("");

  // Warehouse search state for return warehouse
  const [returnWarehouseSearch, setReturnWarehouseSearch] = useState("");
  const [selectedReturnWarehouse, setSelectedReturnWarehouse] = useState("");

  const categories = [
    "Thực phẩm Nhật Bản",
    "Mì & Phở",
    "Rau củ đông lạnh",
    "Bánh kẹo"
  ];
  const brands = ["Lotus Japan", "Nissin", "Marumi", "Lotte"];

  const presets = [
    { name: "Kích thước", values: ["S", "M", "L", "XL"] },
    { name: "Màu sắc", values: ["Đỏ", "Xanh", "Đen", "Trắng"] },
    { name: "Hương vị", values: ["Tôm", "Gà", "Bò"] }
  ];

  // Mock warehouses for demo
  const warehouses = [
    { id: 1, name: "Kho Hà Nội", address: "123 Đường ABC, Hà Nội" },
    { id: 2, name: "Kho TP.HCM", address: "456 Đường XYZ, TP.HCM" },
    { id: 3, name: "Kho Đà Nẵng", address: "789 Đường DEF, Đà Nẵng" }
  ];

  const filteredWarehouses = warehouses.filter((w) =>
    w.name.toLowerCase().includes(returnWarehouseSearch.toLowerCase())
  );

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      file,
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

  const handleVariantToggle = (checked) => {
    setFormData((prev) => ({
      ...prev,
      type: checked ? "variant" : "single",
      variants: checked ? [] : [],
      variantOptions: checked ? [] : [],
      useMultipleUnits: checked ? false : prev.useMultipleUnits,
      sellingUnits: checked ? [] : prev.sellingUnits
    }));
  };

  const handlePresetSelect = (e) => {
    const selectedName = e.target.value;
    if (selectedName === "add-new") {
      openAddAttributeModal();
      e.target.value = ""; // Reset dropdown
      return;
    }
    if (selectedName) {
      const preset = presets.find((p) => p.name === selectedName);
      if (preset) {
        setFormData((prev) => ({
          ...prev,
          variantOptions: [...prev.variantOptions, { ...preset }]
        }));
      }
      e.target.value = ""; // Reset dropdown
    }
  };

  const openAddAttributeModal = () => {
    setNewAttributeName("");
    setShowAddAttributeModal(true);
  };

  const closeAddAttributeModal = () => {
    setShowAddAttributeModal(false);
  };

  const handleAddAttribute = () => {
    if (newAttributeName.trim()) {
      setFormData((prev) => ({
        ...prev,
        variantOptions: [
          ...prev.variantOptions,
          { name: newAttributeName.trim(), values: [] }
        ]
      }));
      closeAddAttributeModal();
    }
  };

  const updateVariantOptionName = (index, value) => {
    setFormData((prev) => ({
      ...prev,
      variantOptions: prev.variantOptions.map((opt, i) =>
        i === index ? { ...opt, name: value } : opt
      )
    }));
  };

  const addVariantValue = (optionIndex) => {
    setFormData((prev) => ({
      ...prev,
      variantOptions: prev.variantOptions.map((opt, i) =>
        i === optionIndex ? { ...opt, values: [...opt.values, ""] } : opt
      )
    }));
  };

  const updateVariantValue = (optionIndex, valueIndex, value) => {
    setFormData((prev) => ({
      ...prev,
      variantOptions: prev.variantOptions.map((opt, i) =>
        i === optionIndex
          ? {
              ...opt,
              values: opt.values.map((v, vi) => (vi === valueIndex ? value : v))
            }
          : opt
      )
    }));
  };

  const removeVariantValue = (optionIndex, valueIndex) => {
    setFormData((prev) => ({
      ...prev,
      variantOptions: prev.variantOptions.map((opt, i) =>
        i === optionIndex
          ? { ...opt, values: opt.values.filter((_, vi) => vi !== valueIndex) }
          : opt
      )
    }));
  };

  const removeVariantOption = (index) => {
    setFormData((prev) => ({
      ...prev,
      variantOptions: prev.variantOptions.filter((_, i) => i !== index)
    }));
  };

  const generateVariants = () => {
    const {
      variantOptions,
      basicUnit,
      useMultipleUnits,
      price,
      comparePrice,
      stock,
      sellingUnits
    } = formData;
    if (
      variantOptions.length === 0 ||
      variantOptions.some((opt) => opt.values.length === 0) ||
      !basicUnit
    )
      return;

    const combinations = variantOptions.reduce(
      (acc, option) => {
        const newCombinations = [];
        acc.forEach((combo) => {
          option.values.forEach((value) => {
            if (value.trim()) {
              newCombinations.push([...combo, { name: option.name, value }]);
            }
          });
        });
        return newCombinations;
      },
      [[]]
    );

    const baseSellingUnits = useMultipleUnits
      ? sellingUnits.map((u) => ({ ...u, id: Math.random().toString(36) }))
      : [
          {
            id: Math.random().toString(36),
            name: basicUnit,
            quantity: 1,
            price: price || "",
            comparePrice: comparePrice || "",
            sku: "",
            barcode: "",
            stock: stock || ""
          }
        ];

    const variants = combinations.map((combo) => ({
      id: Math.random().toString(36),
      options: combo,
      basicUnit,
      useMultipleUnits,
      sellingUnits: baseSellingUnits.map((u) => ({
        ...u,
        id: Math.random().toString(36)
      })),
      enabled: true,
      stock: stock || ""
    }));

    setFormData((prev) => ({ ...prev, variants }));
  };

  const handleUseMultipleUnitsToggle = (checked) => {
    setFormData((prev) => {
      const newState = { ...prev, useMultipleUnits: checked };
      if (!checked && prev.basicUnit) {
        const basicSelling = {
          id: Math.random().toString(36),
          name: prev.basicUnit,
          quantity: 1,
          price: prev.price || "",
          comparePrice: prev.comparePrice || "",
          sku: prev.sku || "",
          barcode: prev.barcode || "",
          stock: prev.stock || ""
        };
        newState.sellingUnits = [basicSelling];
      } else if (!checked) {
        newState.sellingUnits = [];
      }
      return newState;
    });
  };

  const handleVariantUseMultipleToggle = (variantId, checked) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((v) => {
        if (v.id === variantId) {
          const newV = { ...v, useMultipleUnits: checked };
          if (!checked && v.basicUnit) {
            const basicSelling = {
              id: Math.random().toString(36),
              name: v.basicUnit,
              quantity: 1,
              price: v.sellingUnits[0]?.price || prev.price || "",
              comparePrice:
                v.sellingUnits[0]?.comparePrice || prev.comparePrice || "",
              sku: "",
              barcode: "",
              stock: v.sellingUnits[0]?.stock || prev.stock || ""
            };
            newV.sellingUnits = [basicSelling];
          }
          return newV;
        }
        return v;
      })
    }));
  };

  const updateSellingUnit = (unitId, field, value) => {
    setFormData((prev) => ({
      ...prev,
      sellingUnits: prev.sellingUnits.map((u) =>
        u.id === unitId ? { ...u, [field]: value } : u
      )
    }));
  };

  const addSellingUnit = () => {
    setFormData((prev) => ({
      ...prev,
      sellingUnits: [
        ...prev.sellingUnits,
        {
          id: Math.random().toString(36),
          name: "",
          quantity: "1",
          price: "",
          comparePrice: "",
          sku: "",
          barcode: "",
          stock: ""
        }
      ]
    }));
  };

  const removeSellingUnit = (unitId) => {
    setFormData((prev) => ({
      ...prev,
      sellingUnits: prev.sellingUnits.filter((u) => u.id !== unitId)
    }));
  };

  const updateVariantSellingUnit = (variantId, unitId, field, value) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((v) =>
        v.id === variantId
          ? {
              ...v,
              sellingUnits: v.sellingUnits.map((u) =>
                u.id === unitId ? { ...u, [field]: value } : u
              )
            }
          : v
      )
    }));
  };

  const addVariantSellingUnit = (variantId) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((v) =>
        v.id === variantId
          ? {
              ...v,
              sellingUnits: [
                ...v.sellingUnits,
                {
                  id: Math.random().toString(36),
                  name: "",
                  quantity: "1",
                  price: "",
                  comparePrice: "",
                  sku: "",
                  barcode: "",
                  stock: ""
                }
              ]
            }
          : v
      )
    }));
  };

  const removeVariantSellingUnit = (variantId, unitId) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((v) =>
        v.id === variantId
          ? {
              ...v,
              sellingUnits: v.sellingUnits.filter((u) => u.id !== unitId)
            }
          : v
      )
    }));
  };

  const updateVariant = (variantId, field, value) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((v) =>
        v.id === variantId ? { ...v, [field]: value } : v
      )
    }));
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleInventoryManagementToggle = (checked) => {
    setFormData((prev) => ({
      ...prev,
      hasInventoryManagement: checked
    }));
    if (!checked) {
      setSelectedReturnWarehouse("");
      setReturnWarehouseSearch("");
    }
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
    console.log("Added new product:", formData);
    alert("Sản phẩm đã được thêm thành công!");
    navigate("/products/all");
  };

  const renderSingleUnitInputs = (variant) => {
    const singleUnit = variant.sellingUnits[0];
    return (
      <div className="space-y-4 p-4 border border-gray-200 rounded-lg bg-gray-50">
        <h5 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
          <ClipboardDocumentCheckIcon className="w-4 h-4 text-gray-500" />
          Đơn vị cơ bản:{" "}
          <span className="font-normal">{variant.basicUnit}</span>
        </h5>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Giá bán
            </label>
            <div className="relative">
              <input
                type="number"
                value={singleUnit?.price || ""}
                onChange={(e) =>
                  updateVariantSellingUnit(
                    variant.id,
                    singleUnit.id,
                    "price",
                    e.target.value
                  )
                }
                placeholder="0"
                className="w-full border border-gray-300 rounded-lg p-2 pr-8 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                ₫
              </span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              SKU
            </label>
            <input
              type="text"
              value={singleUnit?.sku || ""}
              onChange={(e) =>
                updateVariantSellingUnit(
                  variant.id,
                  singleUnit.id,
                  "sku",
                  e.target.value
                )
              }
              placeholder="VD: NS-001"
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Barcode
            </label>
            <input
              type="text"
              value={singleUnit?.barcode || ""}
              onChange={(e) =>
                updateVariantSellingUnit(
                  variant.id,
                  singleUnit.id,
                  "barcode",
                  e.target.value
                )
              }
              placeholder="VD: 8934567890123"
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Tồn kho
            </label>
            <input
              type="number"
              value={singleUnit?.stock || ""}
              onChange={(e) =>
                updateVariantSellingUnit(
                  variant.id,
                  singleUnit.id,
                  "stock",
                  e.target.value
                )
              }
              placeholder="0"
              className="w-full border border-gray-300 rounded-lg p-2 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/products/all")}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">
            Thêm sản phẩm mới
          </h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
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
                    placeholder="VD: Mì Nissin tôm chua cay"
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
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Nhập mô tả chi tiết về sản phẩm..."
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none"
                  />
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

            {/* Có quản lý tồn kho */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ClipboardDocumentCheckIcon className="w-5 h-5 text-gray-500" />
                Có quản lý tồn kho
              </h3>
              <div className="space-y-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.hasInventoryManagement}
                    onChange={(e) =>
                      handleInventoryManagementToggle(e.target.checked)
                    }
                    className="rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Có quản lý tồn kho
                  </span>
                </label>

                {formData.hasInventoryManagement && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Số lô
                        </label>
                        <input
                          type="text"
                          name="lotNumber"
                          value={formData.lotNumber}
                          onChange={handleInputChange}
                          placeholder="Số lô"
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Biên lợi nhuận
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            name="profitMargin"
                            value={formData.profitMargin}
                            onChange={handleInputChange}
                            placeholder="--"
                            className="w-full border border-gray-300 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                            %
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Lợi nhuận
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            name="profit"
                            value={formData.profit}
                            onChange={handleInputChange}
                            placeholder="0"
                            className="w-full border border-gray-300 rounded-lg p-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                            ₫
                          </span>
                        </div>
                      </div>
                    </div>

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
                          placeholder="VD: NS-001"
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
                        <span>Chọn kho trả hàng</span>
                      </div>
                      <div className="relative">
                        <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input
                          type="text"
                          value={returnWarehouseSearch}
                          onChange={(e) =>
                            setReturnWarehouseSearch(e.target.value)
                          }
                          placeholder="Tìm kho"
                          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                        />
                      </div>
                      {filteredWarehouses.length > 0 && (
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                          {filteredWarehouses.map((warehouse) => (
                            <div
                              key={warehouse.id}
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                              onClick={() => {
                                setSelectedReturnWarehouse(warehouse.name);
                                setReturnWarehouseSearch("");
                              }}
                            >
                              <div>
                                <p className="font-medium text-gray-900">
                                  {warehouse.name}
                                </p>
                                <p className="text-xs text-gray-500">
                                  {warehouse.address}
                                </p>
                              </div>
                              {selectedReturnWarehouse === warehouse.name && (
                                <CheckIcon className="w-5 h-5 text-blue-500" />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      {selectedReturnWarehouse && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Kho hàng
                            </label>
                            <input
                              type="text"
                              value={selectedReturnWarehouse}
                              readOnly
                              className="w-full border border-gray-300 rounded-lg p-3 bg-white"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Tồn đầu kỳ
                            </label>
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
                      )}
                    </div>
                  </div>
                )}

                {!formData.hasInventoryManagement && (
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
                        placeholder="VD: NS-001"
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
                )}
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

            {/* Đơn vị tính */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ClipboardDocumentCheckIcon className="w-5 h-5 text-gray-500" />
                Đơn vị tính
              </h3>
              <div className="space-y-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.useMultipleUnits}
                    onChange={(e) =>
                      handleUseMultipleUnitsToggle(e.target.checked)
                    }
                    className="rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">
                    Biên chế đơn vị tính (ví dụ: lốc, thùng...)
                  </span>
                </label>
                {formData.useMultipleUnits && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Đơn vị cơ bản <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="basicUnit"
                        value={formData.basicUnit}
                        onChange={handleInputChange}
                        placeholder="VD: lon"
                        required
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        Ví dụ: lon, chai, hộp...
                      </p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-100">
                            <tr>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Đơn vị quy đổi
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Số lượng
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Giá bán
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                SKU
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Barcode
                              </th>
                              <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20"></th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {formData.sellingUnits.length > 0 ? (
                              formData.sellingUnits.map((unit) => (
                                <tr key={unit.id} className="hover:bg-gray-50">
                                  <td className="px-3 py-2 whitespace-nowrap">
                                    <input
                                      type="text"
                                      value={unit.name}
                                      onChange={(e) =>
                                        updateSellingUnit(
                                          unit.id,
                                          "name",
                                          e.target.value
                                        )
                                      }
                                      placeholder="VD: lốc"
                                      className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                    />
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap">
                                    <input
                                      type="number"
                                      value={unit.quantity}
                                      onChange={(e) =>
                                        updateSellingUnit(
                                          unit.id,
                                          "quantity",
                                          e.target.value
                                        )
                                      }
                                      placeholder="1"
                                      min="1"
                                      className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                    />
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="relative">
                                      <input
                                        type="number"
                                        value={unit.price}
                                        onChange={(e) =>
                                          updateSellingUnit(
                                            unit.id,
                                            "price",
                                            e.target.value
                                          )
                                        }
                                        placeholder="0"
                                        className="w-full border border-gray-300 rounded p-1 text-sm pr-4 focus:ring-1 focus:ring-blue-500"
                                      />
                                      <span className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                                        ₫
                                      </span>
                                    </div>
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap">
                                    <input
                                      type="text"
                                      value={unit.sku}
                                      onChange={(e) =>
                                        updateSellingUnit(
                                          unit.id,
                                          "sku",
                                          e.target.value
                                        )
                                      }
                                      placeholder="SKU"
                                      className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                    />
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap">
                                    <input
                                      type="text"
                                      value={unit.barcode}
                                      onChange={(e) =>
                                        updateSellingUnit(
                                          unit.id,
                                          "barcode",
                                          e.target.value
                                        )
                                      }
                                      placeholder="Barcode"
                                      className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                    />
                                  </td>
                                  <td className="px-3 py-2 whitespace-nowrap text-right text-sm font-medium">
                                    <button
                                      type="button"
                                      onClick={() => removeSellingUnit(unit.id)}
                                      className="text-red-600 hover:text-red-900"
                                    >
                                      <XMarkIcon className="w-4 h-4 mx-auto" />
                                    </button>
                                  </td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td
                                  colSpan={6}
                                  className="px-3 py-4 text-center text-sm text-gray-500"
                                >
                                  Chưa có đơn vị nào. Nhấn "Thêm đơn vị" để bắt
                                  đầu.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                      <button
                        type="button"
                        onClick={addSellingUnit}
                        className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 text-sm"
                      >
                        <PlusIcon className="w-4 h-4" />
                        Thêm đơn vị bán hàng
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Biến thể */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <BuildingOfficeIcon className="w-5 h-5 text-gray-500" />
                Biến thể
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={formData.type === "variant"}
                    onChange={(e) => handleVariantToggle(e.target.checked)}
                    className="mt-1 rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-700">
                      Sản phẩm có biến thể (kích thước, màu sắc...)
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      VD: Áo thun nhiều size và màu
                    </p>
                  </div>
                </div>

                {formData.type === "variant" && (
                  <>
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="flex-1 relative">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Chọn thuộc tính có sẵn
                        </label>
                        <select
                          onChange={handlePresetSelect}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none bg-white"
                        >
                          <option value="">Chọn...</option>
                          {presets.map((preset) => (
                            <option key={preset.name} value={preset.name}>
                              {preset.name}
                            </option>
                          ))}
                          <option value="add-new">➕ Thêm mới</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                          <svg
                            className="fill-current h-4 w-4"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Modal for adding new attribute name */}
                    {showAddAttributeModal && (
                      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-xl p-6 w-full max-w-sm">
                          <h4 className="text-lg font-semibold text-gray-900 mb-4">
                            Thêm thuộc tính mới
                          </h4>
                          <div className="space-y-4">
                            <input
                              type="text"
                              value={newAttributeName}
                              onChange={(e) =>
                                setNewAttributeName(e.target.value)
                              }
                              placeholder="VD: Hương vị"
                              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            />
                          </div>
                          <div className="flex justify-end gap-3 mt-6">
                            <button
                              type="button"
                              onClick={closeAddAttributeModal}
                              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              Hủy
                            </button>
                            <button
                              type="button"
                              onClick={handleAddAttribute}
                              disabled={!newAttributeName.trim()}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                            >
                              Thêm
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {formData.variantOptions.length > 0 && (
                      <div className="space-y-4">
                        <h4 className="text-base font-semibold text-gray-900">
                          Danh sách thuộc tính
                        </h4>
                        {formData.variantOptions.map((option, optionIndex) => (
                          <div
                            key={optionIndex}
                            className="border border-gray-200 rounded-lg p-4 bg-gray-50 space-y-3"
                          >
                            <div className="flex gap-3 items-start">
                              <input
                                type="text"
                                value={option.name}
                                onChange={(e) =>
                                  updateVariantOptionName(
                                    optionIndex,
                                    e.target.value
                                  )
                                }
                                placeholder="Tên thuộc tính"
                                className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                              />
                              <button
                                type="button"
                                onClick={() => removeVariantOption(optionIndex)}
                                className="p-2.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <XMarkIcon className="w-5 h-5" />
                              </button>
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-gray-700 block mb-1">
                                Giá trị
                              </label>
                              <div className="space-y-2">
                                {option.values.map((value, valueIndex) => (
                                  <div
                                    key={valueIndex}
                                    className="flex gap-2 items-center"
                                  >
                                    <input
                                      type="text"
                                      value={value}
                                      onChange={(e) =>
                                        updateVariantValue(
                                          optionIndex,
                                          valueIndex,
                                          e.target.value
                                        )
                                      }
                                      placeholder="VD: S"
                                      className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                                    />
                                    {option.values.length > 1 && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          removeVariantValue(
                                            optionIndex,
                                            valueIndex
                                          )
                                        }
                                        className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                                      >
                                        <XMarkIcon className="w-4 h-4" />
                                      </button>
                                    )}
                                  </div>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={() => addVariantValue(optionIndex)}
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                              >
                                <PlusIcon className="w-4 h-4" />
                                Thêm giá trị
                              </button>
                            </div>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={generateVariants}
                          disabled={
                            formData.variantOptions.some(
                              (opt) => opt.values.length === 0
                            ) || !formData.basicUnit
                          }
                          className="w-full py-3 border-2 border-dashed border-blue-300 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <span className="text-lg">🔄</span>
                          Tạo biến thể
                        </button>
                      </div>
                    )}

                    {formData.variants.length > 0 && (
                      <div className="space-y-3">
                        <h4 className="text-base font-semibold text-gray-900 mb-3">
                          Biến thể ({formData.variants.length})
                        </h4>
                        {formData.variants.map((variant) => {
                          const variantUseMultiple =
                            variant.useMultipleUnits ?? false;
                          return (
                            <div
                              key={variant.id}
                              className="border border-gray-200 rounded-lg p-4 bg-white space-y-3"
                            >
                              <div className="flex items-center justify-between">
                                <div className="font-medium text-gray-900">
                                  {variant.options
                                    .map((opt) => `${opt.name}: ${opt.value}`)
                                    .join(" / ")}
                                </div>
                                <label className="flex items-center gap-2 cursor-pointer">
                                  <input
                                    type="checkbox"
                                    checked={variant.enabled}
                                    onChange={(e) =>
                                      updateVariant(
                                        variant.id,
                                        "enabled",
                                        e.target.checked
                                      )
                                    }
                                    className="rounded"
                                  />
                                  <span className="text-sm text-gray-600">
                                    Kích hoạt
                                  </span>
                                </label>
                              </div>
                              <p className="text-sm text-gray-600">
                                Đơn vị cơ bản:{" "}
                                <strong>{variant.basicUnit}</strong>
                              </p>
                              <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={variantUseMultiple}
                                  onChange={(e) =>
                                    handleVariantUseMultipleToggle(
                                      variant.id,
                                      e.target.checked
                                    )
                                  }
                                  className="rounded"
                                />
                                <span className="text-sm text-gray-700">
                                  Sử dụng nhiều đơn vị quy đổi (ví dụ: lốc,
                                  thùng...)
                                </span>
                              </label>
                              {variantUseMultiple && (
                                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 mt-2">
                                  <div className="overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                      <thead className="bg-gray-100">
                                        <tr>
                                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Đơn vị quy đổi
                                          </th>
                                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Số lượng
                                          </th>
                                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Giá bán
                                          </th>
                                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            SKU
                                          </th>
                                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Barcode
                                          </th>
                                          <th className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-20"></th>
                                        </tr>
                                      </thead>
                                      <tbody className="bg-white divide-y divide-gray-200">
                                        {variant.sellingUnits.length > 0 ? (
                                          variant.sellingUnits.map((unit) => (
                                            <tr
                                              key={unit.id}
                                              className="hover:bg-gray-50"
                                            >
                                              <td className="px-3 py-2 whitespace-nowrap">
                                                <input
                                                  type="text"
                                                  value={unit.name}
                                                  onChange={(e) =>
                                                    updateVariantSellingUnit(
                                                      variant.id,
                                                      unit.id,
                                                      "name",
                                                      e.target.value
                                                    )
                                                  }
                                                  placeholder="VD: lốc"
                                                  className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                                />
                                              </td>
                                              <td className="px-3 py-2 whitespace-nowrap">
                                                <input
                                                  type="number"
                                                  value={unit.quantity}
                                                  onChange={(e) =>
                                                    updateVariantSellingUnit(
                                                      variant.id,
                                                      unit.id,
                                                      "quantity",
                                                      e.target.value
                                                    )
                                                  }
                                                  placeholder="1"
                                                  min="1"
                                                  className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                                />
                                              </td>
                                              <td className="px-3 py-2 whitespace-nowrap">
                                                <div className="relative">
                                                  <input
                                                    type="number"
                                                    value={unit.price}
                                                    onChange={(e) =>
                                                      updateVariantSellingUnit(
                                                        variant.id,
                                                        unit.id,
                                                        "price",
                                                        e.target.value
                                                      )
                                                    }
                                                    placeholder="0"
                                                    className="w-full border border-gray-300 rounded p-1 text-sm pr-4 focus:ring-1 focus:ring-blue-500"
                                                  />
                                                  <span className="absolute right-1 top-1/2 -translate-y-1/2 text-gray-500 text-xs">
                                                    ₫
                                                  </span>
                                                </div>
                                              </td>
                                              <td className="px-3 py-2 whitespace-nowrap">
                                                <input
                                                  type="text"
                                                  value={unit.sku}
                                                  onChange={(e) =>
                                                    updateVariantSellingUnit(
                                                      variant.id,
                                                      unit.id,
                                                      "sku",
                                                      e.target.value
                                                    )
                                                  }
                                                  placeholder="SKU"
                                                  className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                                />
                                              </td>
                                              <td className="px-3 py-2 whitespace-nowrap">
                                                <input
                                                  type="text"
                                                  value={unit.barcode}
                                                  onChange={(e) =>
                                                    updateVariantSellingUnit(
                                                      variant.id,
                                                      unit.id,
                                                      "barcode",
                                                      e.target.value
                                                    )
                                                  }
                                                  placeholder="Barcode"
                                                  className="w-full border border-gray-300 rounded p-1 text-sm focus:ring-1 focus:ring-blue-500"
                                                />
                                              </td>
                                              <td className="px-3 py-2 whitespace-nowrap text-right text-sm font-medium">
                                                <button
                                                  type="button"
                                                  onClick={() =>
                                                    removeVariantSellingUnit(
                                                      variant.id,
                                                      unit.id
                                                    )
                                                  }
                                                  className="text-red-600 hover:text-red-900"
                                                >
                                                  <XMarkIcon className="w-4 h-4 mx-auto" />
                                                </button>
                                              </td>
                                            </tr>
                                          ))
                                        ) : (
                                          <tr>
                                            <td
                                              colSpan={6}
                                              className="px-3 py-4 text-center text-sm text-gray-500"
                                            >
                                              Chưa có đơn vị nào. Nhấn "Thêm đơn
                                              vị" để bắt đầu.
                                            </td>
                                          </tr>
                                        )}
                                      </tbody>
                                    </table>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      addVariantSellingUnit(variant.id)
                                    }
                                    className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 text-sm"
                                  >
                                    <PlusIcon className="w-4 h-4" />
                                    Thêm đơn vị bán hàng
                                  </button>
                                </div>
                              )}
                              {!variantUseMultiple &&
                                renderSingleUnitInputs(variant)}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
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
                  className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Thêm sản phẩm
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewProductPage;
