import React, { useState, useEffect } from "react";
import VoucherForm from "../components/VoucherForm"; // Import từ file riêng
import {
  PlusIcon,
  MagnifyingGlassIcon,
  DocumentPlusIcon,
  ArrowDownTrayIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  ClockIcon,
  DocumentTextIcon
} from "@heroicons/react/24/outline";

const CouponsPage = () => {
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

  const statuses = ["all", "Nháp", "Kích hoạt", "Hết hạn", "Lưu trữ"];
  const types = ["all", "%", "₫"];

  useEffect(() => {
    let filtered = vouchers.filter((voucher) => {
      const matchesSearch = voucher.code
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "all" || voucher.status === selectedStatus;
      const matchesType =
        selectedType === "all" || voucher.type === selectedType;
      const matchesStartDate =
        !startDateFilter ||
        new Date(voucher.startDate) >= new Date(startDateFilter);
      const matchesEndDate =
        !endDateFilter || new Date(voucher.endDate) <= new Date(endDateFilter);
      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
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
    vouchers
  ]);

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
      setSelectedVouchers(filteredVouchers.map((v) => v.id));
    } else {
      setSelectedVouchers([]);
    }
  };

  const handleSelectVoucher = (id) => {
    setSelectedVouchers((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleStatus = (id) => {
    console.log("Toggle status for voucher:", id);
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
      setVouchers((prev) => [...prev, updatedVoucher]);
    }
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");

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
      "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    const sizeClasses =
      size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2 text-sm";
    let variantClasses;

    switch (variant) {
      case "primary":
        variantClasses =
          "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-gray-400";
        break;
      case "secondary":
        variantClasses =
          "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500 disabled:bg-gray-100";
        break;
      case "destructive":
        variantClasses =
          "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:bg-gray-400";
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

  if (currentView !== "list") {
    return (
      <VoucherForm
        voucher={currentView === "edit" ? editingVoucher : null}
        onSave={handleSaveVoucher}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            Danh sách mã khuyến mãi
          </h1>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => console.log("Import")}>
              <DocumentPlusIcon className="w-4 h-4 mr-2" />
              Nhập dữ liệu
            </Button>
            <Button variant="outline" onClick={() => console.log("Export")}>
              <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
              Xuất dữ liệu
            </Button>
            <Button onClick={startCreating} variant="primary">
              <PlusIcon className="w-4 h-4 mr-2" />
              Tạo mã mới
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm theo mã code..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === "all" ? "Tất cả trạng thái" : status}
              </option>
            ))}
          </select>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            {types.map((type) => (
              <option key={type} value={type}>
                {type === "all" ? "Tất cả loại" : type}
              </option>
            ))}
          </select>
          <input
            type="date"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={startDateFilter}
            onChange={(e) => setStartDateFilter(e.target.value)}
          />
          <input
            type="date"
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={endDateFilter}
            onChange={(e) => setEndDateFilter(e.target.value)}
          />
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-green-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">
                Tổng mã đang chạy
              </p>
              <p className="text-2xl font-bold text-green-600">
                {activeVouchers}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-6 h-6 text-blue-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">
                Tổng lượt sử dụng
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {totalUsed.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-purple-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">
                Mã dùng nhiều nhất
              </p>
              <p className="text-2xl font-bold text-purple-600">
                {mostUsed.code || "N/A"}
              </p>
              <p className="text-xs text-gray-500">
                ({mostUsed.usedCount} lần)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedVouchers.length > 0 && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              Đã chọn {selectedVouchers.length} mã
            </span>
            <div className="space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => console.log("Bulk update")}
              >
                Cập nhật
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => console.log("Delete selected")}
              >
                Xóa đã chọn
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <input
                  type="checkbox"
                  checked={
                    selectedVouchers.length === filteredVouchers.length &&
                    filteredVouchers.length > 0
                  }
                  onChange={handleSelectAll}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mã code
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loại giảm
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giá trị
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hạn dùng
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Số lần sử dụng
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredVouchers.map((voucher) => (
              <tr key={voucher.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={selectedVouchers.includes(voucher.id)}
                    onChange={() => handleSelectVoucher(voucher.id)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">
                    {voucher.code}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {voucher.type}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {voucher.type === "%"
                    ? `${voucher.value}%`
                    : `${voucher.value.toLocaleString()}₫`}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(voucher.startDate)} -{" "}
                  {formatDate(voucher.endDate)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {voucher.usedCount} /{" "}
                  {voucher.maxUsesSystem || "Không giới hạn"}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                      voucher.status
                    )}`}
                  >
                    {voucher.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => handleEditVoucher(voucher)}
                  >
                    <PencilIcon
                      className="w-4 h-4 text-green-600"
                      title="Sửa"
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => toggleStatus(voucher.id)}
                  >
                    <ClockIcon
                      className="w-4 h-4 text-gray-600"
                      title="Bật/Tắt"
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => console.log("Delete", voucher.id)}
                  >
                    <TrashIcon className="w-4 h-4 text-red-600" title="Xóa" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredVouchers.length === 0 && (
          <div className="text-center py-12">
            <DocumentTextIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 text-lg">Không tìm thấy voucher nào.</p>
          </div>
        )}
      </div>

      {/* History Log Example */}
      {editingVoucher && currentView === "list" && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Lịch sử sử dụng</h3>
          <ul className="space-y-2">
            {editingVoucher.history.map((log, i) => (
              <li
                key={i}
                className="text-sm text-gray-600 flex justify-between"
              >
                <span>
                  {log.user} - Đơn {log.orderId}
                </span>
                <span>{formatDate(log.date)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CouponsPage;
