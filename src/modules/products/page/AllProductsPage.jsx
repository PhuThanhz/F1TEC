import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  XMarkIcon,
  PencilIcon,
  EyeIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";

const AllProductsPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([
    {
      id: 1,
      image:
        "https://suachobeyeu.vn/application/upload/products/ta-quan-moony-size-m-52-mieng-cho-be-6-12kg-1-1.jpg",
      name: "Tạ cựu cơ Grind 7 - Size XL - 32 phút",
      price: 320000,
      stock: 197,
      brand: "Bim/Ta",
      status: "Hiển thị"
    },
    {
      id: 2,
      image:
        "https://suachobeyeu.vn/application/upload/products/ta-quan-moony-size-m-52-mieng-cho-be-6-12kg-1-1.jpg",
      name: "Tạ cựu cơ Grind 7 - Size XL - 38 phút",
      price: 380000,
      stock: 199,
      brand: "Bim/Ta",
      status: "Hiển thị"
    },
    {
      id: 3,
      image:
        "https://suachobeyeu.vn/application/upload/products/ta-quan-moony-size-m-52-mieng-cho-be-6-12kg-1-1.jpg",
      name: "Tạ cựu cơ Grind 7 - Size L - 42 phút",
      price: 420000,
      stock: 200,
      brand: "Bim/Ta",
      status: "Ẩn"
    },
    {
      id: 4,
      image:
        "https://suachobeyeu.vn/application/upload/products/ta-quan-moony-size-m-52-mieng-cho-be-6-12kg-1-1.jpg",
      name: "Tạ cựu cơ Grind 7 - Size M - 48 phút",
      price: 480000,
      stock: 200,
      brand: "Bim/Ta",
      status: "Hiển thị"
    },
    {
      id: 5,
      image:
        "https://suachobeyeu.vn/application/upload/products/ta-quan-moony-size-m-52-mieng-cho-be-6-12kg-1-1.jpg",
      name: "Tạ đan cơ Grind 7 - Size XL - 38 phút",
      price: 380000,
      stock: 200,
      brand: "Bim/Ta",
      status: "Hiển thị"
    },
    {
      id: 6,
      image:
        "https://suachobeyeu.vn/application/upload/products/ta-quan-moony-size-m-52-mieng-cho-be-6-12kg-1-1.jpg",
      name: "Tạ đan cơ Grind 7 - Size L - 42 phút",
      price: 420000,
      stock: 200,
      brand: "Bim/Ta",
      status: "Hiển thị"
    },
    {
      id: 7,
      image:
        "https://suachobeyeu.vn/application/upload/products/ta-quan-moony-size-m-52-mieng-cho-be-6-12kg-1-1.jpg",
      name: "Tạ đan cơ Grind 7 - Size M - 48 phút",
      price: 480000,
      stock: 200,
      brand: "Bim/Ta",
      status: "Hết hàng"
    }
  ]);

  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedStock, setSelectedStock] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);

  const categories = [...new Set(products.map((p) => p.category || "All"))];
  const brands = [...new Set(products.map((p) => p.brand))];
  const stocks = ["Tất cả", "Thấp (<50)", "Trung bình (50-200)", "Cao (>200)"];
  const statuses = ["Tất cả", "Hiển thị", "Ẩn", "Hết hàng"];

  useEffect(() => {
    let filtered = products.filter((p) => {
      const matchesSearch = p.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        !selectedCategory || p.category === selectedCategory;
      const matchesBrand = !selectedBrand || p.brand === selectedBrand;
      const matchesStock =
        !selectedStock ||
        (selectedStock === "Thấp (<50)" && p.stock < 50) ||
        (selectedStock === "Trung bình (50-200)" &&
          p.stock >= 50 &&
          p.stock <= 200) ||
        (selectedStock === "Cao (>200)" && p.stock > 200);
      const matchesStatus = !selectedStatus || p.status === selectedStatus;
      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesStock &&
        matchesStatus
      );
    });
    setFilteredProducts(filtered);
  }, [
    searchTerm,
    selectedCategory,
    selectedBrand,
    selectedStock,
    selectedStatus,
    products
  ]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(filteredProducts.map((p) => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleBulkAction = (action) => {
    if (selectedProducts.length === 0) return;
    console.log(`Bulk ${action} for:`, selectedProducts);
    // Implement bulk action
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Hiển thị":
        return "bg-green-100 text-green-800";
      case "Ẩn":
        return "bg-gray-100 text-gray-800";
      case "Hết hàng":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN").format(price) + " VNĐ";
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h1 className="text-2xl font-bold text-gray-900">
              Danh sách sản phẩm
            </h1>
            <div className="flex flex-wrap gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                <ArrowDownTrayIcon className="w-4 h-4" />
                Nhập dữ liệu
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                <ArrowDownTrayIcon className="w-4 h-4" />
                Xuất dữ liệu
              </button>
              <button
                onClick={() => navigate("/new-combo")}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <PlusIcon className="w-4 h-4" />
                Tạo combo
              </button>
              <button
                onClick={() => navigate("/new-product")}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <PlusIcon className="w-4 h-4" />
                Tạo sản phẩm
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                Tìm kiếm
                <MagnifyingGlassIcon className="w-4 h-4 ml-1 text-gray-400" />
              </label>
              <input
                type="text"
                placeholder="Tìm theo tên sản phẩm..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Danh mục
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="">Tất cả danh mục</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
              >
                <option value="">Tất cả brand</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tồn kho
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedStock}
                onChange={(e) => setSelectedStock(e.target.value)}
              >
                {stocks.map((stock) => (
                  <option key={stock} value={stock}>
                    {stock}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trạng thái
              </label>
              <select
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedProducts.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6 flex justify-between items-center">
            <span className="text-sm text-gray-600">
              Đã chọn {selectedProducts.length} sản phẩm
            </span>
            <button
              onClick={() => handleBulkAction("delete")}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Xóa hàng loạt
            </button>
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300"
                    onChange={handleSelectAll}
                    checked={
                      selectedProducts.length === filteredProducts.length &&
                      filteredProducts.length > 0
                    }
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                  Hình ảnh
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tên sản phẩm
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Giá
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tồn kho
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Brand
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className={product.stock < 50 ? "bg-red-50" : ""}
                >
                  <td className="px-4 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => handleSelectProduct(product.id)}
                    />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-10 h-10 object-cover rounded-lg"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {product.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(product.price)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        product.stock < 50
                          ? "bg-red-100 text-red-800"
                          : "bg-green-100 text-green-800"
                      }`}
                    >
                      {product.stock} trong 1 bịch
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.brand}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                        product.status
                      )}`}
                    >
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="text-center py-12 text-gray-500">
              Không tìm thấy sản phẩm nào.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-6 space-x-2">
          <button className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50">
            Trước
          </button>
          <span className="px-3 py-2 text-sm">
            1 / {Math.ceil(filteredProducts.length / 10)}
          </span>
          <button className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50">
            Sau
          </button>
        </div>
      </div>
    </div>
  );
};

export default AllProductsPage;
