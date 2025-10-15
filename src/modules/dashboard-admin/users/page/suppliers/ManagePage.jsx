// src/modules/users/page/distributors/ManagePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserGroupIcon,
  ArrowUturnLeftIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  XMarkIcon,
  EyeIcon,
  PencilSquareIcon,
  TrashIcon,
  UserIcon,
  CheckCircleIcon,
  ClockIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  ExclamationTriangleIcon,
  SparklesIcon,
  TagIcon,
  ShoppingBagIcon
} from "@heroicons/react/24/outline";

// Enhanced mock fallback data for brands (updated with brand codes, current date context: October 07, 2025)
const mockBrands = [
  {
    id: 1,
    brandCode: "NH001",
    name: "Thương hiệu ABC Fashion",
    description: "Thương hiệu thời trang cao cấp dành cho phụ nữ",
    logo: "https://via.placeholder.com/150x50?text=ABC+Fashion",
    status: "Active",
    category: "Thời trang",
    totalProducts: 250,
    createdAt: "07/10/2025 10:30"
  },
  {
    id: 2,
    brandCode: "NH002",
    name: "Nhãn hàng XYZ Electronics",
    description: "Chuyên cung cấp thiết bị điện tử thông minh",
    logo: "https://via.placeholder.com/150x50?text=XYZ+Electronics",
    status: "Active",
    category: "Điện tử",
    totalProducts: 180,
    createdAt: "06/10/2025 14:30"
  },
  {
    id: 3,
    brandCode: "NH003",
    name: "Brand GHI Home Decor",
    description: "Sản phẩm trang trí nội thất hiện đại",
    logo: "https://via.placeholder.com/150x50?text=GHI+Home",
    status: "Inactive",
    category: "Nội thất",
    totalProducts: 95,
    createdAt: "05/10/2025 11:20"
  },
  {
    id: 4,
    brandCode: "NH004",
    name: "Thương hiệu JKL Sports",
    description: "Dụng cụ thể thao và trang phục chuyên nghiệp",
    logo: "https://via.placeholder.com/150x50?text=JKL+Sports",
    status: "Active",
    category: "Thể thao",
    totalProducts: 320,
    createdAt: "04/10/2025 16:45"
  },
  {
    id: 5,
    brandCode: "NH005",
    name: "Nhãn hàng MNO Beauty",
    description: "Sản phẩm làm đẹp tự nhiên và hữu cơ",
    logo: "https://via.placeholder.com/150x50?text=MNO+Beauty",
    status: "Active",
    category: "Làm đẹp",
    totalProducts: 150,
    createdAt: "03/10/2025 09:00"
  },
  {
    id: 6,
    brandCode: "NH006",
    name: "Brand PQR Food",
    description: "Thực phẩm hữu cơ và lành mạnh",
    logo: "https://via.placeholder.com/150x50?text=PQR+Food",
    status: "Inactive",
    category: "Thực phẩm",
    totalProducts: 210,
    createdAt: "02/10/2025 15:15"
  },
  {
    id: 7,
    brandCode: "NH007",
    name: "Thương hiệu STU Tech",
    description: "Công nghệ và phụ kiện hiện đại",
    logo: "https://via.placeholder.com/150x50?text=STU+Tech",
    status: "Active",
    category: "Công nghệ",
    totalProducts: 400,
    createdAt: "01/10/2025 12:45"
  },
  {
    id: 8,
    brandCode: "NH008",
    name: "Nhãn hàng VWX Kids",
    description: "Sản phẩm dành cho trẻ em an toàn",
    logo: "https://via.placeholder.com/150x50?text=VWX+Kids",
    status: "Active",
    category: "Trẻ em",
    totalProducts: 120,
    createdAt: "30/09/2025 18:20"
  },
  {
    id: 9,
    brandCode: "NH009",
    name: "Brand YZ Auto",
    description: "Phụ kiện ô tô cao cấp",
    logo: "https://via.placeholder.com/150x50?text=YZ+Auto",
    status: "Active",
    category: "Ô tô",
    totalProducts: 85,
    createdAt: "29/09/2025 08:50"
  },
  {
    id: 10,
    brandCode: "NH010",
    name: "Thương hiệu ABC2 Books",
    description: "Sách và tài liệu giáo dục",
    logo: "https://via.placeholder.com/150x50?text=ABC2+Books",
    status: "Inactive",
    category: "Sách",
    totalProducts: 500,
    createdAt: "28/09/2025 13:10"
  },
  {
    id: 11,
    brandCode: "NH011",
    name: "Nhãn hàng DEF Health",
    description: "Sản phẩm sức khỏe và dinh dưỡng",
    logo: "https://via.placeholder.com/150x50?text=DEF+Health",
    status: "Active",
    category: "Sức khỏe",
    totalProducts: 300,
    createdAt: "27/09/2025 17:35"
  }
];

// Enhanced filter options with icons
const statusOptions = [
  { value: "all", label: "Tất cả trạng thái", icon: null },
  { value: "Active", label: "Hoạt động", icon: CheckCircleIcon },
  { value: "Inactive", label: "Không hoạt động", icon: ClockIcon }
];

const categoryOptions = [
  { value: "all", label: "Tất cả danh mục", icon: null },
  { value: "Thời trang", label: "Thời trang", icon: ShoppingBagIcon },
  { value: "Điện tử", label: "Điện tử", icon: SparklesIcon },
  { value: "Nội thất", label: "Nội thất", icon: UserIcon },
  { value: "Thể thao", label: "Thể thao", icon: ExclamationTriangleIcon },
  { value: "Làm đẹp", label: "Làm đẹp", icon: TagIcon }
];

const sortOptions = [
  { value: "createdAt", label: "Ngày đăng ký (Mới nhất)", icon: ClockIcon },
  { value: "name", label: "Tên (A-Z)", icon: UserGroupIcon },
  { value: "brandCode", label: "Mã nhãn hàng", icon: TagIcon },
  { value: "totalProducts", label: "Số sản phẩm", icon: ShoppingBagIcon }
];

export default function ManagePage() {
  const navigate = useNavigate();
  const [brands, setBrands] = useState([]);
  const [filteredBrands, setFilteredBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    status: "all",
    category: "all",
    dateFrom: "",
    dateTo: "",
    sortBy: "createdAt"
  });
  const [bulkSelected, setBulkSelected] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);

  useEffect(() => {
    // Simulate loading from localStorage or API
    const loadBrands = () => {
      const stored = localStorage.getItem("brands");
      const data = stored ? JSON.parse(stored) : mockBrands;
      setBrands(data);
      setFilteredBrands(data);
      setLoading(false);
    };

    loadBrands();
  }, []);

  const applyFiltersAndSort = (data) => {
    let filtered = data
      .filter(
        (brand) =>
          brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          brand.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          brand.brandCode.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(
        (brand) =>
          selectedFilters.status === "all" ||
          brand.status === selectedFilters.status
      )
      .filter(
        (brand) =>
          selectedFilters.category === "all" ||
          brand.category === selectedFilters.category
      );

    // Filter by date range (format: DD/MM/YYYY)
    if (selectedFilters.dateFrom) {
      const fromDate = new Date(
        selectedFilters.dateFrom.split("/").reverse().join("-")
      );
      filtered = filtered.filter((brand) => {
        const createdDate = new Date(
          brand.createdAt.split("/").reverse().join("-")
        );
        return createdDate >= fromDate;
      });
    }
    if (selectedFilters.dateTo) {
      const toDate = new Date(
        selectedFilters.dateTo.split("/").reverse().join("-")
      );
      filtered = filtered.filter((brand) => {
        const createdDate = new Date(
          brand.createdAt.split("/").reverse().join("-")
        );
        return createdDate <= toDate;
      });
    }

    // Sort
    filtered.sort((a, b) => {
      switch (selectedFilters.sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "brandCode":
          return a.brandCode.localeCompare(b.brandCode);
        case "totalProducts":
          return b.totalProducts - a.totalProducts;
        default:
          const dateA = new Date(a.createdAt.split("/").reverse().join("-"));
          const dateB = new Date(b.createdAt.split("/").reverse().join("-"));
          return dateB - dateA;
      }
    });

    setFilteredBrands(filtered);
    setCurrentPage(1); // Reset to first page on filter change
  };

  useEffect(() => {
    if (!loading) {
      applyFiltersAndSort(brands);
    }
  }, [searchTerm, selectedFilters, brands, loading]);

  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedFilters({
      status: "all",
      category: "all",
      dateFrom: "",
      dateTo: "",
      sortBy: "createdAt"
    });
  };

  // Bulk select
  const handleBulkSelect = (brandId, checked) => {
    if (checked) {
      setBulkSelected((prev) => [...new Set([...prev, brandId])]);
    } else {
      setBulkSelected((prev) => prev.filter((id) => id !== brandId));
    }
  };

  const selectAll = (checked) => {
    if (checked) {
      setBulkSelected(filteredBrands.map((brand) => brand.id));
    } else {
      setBulkSelected([]);
    }
  };

  const bulkActions = [
    {
      label: "Cập nhật trạng thái",
      onClick: () => alert(`Cập nhật ${bulkSelected.length} nhãn hàng (demo)`)
    },
    {
      label: "Xóa hàng loạt",
      onClick: () => alert(`Xóa ${bulkSelected.length} nhãn hàng (demo)`)
    }
  ];

  const handleCreateNew = () => {
    navigate("/users/distributors/create");
  };

  const handleView = (id) => {
    navigate(`/users/distributors/view/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/users/distributors/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa nhãn hàng này?`)) {
      const updatedBrands = brands.filter((brand) => brand.id !== id);
      setBrands(updatedBrands);
      localStorage.setItem("brands", JSON.stringify(updatedBrands));
      applyFiltersAndSort(updatedBrands);
    }
  };

  // Status badge
  const getStatusTag = (status) => {
    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          status === "Active"
            ? "bg-green-100 text-green-800 border border-green-200"
            : "bg-gray-100 text-gray-800 border border-gray-200"
        }`}
      >
        {status === "Active" ? "Hoạt động" : "Không hoạt động"}
      </span>
    );
  };

  // Pagination
  const totalPages = Math.ceil(filteredBrands.length / itemsPerPage);
  const paginatedBrands = filteredBrands.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải danh sách nhãn hàng...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Quản lý Nhãn hàng
            </h1>
            <p className="text-gray-600 text-sm">
              Theo dõi và quản lý danh sách nhãn hàng của bạn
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
              Thêm nhãn hàng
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
              placeholder="Tìm kiếm theo mã NH, tên, mô tả..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="status-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Trạng thái
                </label>
                <select
                  id="status-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                >
                  {statusOptions.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="category-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Danh mục
                </label>
                <select
                  id="category-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.category}
                  onChange={(e) =>
                    handleFilterChange("category", e.target.value)
                  }
                >
                  {categoryOptions.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="date-from"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Từ ngày
                </label>
                <input
                  id="date-from"
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.dateFrom}
                  onChange={(e) =>
                    handleFilterChange("dateFrom", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="date-to"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Đến ngày
                </label>
                <input
                  id="date-to"
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.dateTo}
                  onChange={(e) => handleFilterChange("dateTo", e.target.value)}
                />
              </div>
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
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-4 shadow-md">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <span className="text-sm font-semibold text-blue-800 flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4" />
                Đã chọn {bulkSelected.length} nhãn hàng
              </span>
              <div className="flex gap-3">
                {bulkActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={action.onClick}
                    className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="p-6 space-y-6">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      <input
                        type="checkbox"
                        checked={
                          bulkSelected.length === paginatedBrands.length &&
                          paginatedBrands.length > 0
                        }
                        onChange={(e) => selectAll(e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Mã nhãn hàng
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Logo
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Tên nhãn hàng
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Mô tả
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Danh mục
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Số sản phẩm
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Ngày đăng ký
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {paginatedBrands.map((brand) => (
                    <tr
                      key={brand.id}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 cursor-pointer"
                      onClick={() => handleView(brand.id)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={bulkSelected.includes(brand.id)}
                          onChange={(e) =>
                            handleBulkSelect(brand.id, e.target.checked)
                          }
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {brand.brandCode}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          className="h-10 w-auto rounded-lg object-contain"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {brand.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                        {brand.description}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
                          {brand.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {brand.totalProducts.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusTag(brand.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {brand.createdAt}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State */}
            {filteredBrands.length === 0 && (
              <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
                <TagIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Không có nhãn hàng nào
                </h3>
                <p className="text-gray-500">
                  Hãy thử thay đổi bộ lọc hoặc thêm nhãn hàng mới để bắt đầu.
                </p>
                <button
                  onClick={handleCreateNew}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Thêm nhãn hàng đầu tiên
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{" "}
                  {Math.min(currentPage * itemsPerPage, filteredBrands.length)}{" "}
                  của {filteredBrands.length} kết quả
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Trước
                  </button>
                  <span className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm">
                    Trang {currentPage} / {totalPages}
                  </span>
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Sau
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
