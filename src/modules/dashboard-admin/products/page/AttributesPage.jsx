import React, { useState } from "react";

const AttributesPage = () => {
  const [activeTab, setActiveTab] = useState("attributes");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [editingAttribute, setEditingAttribute] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createType, setCreateType] = useState(""); // "attribute" or "product"

  // Sample data
  const attributes = [
    {
      id: 1,
      name: "Màu sắc",
      type: "color",
      options: ["Đỏ", "Xanh", "Trắng"],
      required: true
    },
    {
      id: 2,
      name: "Dung tích",
      type: "select",
      options: ["100ml", "200ml", "500ml"],
      required: true
    },
    {
      id: 3,
      name: "Hương vị",
      type: "image",
      options: ["Matcha", "Vani"],
      required: false
    }
  ];

  const products = [
    { id: 1, name: "Bánh mochi hỗn hợp", sku: "PROD001", variantsCount: 6 },
    { id: 2, name: "Mì ramen tôm", sku: "PROD002", variantsCount: 4 }
  ];

  const variants = selectedProduct
    ? [
        {
          id: 1,
          sku: "VAR001",
          attributes: "100ml / Matcha",
          price: 25000,
          stock: 50,
          image: "https://via.placeholder.com/60x60?text=100ml"
        },
        {
          id: 2,
          sku: "VAR002",
          attributes: "200ml / Vani",
          price: 45000,
          stock: 20,
          image: "https://via.placeholder.com/60x60?text=200ml"
        },
        {
          id: 3,
          sku: "VAR003",
          attributes: "500ml / Matcha",
          price: 80000,
          stock: 5,
          image: "https://via.placeholder.com/60x60?text=500ml"
        }
      ]
    : [];

  // Reports
  const totalVariants = variants.reduce((sum, v) => sum + 1, 0);
  const lowStockVariants = variants.filter((v) => v.stock < 10).length;
  const bestSellingVariant = variants[0]; // Sample

  const handleAddAttribute = () => {
    setEditingAttribute({
      id: null,
      name: "",
      type: "select",
      options: "",
      required: false
    });
  };

  const handleSaveAttribute = () => {
    console.log("Save attribute:", editingAttribute);
    setEditingAttribute(null);
  };

  const handleEditAttribute = (attr) => {
    setEditingAttribute(attr);
  };

  const handleDeleteAttribute = (id) => {
    console.log("Delete attribute:", id);
  };

  const handleAddVariant = () => {
    console.log("Add variant");
  };

  const handleUpdateVariant = (id, field, value) => {
    console.log("Update variant:", id, field, value);
  };

  const handleCreateNew = () => {
    if (activeTab === "attributes") {
      setCreateType("attribute");
    } else {
      setCreateType("product");
    }
    setShowCreateModal(true);
  };

  const handleCloseModal = () => {
    setShowCreateModal(false);
  };

  const handleCreateSubmit = () => {
    if (createType === "attribute") {
      handleAddAttribute();
    } else {
      // Logic tạo sản phẩm mới, ví dụ thêm vào products
      console.log("Create new product");
    }
    setShowCreateModal(false);
  };

  return (
    <div className="p-4 space-y-4 bg-white">
      {/* Header */}
      <div className="border-b pb-4">
        <div className="flex items-center justify-between">
          <div></div>
          <div className="flex space-x-2">
            <button
              onClick={handleCreateNew}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
            >
              ➕ Tạo mới
            </button>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700">
              📥 Import Excel
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mt-4 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("attributes")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "attributes"
                ? "border-b-2 border-blue-500 text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Thuộc tính
          </button>
          <button
            onClick={() => setActiveTab("variants")}
            className={`px-4 py-2 font-medium transition-colors ${
              activeTab === "variants"
                ? "border-b-2 border-blue-500 text-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Biến thể
          </button>
        </div>
      </div>

      {/* Reports - Horizontal Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="border p-4 rounded-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Tổng biến thể</p>
              <p className="text-xl font-bold text-gray-900">{totalVariants}</p>
            </div>
            <div className="w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center">
              <span className="text-blue-600 text-lg">📦</span>
            </div>
          </div>
        </div>
        <div className="border p-4 rounded-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Sắp hết hàng</p>
              <p className="text-xl font-bold text-orange-600">
                {lowStockVariants}
              </p>
            </div>
            <div className="w-8 h-8 bg-orange-100 rounded-md flex items-center justify-center">
              <span className="text-orange-600 text-lg">⚠️</span>
            </div>
          </div>
        </div>
        <div className="border p-4 rounded-md">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Biến thể bán chạy
              </p>
              <p className="text-xl font-bold text-green-600">
                {bestSellingVariant ? bestSellingVariant.sku : 0}
              </p>
            </div>
            <div className="w-8 h-8 bg-green-100 rounded-md flex items-center justify-center">
              <span className="text-green-600 text-lg">📈</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Sidebar */}
        <div className="lg:col-span-1 border p-4 rounded-md">
          <h3 className="text-base font-semibold text-gray-900 mb-3">
            {activeTab === "attributes" ? "Thuộc tính có sẵn" : "Chọn sản phẩm"}
          </h3>
          {activeTab === "attributes" ? (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {attributes.map((attr) => (
                <div
                  key={attr.id}
                  className="p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleEditAttribute(attr)}
                >
                  <div className="flex items-center space-x-2">
                    <span className="text-base">{attr.type}</span>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{attr.name}</h4>
                      <p className="text-xs text-gray-500">
                        {attr.options.join(", ")}
                      </p>
                    </div>
                    <div className="flex items-center space-x-1">
                      {attr.required && (
                        <span className="px-1 py-0.5 text-xs bg-red-100 text-red-800 rounded">
                          Bắt buộc
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={handleAddAttribute}
                className="w-full mt-3 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
              >
                ➕ Thêm thuộc tính
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {products.map((product) => (
                <button
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className={`w-full p-3 text-left border rounded-md transition-colors ${
                    selectedProduct?.id === product.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <h4 className="font-semibold text-gray-900">
                    {product.name}
                  </h4>
                  <p className="text-xs text-gray-500">SKU: {product.sku}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {product.variantsCount} biến thể
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Main Area */}
        <div className="lg:col-span-3 border p-4 rounded-md">
          <h3 className="text-base font-semibold text-gray-900 mb-3">
            {activeTab === "attributes"
              ? editingAttribute
                ? "Chỉnh sửa thuộc tính"
                : "Chi tiết thuộc tính"
              : selectedProduct
              ? `Quản lý biến thể - ${selectedProduct.name}`
              : "Chọn sản phẩm để tiếp tục"}
          </h3>

          {activeTab === "attributes" ? (
            editingAttribute ? (
              // Edit Form
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tên thuộc tính
                  </label>
                  <input
                    type="text"
                    value={editingAttribute.name}
                    onChange={(e) =>
                      setEditingAttribute({
                        ...editingAttribute,
                        name: e.target.value
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Ví dụ: Màu sắc"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Loại hiển thị
                  </label>
                  <select
                    value={editingAttribute.type}
                    onChange={(e) =>
                      setEditingAttribute({
                        ...editingAttribute,
                        type: e.target.value
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="select">Chọn (Dropdown)</option>
                    <option value="color">Màu (Color Picker)</option>
                    <option value="image">Ảnh (Upload)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Giá trị (cách nhau bởi dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={editingAttribute.options}
                    onChange={(e) =>
                      setEditingAttribute({
                        ...editingAttribute,
                        options: e.target.value
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Đỏ, Xanh, Trắng"
                  />
                </div>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={editingAttribute.required}
                      onChange={(e) =>
                        setEditingAttribute({
                          ...editingAttribute,
                          required: e.target.checked
                        })
                      }
                      className="mr-2"
                    />
                    <span className="text-sm text-gray-700">Bắt buộc</span>
                  </label>
                  <div className="ml-auto flex space-x-2">
                    <button
                      onClick={() => setEditingAttribute(null)}
                      className="px-4 py-1 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      Hủy
                    </button>
                    <button
                      onClick={handleSaveAttribute}
                      className="px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Lưu
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                Chọn một thuộc tính để chỉnh sửa hoặc thêm mới.
              </p>
            )
          ) : selectedProduct ? (
            // Variants Table
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  Tự động sinh SKU từ tổ hợp thuộc tính
                </p>
                <button
                  onClick={handleAddVariant}
                  className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                >
                  ➕ Thêm biến thể
                </button>
              </div>
              <div className="overflow-x-auto rounded-md border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SKU
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Thuộc tính
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Giá
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tồn kho
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ảnh
                      </th>
                      <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {variants.map((variant) => (
                      <tr
                        key={variant.id}
                        className={variant.stock < 10 ? "bg-yellow-50" : ""}
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <input
                            type="text"
                            value={variant.sku}
                            onChange={(e) =>
                              handleUpdateVariant(
                                variant.id,
                                "sku",
                                e.target.value
                              )
                            }
                            className="w-20 px-2 py-1 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {variant.attributes}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <input
                            type="number"
                            value={variant.price}
                            onChange={(e) =>
                              handleUpdateVariant(
                                variant.id,
                                "price",
                                e.target.value
                              )
                            }
                            className="w-16 px-2 py-1 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <input
                            type="number"
                            value={variant.stock}
                            onChange={(e) =>
                              handleUpdateVariant(
                                variant.id,
                                "stock",
                                e.target.value
                              )
                            }
                            className="w-12 px-2 py-1 border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                          />
                          {variant.stock < 10 && (
                            <span className="ml-1 text-xs text-orange-600">
                              ⚠️
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <img
                            src={variant.image}
                            alt=""
                            className="w-8 h-8 object-cover rounded"
                          />
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium space-x-1">
                          <button className="text-blue-600 hover:text-blue-900">
                            Sửa
                          </button>
                          <button className="text-red-600 hover:text-red-900">
                            Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-48">
              <div className="text-center text-gray-500">
                <div className="text-2xl mb-2">📦</div>
                <p>Chọn một sản phẩm để quản lý biến thể</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal for Create New */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-md shadow-2xl max-w-sm w-full">
            <div className="p-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">
                Tạo {createType === "attribute" ? "thuộc tính" : "sản phẩm"} mới
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Bạn có chắc muốn tạo mới?
              </p>
              <div className="flex justify-end space-x-2">
                <button
                  onClick={handleCloseModal}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Hủy
                </button>
                <button
                  onClick={handleCreateSubmit}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Tạo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttributesPage;
