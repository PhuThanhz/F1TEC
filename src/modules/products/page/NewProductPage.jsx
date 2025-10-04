import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Editor } from "@tinymce/tinymce-react"; // Import TinyMCE Editor
import {
  ArrowLeftIcon,
  XMarkIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  ClipboardDocumentCheckIcon
} from "@heroicons/react/24/outline";

const NewProductPage = () => {
  const navigate = useNavigate();
  const editorRef = useRef(null); // Ref for TinyMCE editor
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    description: "", // This will now store HTML content from TinyMCE
    images: [],
    type: "single",
    price: "",
    salePrice: "",
    comparePrice: "",
    variantOptions: [],
    variants: [],
    trackInventory: true,
    sku: "",
    barcode: "",
    stock: "",
    seoTitle: "",
    seoMetaDesc: "",
    seoSlug: ""
  });

  const [activeTab, setActiveTab] = useState("basic");

  const categories = [
    "Thực phẩm Nhật Bản",
    "Mì & Phở",
    "Rau củ đông lạnh",
    "Bánh kẹo"
  ];
  const brands = ["Lotus Japan", "Nissin", "Marumi", "Lotte"];

  // Handle TinyMCE content change
  const handleEditorChange = (content) => {
    setFormData((prev) => ({
      ...prev,
      description: content
    }));
  };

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

  const addVariantOption = () => {
    setFormData((prev) => ({
      ...prev,
      variantOptions: [...prev.variantOptions, { name: "", values: [""] }]
    }));
  };

  const updateVariantOption = (index, field, value) => {
    setFormData((prev) => ({
      ...prev,
      variantOptions: prev.variantOptions.map((opt, i) =>
        i === index ? { ...opt, [field]: value } : opt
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
    const { variantOptions } = formData;
    if (variantOptions.length === 0) return;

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

    const variants = combinations.map((combo) => ({
      id: Math.random().toString(36),
      options: combo,
      sku: "",
      barcode: "",
      price: formData.price || "",
      comparePrice: formData.comparePrice || "",
      stock: "",
      enabled: true
    }));

    setFormData((prev) => ({ ...prev, variants }));
  };

  const updateVariant = (id, field, value) => {
    setFormData((prev) => ({
      ...prev,
      variants: prev.variants.map((v) =>
        v.id === id ? { ...v, [field]: value } : v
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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Get full HTML content from editor if needed
    const fullDescription = editorRef.current
      ? editorRef.current.getContent()
      : formData.description;
    console.log("Added new product:", {
      ...formData,
      description: fullDescription
    });
    alert("Sản phẩm đã được thêm thành công!");
    navigate("/products/all"); // Updated to match the exact route
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/products/all")} // Updated to match the exact route
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">
            Thêm sản phẩm mới
          </h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="border-b border-gray-200">
            <div className="flex gap-1 p-2">
              {[
                {
                  id: "basic",
                  label: "Thông tin cơ bản",
                  icon: ClipboardDocumentCheckIcon
                },
                { id: "variants", label: "Biến thể", icon: BuildingOfficeIcon },
                { id: "inventory", label: "Tồn kho", icon: CurrencyDollarIcon },
                { id: "seo", label: "SEO", icon: MagnifyingGlassIcon }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {activeTab === "basic" && (
              <div className="space-y-6">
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  <Editor
                    onInit={(evt, editor) => (editorRef.current = editor)}
                    initialValue={formData.description}
                    value={formData.description}
                    onEditorChange={handleEditorChange}
                    init={{
                      // Self-hosted để tránh lỗi API key (bỏ apiKey)
                      tinymceScriptSrc: "/tinymce/tinymce.min.js",
                      height: 300,
                      menubar: false,
                      plugins:
                        "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount",
                      toolbar:
                        "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
                      content_style:
                        "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
                      language: "vi", // Hỗ trợ tiếng Việt
                      placeholder: "Nhập mô tả chi tiết về sản phẩm..."
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hình ảnh sản phẩm
                  </label>
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-3">
                      {formData.images.map((img) => (
                        <div
                          key={img.id}
                          className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-gray-200 group"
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
                            <XMarkIcon className="w-6 h-6 text-white" />
                          </button>
                        </div>
                      ))}
                      <label className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all">
                        <PlusIcon className="w-6 h-6 text-gray-400" />
                        <span className="text-xs text-gray-500 mt-1">
                          Thêm ảnh
                        </span>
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
                      Tải lên tối đa 10 ảnh. Ảnh đầu tiên sẽ là ảnh đại diện.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Loại hình sản phẩm
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({
                          ...prev,
                          type: "single",
                          variants: []
                        }))
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.type === "single"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="font-medium text-gray-900">
                        Sản phẩm đơn
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        Không có biến thể (size, màu sắc...)
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, type: "variant" }))
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.type === "variant"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="font-medium text-gray-900">
                        Sản phẩm biến thể
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        Có nhiều phiên bản (size, màu sắc...)
                      </div>
                    </button>
                  </div>
                </div>

                {formData.type === "single" && (
                  <div className="border-t border-gray-200 pt-6">
                    <h4 className="text-base font-semibold mb-4">
                      Giá sản phẩm
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                            className="w-full border border-gray-300 rounded-lg p-3 pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                            VNĐ
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Giá khuyến mãi
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            name="salePrice"
                            value={formData.salePrice}
                            onChange={handleInputChange}
                            placeholder="0"
                            className="w-full border border-gray-300 rounded-lg p-3 pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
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
                            className="w-full border border-gray-300 rounded-lg p-3 pr-12 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                          />
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                            VNĐ
                          </span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Giá so sánh để hiển thị mức giảm giá (gạch ngang)
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "variants" && (
              <div className="space-y-6">
                {formData.type === "single" ? (
                  <div className="text-center py-12">
                    <BuildingOfficeIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">
                      Sản phẩm đơn không có biến thể.
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, type: "variant" }))
                      }
                      className="text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Chuyển sang sản phẩm biến thể →
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h4 className="text-base font-semibold">
                            Thuộc tính biến thể
                          </h4>
                          <p className="text-sm text-gray-500 mt-1">
                            Thêm các thuộc tính như Size, Màu sắc, Khối lượng...
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={addVariantOption}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                        >
                          <PlusIcon className="w-4 h-4" />
                          Thêm thuộc tính
                        </button>
                      </div>

                      <div className="space-y-4">
                        {formData.variantOptions.map((option, optionIndex) => (
                          <div
                            key={optionIndex}
                            className="border border-gray-200 rounded-lg p-4 space-y-3"
                          >
                            <div className="flex gap-3 items-start">
                              <input
                                type="text"
                                placeholder="Tên thuộc tính (VD: Size, Màu sắc)"
                                value={option.name}
                                onChange={(e) =>
                                  updateVariantOption(
                                    optionIndex,
                                    "name",
                                    e.target.value
                                  )
                                }
                                className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                              <label className="text-sm font-medium text-gray-700">
                                Giá trị
                              </label>
                              {option.values.map((value, valueIndex) => (
                                <div key={valueIndex} className="flex gap-2">
                                  <input
                                    type="text"
                                    placeholder="VD: S, M, L"
                                    value={value}
                                    onChange={(e) =>
                                      updateVariantValue(
                                        optionIndex,
                                        valueIndex,
                                        e.target.value
                                      )
                                    }
                                    className="flex-1 border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                                      className="p-2.5 text-gray-400 hover:text-red-600 transition-colors"
                                    >
                                      <XMarkIcon className="w-5 h-5" />
                                    </button>
                                  )}
                                </div>
                              ))}
                              <button
                                type="button"
                                onClick={() => addVariantValue(optionIndex)}
                                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                              >
                                + Thêm giá trị
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {formData.variantOptions.length > 0 && (
                        <button
                          type="button"
                          onClick={generateVariants}
                          className="w-full mt-4 py-3 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
                        >
                          🔄 Tạo các biến thể từ thuộc tính
                        </button>
                      )}
                    </div>

                    {formData.variants.length > 0 && (
                      <div className="border-t border-gray-200 pt-6">
                        <h4 className="text-base font-semibold mb-4">
                          Danh sách biến thể ({formData.variants.length})
                        </h4>
                        <div className="space-y-3">
                          {formData.variants.map((variant) => (
                            <div
                              key={variant.id}
                              className="border border-gray-200 rounded-lg p-4"
                            >
                              <div className="flex items-center justify-between mb-3">
                                <div className="font-medium text-gray-900">
                                  {variant.options
                                    .map((opt) => opt.value)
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
                              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                <input
                                  type="text"
                                  placeholder="SKU"
                                  value={variant.sku}
                                  onChange={(e) =>
                                    updateVariant(
                                      variant.id,
                                      "sku",
                                      e.target.value
                                    )
                                  }
                                  className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                <input
                                  type="text"
                                  placeholder="Barcode"
                                  value={variant.barcode}
                                  onChange={(e) =>
                                    updateVariant(
                                      variant.id,
                                      "barcode",
                                      e.target.value
                                    )
                                  }
                                  className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                <input
                                  type="number"
                                  placeholder="Giá bán"
                                  value={variant.price}
                                  onChange={(e) =>
                                    updateVariant(
                                      variant.id,
                                      "price",
                                      e.target.value
                                    )
                                  }
                                  className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                <input
                                  type="number"
                                  placeholder="Giá so sánh"
                                  value={variant.comparePrice}
                                  onChange={(e) =>
                                    updateVariant(
                                      variant.id,
                                      "comparePrice",
                                      e.target.value
                                    )
                                  }
                                  className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                                <input
                                  type="number"
                                  placeholder="Tồn kho"
                                  value={variant.stock}
                                  onChange={(e) =>
                                    updateVariant(
                                      variant.id,
                                      "stock",
                                      e.target.value
                                    )
                                  }
                                  className="border border-gray-300 rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {activeTab === "inventory" && (
              <div className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="trackInventory"
                      checked={formData.trackInventory}
                      onChange={handleInputChange}
                      className="rounded"
                    />
                    <span className="text-sm font-medium text-gray-700">
                      Theo dõi tồn kho
                    </span>
                  </label>
                  <p className="text-xs text-gray-500 mt-1 ml-6">
                    Khi bật, hệ thống sẽ tự động trừ tồn kho khi có đơn hàng
                  </p>
                </div>

                {formData.type === "single" && formData.trackInventory && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Số lượng tồn kho
                      </label>
                      <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>
                )}

                {formData.type === "variant" && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      <strong>Lưu ý:</strong> Tồn kho cho sản phẩm biến thể được
                      quản lý ở tab "Biến thể"
                    </p>
                  </div>
                )}

                {!formData.trackInventory && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-800">
                      Tồn kho không được theo dõi. Sản phẩm sẽ luôn được hiển
                      thị là "Còn hàng"
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === "seo" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tiêu đề SEO
                  </label>
                  <input
                    type="text"
                    name="seoTitle"
                    value={formData.seoTitle}
                    onChange={handleInputChange}
                    placeholder={formData.name || "Tự động lấy từ tên sản phẩm"}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-500">
                      Độ dài tối ưu: 50-60 ký tự
                    </p>
                    <p
                      className={`text-xs ${
                        (formData.seoTitle || formData.name || "").length > 60
                          ? "text-red-500"
                          : "text-gray-400"
                      }`}
                    >
                      {(formData.seoTitle || formData.name || "").length}/60
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mô tả SEO (Meta Description)
                  </label>
                  <textarea
                    name="seoMetaDesc"
                    value={formData.seoMetaDesc}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Mô tả ngắn gọn về sản phẩm cho công cụ tìm kiếm..."
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-500">
                      Độ dài tối ưu: 150-160 ký tự
                    </p>
                    <p
                      className={`text-xs ${
                        formData.seoMetaDesc.length > 160
                          ? "text-red-500"
                          : "text-gray-400"
                      }`}
                    >
                      {formData.seoMetaDesc.length}/160
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL slug
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">/san-pham/</span>
                    <input
                      type="text"
                      name="seoSlug"
                      value={formData.seoSlug}
                      onChange={handleInputChange}
                      placeholder="mi-nissin-tom-chua-cay"
                      className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Sử dụng chữ thường, gạch ngang thay khoảng trắng
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h5 className="text-sm font-semibold text-gray-900 mb-3">
                    📱 Xem trước kết quả tìm kiếm
                  </h5>
                  <div className="space-y-1">
                    <div className="text-blue-600 text-lg hover:underline cursor-pointer">
                      {formData.seoTitle || formData.name || "Tiêu đề sản phẩm"}
                    </div>
                    <div className="text-green-700 text-xs">
                      https://example.com/san-pham/
                      {formData.seoSlug || "url-san-pham"}
                    </div>
                    <div className="text-sm text-gray-600">
                      {formData.seoMetaDesc ||
                        "Mô tả sản phẩm sẽ hiển thị ở đây..."}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between items-center gap-3 pt-6 border-t border-gray-200 mt-8">
              <button
                type="button"
                onClick={() => navigate("/products/all")} // Updated to match the exact route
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
