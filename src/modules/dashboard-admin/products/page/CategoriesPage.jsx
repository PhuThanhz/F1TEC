// CategoriesPage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ArrowDownTrayIcon,
  XMarkIcon,
  FunnelIcon,
  ExclamationTriangleIcon,
  ArrowLeftIcon
} from "@heroicons/react/24/outline";

// Categories Add Form Component
const CategoriesAddForm = ({ onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    category_name: "",
    description: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.category_name.trim()) {
      newErrors.category_name = "Tên loại sản phẩm là bắt buộc";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const newCategory = {
        id: Date.now(),
        ...formData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        deleted_at: null // For soft delete
      };
      onSubmit(newCategory);
    } catch (error) {
      alert("Lỗi khi thêm loại sản phẩm (demo)");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Thêm loại sản phẩm mới
            </h1>
            <p className="text-sm text-gray-600">
              Điền thông tin để thêm loại sản phẩm vào hệ thống
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Thông tin cơ bản */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Thông tin cơ bản
              </h2>
              <div className="space-y-2">
                <label
                  htmlFor="category_name"
                  className="text-sm font-semibold text-gray-700 block"
                >
                  Tên loại sản phẩm <span className="text-red-500">*</span>
                </label>
                <input
                  id="category_name"
                  type="text"
                  name="category_name"
                  value={formData.category_name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                    errors.category_name ? "border-red-500" : "border-gray-200"
                  }`}
                  placeholder="Ví dụ: Mỹ phẩm, Thực phẩm, Chăm sóc sức khỏe"
                />
                {errors.category_name && (
                  <p className="text-red-600 text-xs flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.category_name}
                  </p>
                )}
              </div>
              <div className="space-y-2 mt-4">
                <label
                  htmlFor="description"
                  className="text-sm font-semibold text-gray-700 block"
                >
                  Mô tả loại sản phẩm
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm resize-none"
                  placeholder="Dùng để hiển thị phần giới thiệu trong trang chi tiết loại sản phẩm"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
                disabled={isSubmitting}
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang lưu...
                  </>
                ) : (
                  <>Lưu loại sản phẩm</>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default function CategoriesPage() {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState("list"); // "list" or "form"
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    sortBy: "category_name"
  });
  const [showFilters, setShowFilters] = useState(false);
  const [bulkSelected, setBulkSelected] = useState([]);
  const [categories, setCategories] = useState([
    {
      id: 1,
      category_name: "Mỹ phẩm",
      description: "Các sản phẩm chăm sóc da và makeup",
      created_at: "2023-01-15",
      updated_at: "2023-01-15",
      deleted_at: null
    },
    {
      id: 2,
      category_name: "Thực phẩm",
      description: "Sản phẩm thực phẩm và đồ uống",
      created_at: "2023-02-20",
      updated_at: "2023-02-20",
      deleted_at: null
    },
    {
      id: 3,
      category_name: "Chăm sóc sức khỏe",
      description: "Sản phẩm hỗ trợ sức khỏe và dinh dưỡng",
      created_at: "2023-03-10",
      updated_at: "2023-03-10",
      deleted_at: null
    },
    {
      id: 4,
      category_name: "Đồ gia dụng",
      description: "Sản phẩm gia dụng và nội thất",
      created_at: "2023-04-05",
      updated_at: "2023-04-05",
      deleted_at: null
    },
    {
      id: 5,
      category_name: "Thời trang",
      description: "Quần áo và phụ kiện thời trang",
      created_at: "2023-05-12",
      updated_at: "2023-05-12",
      deleted_at: null
    }
  ]);

  const sortOptions = [{ value: "category_name", label: "Tên loại sản phẩm" }];

  // Tính toán summary (filter deleted_at null)
  const activeCategoriesList = categories.filter((c) => c.deleted_at === null);

  // Filtered categories (filter deleted_at null)
  const getFilteredCategories = () => {
    let filtered = activeCategoriesList.filter(
      (category) =>
        category.category_name
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        category.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort
    filtered.sort((a, b) => {
      switch (selectedFilters.sortBy) {
        case "category_name":
          return a.category_name.localeCompare(b.category_name);
        default:
          return 0;
      }
    });

    return filtered.slice(0, 10); // Limit for demo
  };

  const filteredCategories = getFilteredCategories();

  // Handle filter change
  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Reset filters
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedFilters({
      sortBy: "category_name"
    });
  };

  // Bulk select
  const handleBulkSelect = (categoryId, checked) => {
    if (checked) {
      setBulkSelected((prev) => [...prev, categoryId]);
    } else {
      setBulkSelected((prev) => prev.filter((id) => id !== categoryId));
    }
  };

  const selectAll = (checked) => {
    if (checked) {
      setBulkSelected(filteredCategories.map((category) => category.id));
    } else {
      setBulkSelected([]);
    }
  };

  const bulkActions = [
    {
      label: "Xóa hàng loạt",
      onClick: () => alert(`Xóa ${bulkSelected.length} loại sản phẩm (demo)`)
    }
  ];

  // Handle create new category
  const handleCreateNew = () => {
    setCurrentView("form");
  };

  // Handle add category submit
  const handleAddCategory = (newCategory) => {
    setCategories((prev) => [...prev, newCategory]);
    alert("Thêm loại sản phẩm thành công! (demo)");
    setCurrentView("list");
  };

  // Handle back to list
  const handleBackToList = () => {
    setCurrentView("list");
  };

  if (currentView === "form") {
    return (
      <CategoriesAddForm
        onSubmit={handleAddCategory}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Danh sách loại sản phẩm
            </h1>
            <p className="text-gray-600 text-sm">
              Quản lý và theo dõi các loại sản phẩm trên hệ thống
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => alert("Xuất dữ liệu (demo)")}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Xuất dữ liệu
            </button>
            <button
              onClick={handleCreateNew}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <PlusIcon className="w-4 h-4" />
              Thêm loại sản phẩm
            </button>
          </div>
        </div>

        {/* Search and Filter Toggle */}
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
              placeholder="Tìm kiếm theo tên loại sản phẩm, mô tả..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="sort-by"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Sắp xếp theo
                </label>
                <select
                  id="sort-by"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.sortBy}
                  onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                >
                  {sortOptions.map((sort) => (
                    <option key={sort.value} value={sort.value}>
                      {sort.label}
                    </option>
                  ))}
                </select>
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

        {/* Bulk Actions */}
        {bulkSelected.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex justify-between items-center">
            <span className="text-sm text-yellow-800">
              Đã chọn {bulkSelected.length} loại sản phẩm
            </span>
            <div className="flex gap-2">
              {bulkActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className="px-3 py-1.5 text-xs bg-yellow-200 text-yellow-800 rounded hover:bg-yellow-300 transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={
                      bulkSelected.length === filteredCategories.length &&
                      filteredCategories.length > 0
                    }
                    onChange={(e) => selectAll(e.target.checked)}
                    className="rounded"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Tên loại sản phẩm
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Mô tả ngắn
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCategories.map((category) => (
                <tr
                  key={category.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={bulkSelected.includes(category.id)}
                      onChange={(e) =>
                        handleBulkSelect(category.id, e.target.checked)
                      }
                      className="rounded"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    <button
                      onClick={() =>
                        navigate(`/products/categories/details/${category.id}`)
                      }
                      className="hover:text-blue-600"
                    >
                      {category.category_name}
                    </button>
                  </td>
                  <td
                    className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate"
                    title={category.description}
                  >
                    {category.description}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">
              Không tìm thấy loại sản phẩm nào.
            </p>
            <button
              onClick={handleCreateNew}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Thêm loại sản phẩm mới
            </button>
          </div>
        )}
      </div>

      {/* Pagination (demo) */}
      {activeCategoriesList.length > 10 && (
        <div className="flex justify-between items-center bg-white rounded-2xl shadow-lg p-4">
          <div className="text-sm text-gray-500">
            Hiển thị 1-10 của {activeCategoriesList.length} kết quả
          </div>
          <div className="space-x-2">
            <button
              className="px-3 py-2 border rounded-lg disabled:opacity-50"
              disabled
            >
              Trước
            </button>
            <span className="px-3 py-2 bg-blue-100 text-blue-800 rounded-lg">
              1
            </span>
            <button className="px-3 py-2 border rounded-lg">Sau</button>
          </div>
        </div>
      )}
    </div>
  );
}
