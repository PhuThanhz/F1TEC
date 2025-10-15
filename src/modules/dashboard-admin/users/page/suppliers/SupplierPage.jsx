// src/modules/users/page/suppliers/SupplierPage.jsx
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
  ArrowDownTrayIcon
} from "@heroicons/react/24/outline";

// Mock fallback data for suppliers (current date context: October 06, 2025)
const mockSuppliers = [
  {
    id: 1,
    name: "Công ty TNHH ABC",
    email: "contact@abc.com",
    phone: "0123456789",
    address: "123 Đường ABC, Quận 1, TP.HCM",
    supplierType: "Chính thức",
    status: "Active",
    createdAt: "06/10/2025 08:45"
  },
  {
    id: 2,
    name: "Doanh nghiệp XYZ",
    email: "info@xyz.com",
    phone: "0987654321",
    address: "456 Đường XYZ, Quận 3, TP.HCM",
    supplierType: "Thử nghiệm",
    status: "Active",
    createdAt: "05/10/2025 13:20"
  },
  {
    id: 3,
    name: "Hợp tác DEF Ltd",
    email: "sales@def.com",
    phone: "0111222333",
    address: "789 Đường DEF, Quận 7, TP.HCM",
    supplierType: "Chính thức",
    status: "Inactive",
    createdAt: "04/10/2025 10:10"
  },
  {
    id: 4,
    name: "Công ty GHI Corp",
    email: "admin@ghi.com",
    phone: "0444555666",
    address: "101 Đường GHI, Bình Thạnh, TP.HCM",
    supplierType: "Thử nghiệm",
    status: "Active",
    createdAt: "03/10/2025 15:30"
  }
];

// Filter options
const statusOptions = [
  { value: "all", label: "Tất cả trạng thái" },
  { value: "Active", label: "Hoạt động" },
  { value: "Inactive", label: "Không hoạt động" }
];

const supplierTypeOptions = [
  { value: "all", label: "Tất cả loại nhà cung cấp" },
  { value: "Chính thức", label: "Chính thức" },
  { value: "Thử nghiệm", label: "Thử nghiệm" },
  { value: "Đối tác chiến lược", label: "Đối tác chiến lược" }
];

const sortOptions = [
  { value: "createdAt", label: "Ngày tạo" },
  { value: "name", label: "Tên" },
  { value: "status", label: "Trạng thái" }
];

export default function SupplierPage() {
  const navigate = useNavigate();
  const [suppliers, setSuppliers] = useState(mockSuppliers); // Initialize directly with mock data
  const [filteredSuppliers, setFilteredSuppliers] = useState(mockSuppliers); // Initialize filtered with mock
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    status: "all",
    supplierType: "all",
    dateFrom: "",
    dateTo: "",
    sortBy: "createdAt"
  });
  const [bulkSelected, setBulkSelected] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Force load mock data and save to localStorage to avoid empty state
    localStorage.setItem("suppliers", JSON.stringify(mockSuppliers));
    applyFiltersAndSort(mockSuppliers);
  }, []);

  const applyFiltersAndSort = (data) => {
    let filtered = data
      .filter(
        (supplier) =>
          supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          supplier.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          supplier.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
          supplier.address.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(
        (supplier) =>
          selectedFilters.status === "all" ||
          supplier.status === selectedFilters.status
      )
      .filter(
        (supplier) =>
          selectedFilters.supplierType === "all" ||
          supplier.supplierType === selectedFilters.supplierType
      );

    // Filter by date range
    if (selectedFilters.dateFrom) {
      filtered = filtered.filter(
        (supplier) =>
          new Date(supplier.createdAt) >= new Date(selectedFilters.dateFrom)
      );
    }
    if (selectedFilters.dateTo) {
      filtered = filtered.filter(
        (supplier) =>
          new Date(supplier.createdAt) <= new Date(selectedFilters.dateTo)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (selectedFilters.sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "status":
          return a.status.localeCompare(b.status);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    setFilteredSuppliers(filtered);
  };

  useEffect(() => {
    applyFiltersAndSort(suppliers);
  }, [searchTerm, selectedFilters]);

  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedFilters({
      status: "all",
      supplierType: "all",
      dateFrom: "",
      dateTo: "",
      sortBy: "createdAt"
    });
  };

  // Bulk select
  const handleBulkSelect = (supplierId, checked) => {
    if (checked) {
      setBulkSelected((prev) => [...prev, supplierId]);
    } else {
      setBulkSelected((prev) => prev.filter((id) => id !== supplierId));
    }
  };

  const selectAll = (checked) => {
    if (checked) {
      setBulkSelected(filteredSuppliers.map((supplier) => supplier.id));
    } else {
      setBulkSelected([]);
    }
  };

  const bulkActions = [
    {
      label: "Cập nhật trạng thái",
      onClick: () =>
        alert(`Cập nhật ${bulkSelected.length} nhà cung cấp (demo)`)
    },
    {
      label: "Xóa hàng loạt",
      onClick: () => alert(`Xóa ${bulkSelected.length} nhà cung cấp (demo)`)
    }
  ];

  const handleCreateNew = () => {
    navigate("/users/suppliers/create");
  };

  const handleView = (id) => {
    navigate(`/users/suppliers/view/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/users/suppliers/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa nhà cung cấp này?`)) {
      const updatedSuppliers = suppliers.filter(
        (supplier) => supplier.id !== id
      );
      setSuppliers(updatedSuppliers);
      localStorage.setItem("suppliers", JSON.stringify(updatedSuppliers));
      applyFiltersAndSort(updatedSuppliers);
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

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Quản lý Nhà cung cấp
            </h1>
            <p className="text-gray-600 text-sm">
              Theo dõi và quản lý danh sách nhà cung cấp của bạn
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
              Thêm nhà cung cấp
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
          <div className="flex-1 relative max-w">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, email, sđt, địa chỉ..."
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
                  htmlFor="supplier-type-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Loại nhà cung cấp
                </label>
                <select
                  id="supplier-type-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.supplierType}
                  onChange={(e) =>
                    handleFilterChange("supplierType", e.target.value)
                  }
                >
                  {supplierTypeOptions.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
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
                Đã chọn {bulkSelected.length} nhà cung cấp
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
          <div
            className={`p-6 space-y-6 transition-opacity duration-300 ${
              isAnimating ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      <input
                        type="checkbox"
                        checked={
                          bulkSelected.length === filteredSuppliers.length &&
                          filteredSuppliers.length > 0
                        }
                        onChange={(e) => selectAll(e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Tên nhà cung cấp
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Số điện thoại
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Địa chỉ
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Loại nhà cung cấp
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Ngày tạo
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredSuppliers.map((supplier) => (
                    <tr
                      key={supplier.id}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 cursor-pointer"
                      onClick={() => handleView(supplier.id)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={bulkSelected.includes(supplier.id)}
                          onChange={(e) =>
                            handleBulkSelect(supplier.id, e.target.checked)
                          }
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {supplier.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {supplier.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {supplier.phone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {supplier.address}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
                          {supplier.supplierType}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusTag(supplier.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {supplier.createdAt}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleView(supplier.id);
                            }}
                            className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all duration-200"
                            title="Xem chi tiết"
                          >
                            <EyeIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEdit(supplier.id);
                            }}
                            className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-all duration-200"
                            title="Chỉnh sửa"
                          >
                            <PencilSquareIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(supplier.id);
                            }}
                            className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-all duration-200"
                            title="Xóa"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Empty State - Now hidden since data is loaded */}
            {filteredSuppliers.length === 0 && (
              <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
                <UserIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Không có nhà cung cấp nào
                </h3>
                <p className="text-gray-500">
                  Hãy thử thay đổi bộ lọc hoặc thêm nhà cung cấp mới để bắt đầu.
                </p>
                <button
                  onClick={handleCreateNew}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Thêm nhà cung cấp đầu tiên
                </button>
              </div>
            )}

            {/* Pagination */}
            {Math.ceil(suppliers.length / 10) > 1 && (
              <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Hiển thị 1 đến {Math.min(10, filteredSuppliers.length)} của{" "}
                  {filteredSuppliers.length} kết quả
                </div>
                <div className="flex items-center space-x-2">
                  <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50">
                    Trước
                  </button>
                  <span className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm">
                    Trang 1 / {Math.ceil(filteredSuppliers.length / 10)}
                  </span>
                  <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50">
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
