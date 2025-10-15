// src/modules/dashboard-admin/products/page/AllProductsPage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  ArrowDownTrayIcon,
  ArrowDownOnSquareIcon,
  XMarkIcon,
  ChevronDownIcon,
  FunnelIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

const AllProductsPage = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [bulkAction, setBulkAction] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const itemsPerPage = 10;
  const categories = ["Tất cả", "Mỹ phẩm", "Thực phẩm", "Chăm sóc sức khỏe"];
  const brands = ["Shiseido", "Kikkoman", "Meiji", "Lotus Japan"];

  const mockProducts = [
    {
      id: 1,
      image: "https://via.placeholder.com/80x80?text=Shiseido",
      ten_san_pham: "Kem dưỡng da Shiseido Ultimune",
      kha_dung: 150,
      ton: 197,
      dat: 20,
      cho_nhap: 30,
      loai: "Mỹ phẩm",
      thuong_hieu: "Shiseido",
      createdAt: "2025-10-01"
    },
    {
      id: 2,
      image: "https://via.placeholder.com/80x80?text=Kikkoman",
      ten_san_pham: "Nước tương Kikkoman Premium",
      kha_dung: 120,
      ton: 199,
      dat: 15,
      cho_nhap: 25,
      loai: "Thực phẩm",
      thuong_hieu: "Kikkoman",
      createdAt: "2025-10-02"
    },
    {
      id: 3,
      image: "https://via.placeholder.com/80x80?text=Meiji",
      ten_san_pham: "Sữa Meiji cho trẻ em",
      kha_dung: 30,
      ton: 45,
      dat: 10,
      cho_nhap: 5,
      loai: "Chăm sóc sức khỏe",
      thuong_hieu: "Meiji",
      createdAt: "2025-10-03"
    },
    ...Array.from({ length: 7 }, (_, i) => ({
      id: i + 4,
      image: "https://via.placeholder.com/80x80?text=Lotus",
      ten_san_pham: `Sản phẩm Nhật Lotus mẫu ${i + 4}`,
      kha_dung: Math.floor(Math.random() * 100),
      ton: Math.floor(Math.random() * 300),
      dat: Math.floor(Math.random() * 50),
      cho_nhap: Math.floor(Math.random() * 50),
      loai: categories[Math.floor(Math.random() * (categories.length - 1)) + 1],
      thuong_hieu: brands[Math.floor(Math.random() * brands.length)],
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0]
    }))
  ];

  useEffect(() => {
    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  useEffect(() => {
    let filtered = products.filter((p) => {
      const matchesSearch = p.ten_san_pham
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesCategory =
        !selectedCategory ||
        selectedCategory === "Tất cả" ||
        p.loai === selectedCategory;
      const matchesBrand =
        !selectedBrand ||
        selectedBrand === "Tất cả" ||
        p.thuong_hieu === selectedBrand;
      const matchesFromDate =
        !fromDate || new Date(p.createdAt) >= new Date(fromDate);
      const matchesToDate =
        !toDate || new Date(p.createdAt) <= new Date(toDate);
      return (
        matchesSearch &&
        matchesCategory &&
        matchesBrand &&
        matchesFromDate &&
        matchesToDate
      );
    });
    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedBrand, fromDate, toDate, products]);

  const indexOfLastProduct = currentPage * itemsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - itemsPerPage;
  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(currentProducts.map((p) => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleBulkAction = async (action) => {
    if (selectedProducts.length === 0) return;
    try {
      if (action === "delete") {
        setProducts(products.filter((p) => !selectedProducts.includes(p.id)));
        console.log(`Bulk delete: ${selectedProducts}`);
      }
      setSelectedProducts([]);
      setBulkAction("");
    } catch (err) {
      alert(`Lỗi khi thực hiện ${action}: ${err.message}`);
    }
  };

  const handleSingleDelete = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const confirmDelete = () => {
    if (!productToDelete) return;
    setProducts(products.filter((p) => p.id !== productToDelete.id));
    setFilteredProducts(
      filteredProducts.filter((p) => p.id !== productToDelete.id)
    );
    console.log(`Single delete: ${productToDelete.id}`);
    closeDeleteModal();
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setProductToDelete(null);
  };

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") closeDeleteModal();
    };
    if (showDeleteModal) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [showDeleteModal]);

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("Tất cả");
    setSelectedBrand("Tất cả");
    setFromDate("");
    setToDate("");
  };

  const handleImportData = () => {
    // Mock: Trigger file input or navigate to import page
    console.log("Nhập dữ liệu");
    // Ví dụ: document.getElementById('file-input').click();
  };

  const handleExportData = () => {
    // Mock: Export CSV
    const csv = products
      .map(
        (p) =>
          `${p.ten_san_pham},${p.kha_dung},${p.ton},${p.dat},${p.cho_nhap},${p.loai},${p.thuong_hieu}`
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "products-lotus-japan.csv";
    a.click();
    console.log("Xuất dữ liệu");
  };

  return (
    <>
      <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-6 gap-4">
              <h1 className="text-3xl font-bold text-gray-900">
                Danh sách sản phẩm Lotus Japan
              </h1>
              <div className="flex flex-wrap gap-2 sm:gap-3 justify-end">
                <button
                  onClick={handleImportData}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-700 transition-colors shadow-sm text-sm"
                >
                  <ArrowDownTrayIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Nhập dữ liệu</span>
                </button>
                <button
                  onClick={handleExportData}
                  className="flex items-center gap-1.5 px-3 py-2 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-700 transition-colors shadow-sm text-sm"
                >
                  <ArrowDownOnSquareIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Xuất dữ liệu</span>
                </button>
                <button
                  onClick={() => navigate("/new-combo")}
                  className="flex items-center gap-1.5 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm text-sm"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Tạo combo</span>
                </button>
                <button
                  onClick={() => navigate("/new-product")}
                  className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm"
                >
                  <PlusIcon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Tạo sản phẩm</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md"
              >
                <FunnelIcon className="w-4 h-4 mr-2" />
                {showFilters ? "Ẩn bộ lọc" : "Thêm điều kiện lọc"}
                <ChevronDownIcon
                  className={`w-4 h-4 ml-2 transition-transform duration-200 ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Tìm theo tên sản phẩm..."
                  className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            {showFilters && (
              <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Loại
                    </label>
                    <select
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Thương hiệu
                    </label>
                    <select
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                    >
                      {brands.map((brand) => (
                        <option key={brand} value={brand}>
                          {brand}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Từ ngày
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Đến ngày
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4">
                  <button
                    onClick={resetFilters}
                    className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <XMarkIcon className="w-4 h-4 inline mr-2" />
                    Reset bộ lọc
                  </button>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Áp dụng
                  </button>
                </div>
              </div>
            )}

            {selectedProducts.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-4 flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Đã chọn {selectedProducts.length} sản phẩm
                </span>
                <div className="flex items-center gap-2">
                  <select
                    value={bulkAction}
                    onChange={(e) => setBulkAction(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-md text-sm"
                  >
                    <option value="">Chọn hành động...</option>
                    <option value="delete">Xóa hàng loạt</option>
                  </select>
                  <button
                    onClick={() => handleBulkAction(bulkAction)}
                    disabled={!bulkAction}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                  >
                    Thực hiện
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">
                  Danh sách sản phẩm ({filteredProducts.length})
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                    <tr>
                      <th className="px-4 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider w-12">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300"
                          onChange={handleSelectAll}
                          checked={
                            selectedProducts.length ===
                              currentProducts.length &&
                            currentProducts.length > 0
                          }
                        />
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Tên sản phẩm
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Khả dụng
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Tồn
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Đặt
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Chờ nhập
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Loại
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                        Thương hiệu
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300"
                            checked={selectedProducts.includes(product.id)}
                            onChange={() => handleSelectProduct(product.id)}
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-3">
                            <img
                              src={product.image}
                              alt={product.ten_san_pham}
                              className="w-10 h-10 object-cover rounded-lg flex-shrink-0"
                              onError={(e) => {
                                e.target.src =
                                  "https://via.placeholder.com/80x80?text=No+Image";
                              }}
                            />
                            <div className="text-sm font-medium text-gray-900">
                              {product.ten_san_pham}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.kha_dung}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.ton}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.dat}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.cho_nhap}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.loai}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {product.thuong_hieu}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredProducts.length === 0 && (
                <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
                  <ExclamationTriangleIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Không có sản phẩm nào
                  </h3>
                  <p className="text-gray-500">
                    Hãy thử thay đổi bộ lọc để bắt đầu.
                  </p>
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center mt-6 space-x-2">
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(prev - 1, 1))
                  }
                  disabled={currentPage === 1}
                  className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50 disabled:opacity-50"
                >
                  Trước
                </button>
                <span className="px-3 py-2 text-sm">
                  {currentPage} / {totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50 disabled:opacity-50"
                >
                  Sau
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center">
                <ExclamationTriangleIcon className="w-6 h-6 text-red-500 mr-2" />
                <h3 className="text-lg font-bold text-gray-900">
                  Xác nhận xóa
                </h3>
              </div>
              <button
                onClick={closeDeleteModal}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <XMarkIcon className="w-6 h-6 text-gray-400" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-sm text-gray-600 mb-4">
                Bạn có chắc muốn xóa sản phẩm{" "}
                <strong>"{productToDelete?.ten_san_pham}"</strong>? Hành động
                này không thể hoàn tác.
              </p>
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end space-x-3">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AllProductsPage;
