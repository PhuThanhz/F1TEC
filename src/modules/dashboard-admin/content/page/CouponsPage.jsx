import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import VoucherForm from "../components/VoucherForm"; // Import từ file riêng, or inline if needed
import {
  PlusIcon,
  MagnifyingGlassIcon,
  DocumentPlusIcon,
  ArrowDownTrayIcon,
  PencilIcon,
  TrashIcon,
  ClockIcon,
  DocumentTextIcon,
  EyeIcon,
  ChevronDownIcon,
  FunnelIcon,
  XMarkIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  XCircleIcon
} from "@heroicons/react/24/outline";
import { ChartBarIcon } from "@heroicons/react/24/outline";

const CouponsPage = () => {
  const navigate = useNavigate();
  const [vouchers, setVouchers] = useState([
    {
      id: 1,
      code: "SAVE20",
      type: "%",
      value: 20,
      minOrder: 500000,
      maxUsesSystem: 1000,
      maxUsesPerUser: 5,
      startDate: "2025-09-01",
      endDate: "2025-10-31",
      status: "Kích hoạt",
      isActive: true,
      usedCount: 456,
      customerGroup: "Tất cả",
      brand: "Tất cả",
      productCategory: "Tất cả",
      history: [
        {
          date: "2025-10-01",
          user: "Customer A",
          orderId: "ORD123",
          action: "Sử dụng voucher"
        },
        {
          date: "2025-09-30",
          user: "Customer B",
          orderId: "ORD124",
          action: "Sử dụng voucher"
        }
      ]
    },
    {
      id: 2,
      code: "SAVE100K",
      type: "₫",
      value: 100000,
      minOrder: 300000,
      maxUsesSystem: 500,
      maxUsesPerUser: 1,
      startDate: "2025-08-15",
      endDate: "2025-09-30",
      status: "Hết hạn",
      isActive: false,
      usedCount: 500,
      customerGroup: "VIP",
      brand: "Lotus Japan",
      productCategory: "Điện tử",
      history: [
        {
          date: "2025-09-30",
          user: "Customer C",
          orderId: "ORD125",
          action: "Sử dụng voucher"
        }
      ]
    },
    {
      id: 3,
      code: "WELCOME10",
      type: "%",
      value: 10,
      minOrder: 0,
      maxUsesSystem: null,
      maxUsesPerUser: 1,
      startDate: "2025-10-01",
      endDate: "2025-12-31",
      status: "Nháp",
      isActive: false,
      usedCount: 0,
      customerGroup: "Mới",
      brand: "Tất cả",
      productCategory: "Tất cả",
      history: []
    }
  ]);

  const [filteredVouchers, setFilteredVouchers] = useState(vouchers);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");
  const [selectedVouchers, setSelectedVouchers] = useState([]);
  const [currentView, setCurrentView] = useState("list"); // "list", "add", "edit"
  const [editingVoucher, setEditingVoucher] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); // Tabs: "all", "active", "inactive"

  const statuses = ["all", "Nháp", "Kích hoạt", "Hết hạn", "Lưu trữ"];
  const types = ["all", "%", "₫"];
  const customerGroups = ["Tất cả", "VIP", "Mới"]; // For potential filters

  useEffect(() => {
    let filtered = vouchers.filter((voucher) => {
      const matchesSearch = voucher.code
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "all" || voucher.status === selectedStatus;
      const matchesType =
        selectedType === "all" || voucher.type === selectedType;
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "active" && voucher.isActive) ||
        (activeTab === "inactive" && !voucher.isActive);
      const matchesStartDate =
        !startDateFilter ||
        new Date(voucher.startDate) >= new Date(startDateFilter);
      const matchesEndDate =
        !endDateFilter || new Date(voucher.endDate) <= new Date(endDateFilter);
      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesTab &&
        matchesStartDate &&
        matchesEndDate
      );
    });
    setFilteredVouchers(filtered);
  }, [
    searchTerm,
    selectedStatus,
    selectedType,
    startDateFilter,
    endDateFilter,
    vouchers,
    activeTab
  ]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredVouchers.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredVouchers.length / itemsPerPage);

  const activeVouchers = vouchers.filter(
    (v) => v.status === "Kích hoạt"
  ).length;
  const totalUsed = vouchers.reduce((sum, v) => sum + v.usedCount, 0);
  const mostUsed = vouchers.reduce(
    (max, v) => (v.usedCount > max.usedCount ? v : max),
    { usedCount: 0 }
  );

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedVouchers(currentItems.map((v) => v.id));
    } else {
      setSelectedVouchers([]);
    }
  };

  const handleSelectVoucher = (id) => {
    setSelectedVouchers((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleActive = (id) => {
    setVouchers((prev) =>
      prev.map((v) =>
        v.id === id
          ? {
              ...v,
              isActive: !v.isActive,
              status: !v.isActive ? "Kích hoạt" : "Hết hạn"
            }
          : v
      )
    );
  };

  const deleteVoucher = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa voucher này?")) {
      setVouchers((prev) => prev.filter((v) => v.id !== id));
      setSelectedVouchers((prev) => prev.filter((p) => p !== id));
    }
  };

  const startCreating = () => {
    setCurrentView("add");
  };

  const handleEditVoucher = (voucher) => {
    setEditingVoucher(voucher);
    setCurrentView("edit");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setEditingVoucher(null);
  };

  const handleSaveVoucher = (updatedVoucher) => {
    if (updatedVoucher.id) {
      // Edit
      setVouchers((prev) =>
        prev.map((v) => (v.id === updatedVoucher.id ? updatedVoucher : v))
      );
    } else {
      // Add
      setVouchers((prev) => [...prev, { ...updatedVoucher, id: Date.now() }]);
    }
    handleBackToList();
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");
  const formatDateTime = (date) => new Date(date).toLocaleString("vi-VN");
  const formatValue = (type, value) =>
    type === "%" ? `${value}%` : `${value.toLocaleString()}₫`;

  const getStatusColor = (status) => {
    if (status === "Kích hoạt")
      return "bg-green-100 text-green-800 border-green-200";
    if (status === "Hết hạn") return "bg-red-100 text-red-800 border-red-200";
    if (status === "Nháp")
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    if (status === "Lưu trữ")
      return "bg-gray-100 text-gray-800 border-gray-200";
    return "bg-gray-100 text-gray-800 border-gray-200";
  };

  const Button = ({
    children,
    variant = "primary",
    size = "md",
    onClick,
    disabled = false,
    className = "",
    ...props
  }) => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-md";
    const sizeClasses =
      size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2 text-sm";
    let variantClasses;

    switch (variant) {
      case "primary":
        variantClasses =
          "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 focus:ring-blue-500 disabled:bg-gray-400";
        break;
      case "secondary":
        variantClasses =
          "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500 disabled:bg-gray-100";
        break;
      case "destructive":
        variantClasses =
          "bg-gradient-to-r from-red-600 to-red-700 text-white hover:from-red-700 hover:to-red-800 focus:ring-red-500 disabled:bg-gray-400";
        break;
      case "ghost":
        variantClasses =
          "text-gray-700 hover:bg-gray-100 hover:text-gray-900 disabled:text-gray-300";
        break;
      case "outline":
        variantClasses =
          "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-blue-500 disabled:bg-white";
        break;
      default:
        variantClasses =
          "bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:bg-gray-100";
    }

    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

  const Switch = ({ checked, onChange, id }) => (
    <button
      id={id}
      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-all duration-200 shadow-sm ${
        checked
          ? "bg-green-600 shadow-green-200"
          : "bg-gray-200 shadow-gray-200"
      }`}
      onClick={onChange}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 shadow-sm ${
          checked ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  );

  if (currentView !== "list") {
    return (
      <VoucherForm
        voucher={currentView === "edit" ? editingVoucher : null}
        onSave={handleSaveVoucher}
        onBack={handleBackToList}
      />
    );
  }

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedStatus("all");
    setSelectedType("all");
    setStartDateFilter("");
    setEndDateFilter("");
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setCurrentPage(1); // Reset to first page when switching tabs
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header - Enhanced with gradient and better spacing */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Danh sách mã khuyến mãi
            </h1>
            <p className="text-gray-600 text-sm">
              Quản lý và theo dõi các chương trình khuyến mãi của bạn
            </p>
          </div>
          <Button
            variant="primary"
            onClick={startCreating}
            className="whitespace-nowrap"
          >
            <PlusIcon className="w-5 h-5 mr-2" />
            Tạo mã mới
          </Button>
        </div>

        {/* Tabs - Improved with better spacing and gradient */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex gap-1 p-2">
            {[
              {
                id: "all",
                label: "Tất cả mã",
                icon: ChartBarIcon
              },
              {
                id: "active",
                label: "Kích hoạt",
                icon: CheckCircleIcon
              },
              {
                id: "inactive",
                label: "Không kích hoạt",
                icon: XCircleIcon
              }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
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

        {/* Search and Filter Toggle - Better responsive layout */}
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
              placeholder="Tìm theo mã code..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters - Enhanced with better grid and shadows */}
        {showFilters && (
          <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status === "all" ? "Tất cả trạng thái" : status}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="type-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Loại
                </label>
                <select
                  id="type-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  {types.map((type) => (
                    <option key={type} value={type}>
                      {type === "all" ? "Tất cả loại" : type}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="start-date"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Ngày bắt đầu
                </label>
                <input
                  id="start-date"
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={startDateFilter}
                  onChange={(e) => setStartDateFilter(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="end-date"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Ngày kết thúc
                </label>
                <input
                  id="end-date"
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={endDateFilter}
                  onChange={(e) => setEndDateFilter(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4">
              <Button variant="outline" size="sm" onClick={resetFilters}>
                <XMarkIcon className="w-4 h-4 mr-2" />
                Xóa bộ lọc
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setShowFilters(false)}
              >
                Áp dụng
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Bulk Actions - Enhanced with icons and better colors */}
      {selectedVouchers.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-4 shadow-md">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <span className="text-sm font-semibold text-blue-800 flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4" />
              Đã chọn {selectedVouchers.length} mã
            </span>
            <div className="flex gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => console.log("Bulk update")}
              >
                <PencilIcon className="w-4 h-4 mr-2" />
                Cập nhật
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  if (window.confirm("Xóa các mã đã chọn?")) {
                    setVouchers((prev) =>
                      prev.filter((v) => !selectedVouchers.includes(v.id))
                    );
                    setSelectedVouchers([]);
                  }
                }}
              >
                <TrashIcon className="w-4 h-4 mr-2" />
                Xóa đã chọn
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Table - Enhanced with better headers, actions column, and hover effects */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={
                      selectedVouchers.length === currentItems.length &&
                      currentItems.length > 0
                    }
                    onChange={handleSelectAll}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Mã khuyến mãi
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider hidden sm:table-cell">
                  Giá trị
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider hidden md:table-cell">
                  Loại
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Hiển thị
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider hidden lg:table-cell">
                  Đã sử dụng
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider hidden xl:table-cell">
                  Bắt đầu
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider hidden xl:table-cell">
                  Kết thúc
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentItems.map((voucher) => (
                <tr
                  key={voucher.id}
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedVouchers.includes(voucher.id)}
                      onChange={() => handleSelectVoucher(voucher.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 text-lg">
                      {voucher.code}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden sm:table-cell">
                    {formatValue(voucher.type, voucher.value)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden md:table-cell">
                    {voucher.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Switch
                      checked={voucher.isActive}
                      onChange={() => toggleActive(voucher.id)}
                      id={`switch-${voucher.id}`}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-3 py-1.5 text-xs font-bold rounded-full border-2 ${getStatusColor(
                        voucher.status
                      )} shadow-sm`}
                    >
                      {voucher.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden lg:table-cell">
                    {voucher.usedCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden xl:table-cell">
                    {formatDate(voucher.startDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden xl:table-cell">
                    {formatDate(voucher.endDate)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State - Enhanced with better styling */}
        {currentItems.length === 0 && (
          <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
            <DocumentTextIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Không tìm thấy voucher nào
            </h3>
            <p className="text-gray-500">
              Hãy thử thay đổi bộ lọc hoặc tạo mã mới để bắt đầu.
            </p>
            <Button variant="primary" onClick={startCreating} className="mt-4">
              Tạo mã đầu tiên
            </Button>
          </div>
        )}

        {/* Pagination - Enhanced with better buttons and shadows */}
        {totalPages > 1 && (
          <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Hiển thị {indexOfFirstItem + 1} đến{" "}
              {Math.min(indexOfLastItem, filteredVouchers.length)} của{" "}
              {filteredVouchers.length} kết quả
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2"
              >
                <ChevronLeftIcon className="w-4 h-4" />
                Trước
              </Button>
              <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "primary" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-10 h-10 p-0 rounded-lg shadow-sm"
                    >
                      {page}
                    </Button>
                  )
                )}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="px-3 py-2"
              >
                Sau
                <ChevronRightIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* History Log - Hidden in list view, but styled if shown */}
      {editingVoucher && currentView === "list" && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <h3 className="text-xl font-bold mb-6 text-gray-900">
            Lịch sử sử dụng
          </h3>
          <ul className="space-y-3 divide-y divide-gray-200">
            {editingVoucher.history.map((log, i) => (
              <li
                key={i}
                className="text-sm text-gray-700 flex justify-between items-center py-3"
              >
                <div className="flex items-center gap-3">
                  <ClockIcon className="w-5 h-5 text-gray-400" />
                  <span>
                    <strong>{log.user}</strong> - Đơn {log.orderId}
                  </span>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {formatDate(log.date)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CouponsPage;
