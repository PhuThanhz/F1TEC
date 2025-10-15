// src/modules/users/page/staff/StaffPage.jsx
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

// Mock fallback data (updated with employee codes, current date context: October 07, 2025)
const mockStaff = [
  {
    id: 1,
    employeeCode: "NV001",
    name: "Nguyễn Văn A",
    email: "nguyenvana@lotusjapanmall.com",
    phone: "0123456789",
    role: "Nhân viên trực chat",
    status: "Active",
    department: "Hỗ trợ khách hàng",
    createdAt: "07/10/2025 10:30"
  },
  {
    id: 2,
    employeeCode: "NV002",
    name: "Trần Thị B",
    email: "tranthib@lotusjapanmall.com",
    phone: "0987654321",
    role: "Nhân viên cửa hàng",
    status: "Active",
    department: "Bán hàng",
    createdAt: "06/10/2025 14:15"
  },
  {
    id: 3,
    employeeCode: "NV003",
    name: "Lê Văn C",
    email: "levanc@lotusjapanmall.com",
    phone: "0111222333",
    role: "Cửa hàng trưởng",
    status: "Inactive",
    department: "Quản lý cửa hàng",
    createdAt: "05/10/2025 09:45"
  },
  {
    id: 4,
    employeeCode: "NV004",
    name: "Phạm Thị D",
    email: "phamthid@lotusjapanmall.com",
    phone: "0444555666",
    role: "Quản trị viên",
    status: "Active",
    department: "IT",
    createdAt: "04/10/2025 16:20"
  }
];

// Filter options
const statusOptions = [
  { value: "all", label: "Tất cả trạng thái" },
  { value: "Active", label: "Hoạt động" },
  { value: "Inactive", label: "Không hoạt động" }
];

const departmentOptions = [
  { value: "all", label: "Tất cả bộ phận" },
  { value: "Hỗ trợ khách hàng", label: "Hỗ trợ khách hàng" },
  { value: "Bán hàng", label: "Bán hàng" },
  { value: "Quản lý cửa hàng", label: "Quản lý cửa hàng" },
  { value: "IT", label: "IT" },
  { value: "Logistics", label: "Logistics" },
  { value: "Kế toán", label: "Kế toán" }
];

const roleOptions = [
  { value: "all", label: "Tất cả vai trò" },
  { value: "Nhân viên trực chat", label: "Nhân viên trực chat" },
  { value: "Nhân viên cửa hàng", label: "Nhân viên cửa hàng" },
  { value: "Cửa hàng trưởng", label: "Cửa hàng trưởng" },
  { value: "Quản trị viên", label: "Quản trị viên" }
];

const sortOptions = [
  { value: "createdAt", label: "Ngày tạo" },
  { value: "name", label: "Tên" },
  { value: "employeeCode", label: "Mã nhân viên" },
  { value: "status", label: "Trạng thái" }
];

export default function StaffPage() {
  const navigate = useNavigate();
  const [staff, setStaff] = useState(mockStaff); // Initialize directly with mock data
  const [filteredStaff, setFilteredStaff] = useState(mockStaff); // Initialize filtered with mock
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    status: "all",
    department: "all",
    role: "all",
    dateFrom: "",
    dateTo: "",
    sortBy: "createdAt"
  });
  const [bulkSelected, setBulkSelected] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Force load mock data and save to localStorage to avoid empty state
    localStorage.setItem("staff", JSON.stringify(mockStaff));
    applyFiltersAndSort(mockStaff);
  }, []);

  const applyFiltersAndSort = (data) => {
    let filtered = data
      .filter(
        (employee) =>
          employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          employee.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
          employee.employeeCode
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          employee.role.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(
        (employee) =>
          selectedFilters.status === "all" ||
          employee.status === selectedFilters.status
      )
      .filter(
        (employee) =>
          selectedFilters.department === "all" ||
          employee.department === selectedFilters.department
      )
      .filter(
        (employee) =>
          selectedFilters.role === "all" ||
          employee.role === selectedFilters.role
      );

    // Filter by date range
    if (selectedFilters.dateFrom) {
      filtered = filtered.filter(
        (employee) =>
          new Date(employee.createdAt) >= new Date(selectedFilters.dateFrom)
      );
    }
    if (selectedFilters.dateTo) {
      filtered = filtered.filter(
        (employee) =>
          new Date(employee.createdAt) <= new Date(selectedFilters.dateTo)
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (selectedFilters.sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "employeeCode":
          return a.employeeCode.localeCompare(b.employeeCode);
        case "status":
          return a.status.localeCompare(b.status);
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    setFilteredStaff(filtered);
  };

  useEffect(() => {
    applyFiltersAndSort(staff);
  }, [searchTerm, selectedFilters]);

  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedFilters({
      status: "all",
      department: "all",
      role: "all",
      dateFrom: "",
      dateTo: "",
      sortBy: "createdAt"
    });
  };

  // Bulk select
  const handleBulkSelect = (employeeId, checked) => {
    if (checked) {
      setBulkSelected((prev) => [...prev, employeeId]);
    } else {
      setBulkSelected((prev) => prev.filter((id) => id !== employeeId));
    }
  };

  const selectAll = (checked) => {
    if (checked) {
      setBulkSelected(filteredStaff.map((employee) => employee.id));
    } else {
      setBulkSelected([]);
    }
  };

  const bulkActions = [
    {
      label: "Cập nhật trạng thái",
      onClick: () => alert(`Cập nhật ${bulkSelected.length} nhân viên (demo)`)
    },
    {
      label: "Xóa hàng loạt",
      onClick: () => alert(`Xóa ${bulkSelected.length} nhân viên (demo)`)
    }
  ];

  const handleCreateNew = () => {
    navigate("/users/staff/create");
  };

  const handleView = (id) => {
    navigate(`/users/staff/view/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/users/staff/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa nhân viên này?`)) {
      const updatedStaff = staff.filter((employee) => employee.id !== id);
      setStaff(updatedStaff);
      localStorage.setItem("staff", JSON.stringify(updatedStaff));
      applyFiltersAndSort(updatedStaff);
    }
  };

  const handleBackToOverview = () => {
    navigate("/users/overview");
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
              Quản lý Nhân viên
            </h1>
            <p className="text-gray-600 text-sm">
              Theo dõi và quản lý đội ngũ nhân viên của bạn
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
              Thêm nhân viên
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
              placeholder="Tìm kiếm theo mã NV, tên, email, sđt, vai trò..."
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
                  htmlFor="department-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Bộ phận
                </label>
                <select
                  id="department-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.department}
                  onChange={(e) =>
                    handleFilterChange("department", e.target.value)
                  }
                >
                  {departmentOptions.map((dept) => (
                    <option key={dept.value} value={dept.value}>
                      {dept.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="role-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Vai trò
                </label>
                <select
                  id="role-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.role}
                  onChange={(e) => handleFilterChange("role", e.target.value)}
                >
                  {roleOptions.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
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
                Đã chọn {bulkSelected.length} nhân viên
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
                          bulkSelected.length === filteredStaff.length &&
                          filteredStaff.length > 0
                        }
                        onChange={(e) => selectAll(e.target.checked)}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Mã nhân viên
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Tên nhân viên
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Số điện thoại
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Vai trò
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                      Bộ phận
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
                  {filteredStaff.map((employee) => (
                    <tr
                      key={employee.id}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 cursor-pointer"
                      onClick={() => handleView(employee.id)}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          checked={bulkSelected.includes(employee.id)}
                          onChange={(e) =>
                            handleBulkSelect(employee.id, e.target.checked)
                          }
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {employee.employeeCode}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {employee.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {employee.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {employee.phone}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-purple-100 text-purple-800 rounded-full">
                          {employee.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusTag(employee.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {employee.department}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {employee.createdAt}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleView(employee.id);
                            }}
                            className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-all duration-200"
                            title="Xem chi tiết"
                          >
                            <EyeIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEdit(employee.id);
                            }}
                            className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded-lg transition-all duration-200"
                            title="Chỉnh sửa"
                          >
                            <PencilSquareIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(employee.id);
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
            {filteredStaff.length === 0 && (
              <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
                <UserIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Không có nhân viên nào
                </h3>
                <p className="text-gray-500">
                  Hãy thử thay đổi bộ lọc hoặc thêm nhân viên mới để bắt đầu.
                </p>
                <button
                  onClick={handleCreateNew}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Thêm nhân viên đầu tiên
                </button>
              </div>
            )}

            {/* Pagination */}
            {Math.ceil(staff.length / 10) > 1 && (
              <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Hiển thị 1 đến {Math.min(10, filteredStaff.length)} của{" "}
                  {filteredStaff.length} kết quả
                </div>
                <div className="flex items-center space-x-2">
                  <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50">
                    Trước
                  </button>
                  <span className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm">
                    Trang 1 / {Math.ceil(filteredStaff.length / 10)}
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
