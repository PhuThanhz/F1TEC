import React, { useState, useEffect } from "react";
import PromotionForm from "../components/PromotionForm"; // Import từ file riêng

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

const PromotionsPage = () => {
  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: "Flash Sale Hè 2025",
      description: "Giảm giá mạnh lên đến 50% cho tất cả sản phẩm điện tử.",
      banner: "https://via.placeholder.com/300x150?text=Flash+Sale+Hè",
      type: "Flash Sale",
      startDate: "2025-07-01",
      endDate: "2025-08-31",
      status: "Kết thúc",
      budget: 500000000,
      quantityLimit: 10000,
      products: ["Product A", "Product B", "Product C"],
      priority: 1,
      revenue: 450000000,
      ordersCount: 2500,
      customersCount: 1800,
      topProducts: ["Product A (1200 đơn)", "Product B (800 đơn)"],
      history: [
        { date: "2025-08-31", action: "Kết thúc chương trình", user: "Admin" },
        { date: "2025-07-01", action: "Kích hoạt", user: "Admin" }
      ],
      isActive: false
    },
    {
      id: 2,
      name: "Mua 1 Tặng 1 Mỹ Phẩm",
      description: "Mua 1 sản phẩm mỹ phẩm tặng thêm 1 sản phẩm cùng loại.",
      banner: "https://via.placeholder.com/300x150?text=Mua+1+Tặng+1",
      type: "Mua 1 Tặng 1",
      startDate: "2025-09-15",
      endDate: "2025-10-15",
      status: "Đang chạy",
      budget: 200000000,
      quantityLimit: 5000,
      products: ["Lipstick X", "Cream Y"],
      priority: 2,
      revenue: 150000000,
      ordersCount: 1200,
      customersCount: 900,
      topProducts: ["Lipstick X (600 đơn)", "Cream Y (400 đơn)"],
      history: [
        { date: "2025-09-15", action: "Kích hoạt", user: "Marketing Team" }
      ],
      isActive: true
    },
    {
      id: 3,
      name: "Giảm 20% Brand Nhật",
      description: "Giảm 20% cho tất cả sản phẩm từ brand Lotus Japan.",
      banner: "https://via.placeholder.com/300x150?text=Giảm+20%+Brand+Nhật",
      type: "Giảm giá %",
      startDate: "2025-10-10",
      endDate: "2025-11-10",
      status: "Sắp diễn ra",
      budget: 300000000,
      quantityLimit: null,
      products: ["All Lotus Japan products"],
      priority: 3,
      revenue: 0,
      ordersCount: 0,
      customersCount: 0,
      topProducts: [],
      history: [{ date: "2025-10-02", action: "Lên lịch", user: "Admin" }],
      isActive: false
    }
  ]);

  const [filteredCampaigns, setFilteredCampaigns] = useState(campaigns);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");
  const [selectedCampaigns, setSelectedCampaigns] = useState([]);
  const [currentView, setCurrentView] = useState("list"); // "list", "add", "edit"
  const [editingCampaign, setEditingCampaign] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [showFilters, setShowFilters] = useState(false);
  const [activeTab, setActiveTab] = useState("all"); // Tabs: "all", "active", "inactive", "upcoming", "ended"

  const statuses = ["all", "Sắp diễn ra", "Đang chạy", "Kết thúc"];
  const types = [
    "all",
    "Flash Sale",
    "Giảm giá %",
    "Giảm giá tiền",
    "Mua 1 Tặng 1",
    "Khuyến mãi nhóm"
  ];

  useEffect(() => {
    let filtered = campaigns.filter((campaign) => {
      const matchesSearch =
        campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        campaign.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "all" || campaign.status === selectedStatus;
      const matchesType =
        selectedType === "all" || campaign.type === selectedType;
      const matchesTab =
        activeTab === "all" ||
        (activeTab === "active" && campaign.status === "Đang chạy") ||
        (activeTab === "upcoming" && campaign.status === "Sắp diễn ra") ||
        (activeTab === "ended" && campaign.status === "Kết thúc");
      const matchesStartDate =
        !startDateFilter ||
        new Date(campaign.startDate) >= new Date(startDateFilter);
      const matchesEndDate =
        !endDateFilter || new Date(campaign.endDate) <= new Date(endDateFilter);
      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
        matchesTab &&
        matchesStartDate &&
        matchesEndDate
      );
    });
    setFilteredCampaigns(filtered);
  }, [
    searchTerm,
    selectedStatus,
    selectedType,
    startDateFilter,
    endDateFilter,
    campaigns,
    activeTab
  ]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCampaigns.slice(
    indexOfFirstItem,
    indexOfLastItem
  );
  const totalPages = Math.ceil(filteredCampaigns.length / itemsPerPage);

  const activeCampaigns = campaigns.filter(
    (c) => c.status === "Đang chạy"
  ).length;
  const totalRevenue = campaigns.reduce((sum, c) => sum + c.revenue, 0);
  const totalOrders = campaigns.reduce((sum, c) => sum + c.ordersCount, 0);
  const topCampaign = campaigns.reduce(
    (max, c) => (c.revenue > max.revenue ? c : max),
    { revenue: 0 }
  );

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedCampaigns(currentItems.map((c) => c.id));
    } else {
      setSelectedCampaigns([]);
    }
  };

  const handleSelectCampaign = (id) => {
    setSelectedCampaigns((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleStatus = (id) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              isActive: !c.isActive,
              status: !c.isActive ? "Đang chạy" : "Kết thúc"
            }
          : c
      )
    );
  };

  const deleteCampaign = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa chương trình này?")) {
      setCampaigns((prev) => prev.filter((c) => c.id !== id));
      setSelectedCampaigns((prev) => prev.filter((p) => p !== id));
    }
  };

  const startCreating = () => {
    setCurrentView("add");
  };

  const handleEditCampaign = (campaign) => {
    setEditingCampaign(campaign);
    setCurrentView("edit");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setEditingCampaign(null);
  };

  const handleSaveCampaign = (updatedCampaign) => {
    if (updatedCampaign.id) {
      // Edit
      setCampaigns((prev) =>
        prev.map((c) => (c.id === updatedCampaign.id ? updatedCampaign : c))
      );
    } else {
      // Add
      setCampaigns((prev) => [...prev, { ...updatedCampaign, id: Date.now() }]);
    }
    handleBackToList();
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");

  const getStatusColor = (status) => {
    if (status === "Đang chạy")
      return "bg-green-100 text-green-800 border-green-200";
    if (status === "Sắp diễn ra")
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    if (status === "Kết thúc") return "bg-red-100 text-red-800 border-red-200";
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
      <PromotionForm
        campaign={currentView === "edit" ? editingCampaign : null}
        onSave={handleSaveCampaign}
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
              Danh sách chương trình khuyến mãi
            </h1>
            <p className="text-gray-600 text-sm">
              Quản lý và theo dõi các chương trình khuyến mãi của bạn
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => console.log("Import")}>
              <DocumentPlusIcon className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" onClick={() => console.log("Export")}>
              <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button
              variant="primary"
              onClick={startCreating}
              className="whitespace-nowrap"
            >
              <PlusIcon className="w-5 h-5 mr-2" />
              Tạo chương trình mới
            </Button>
          </div>
        </div>

        {/* Tabs - Improved with better spacing and gradient */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex gap-1 p-2">
            {[
              {
                id: "all",
                label: "Tất cả chương trình",
                icon: ChartBarIcon
              },
              {
                id: "active",
                label: "Đang chạy",
                icon: CheckCircleIcon
              },
              {
                id: "upcoming",
                label: "Sắp diễn ra",
                icon: ClockIcon
              },
              {
                id: "ended",
                label: "Kết thúc",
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
              placeholder="Tìm theo tên hoặc mô tả..."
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
      {selectedCampaigns.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-4 shadow-md">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <span className="text-sm font-semibold text-blue-800 flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4" />
              Đã chọn {selectedCampaigns.length} chương trình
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
                  if (window.confirm("Xóa các chương trình đã chọn?")) {
                    setCampaigns((prev) =>
                      prev.filter((c) => !selectedCampaigns.includes(c.id))
                    );
                    setSelectedCampaigns([]);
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
                      selectedCampaigns.length === currentItems.length &&
                      currentItems.length > 0
                    }
                    onChange={handleSelectAll}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Khuyến mãi
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider hidden sm:table-cell">
                  Hình thức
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
              {currentItems.map((campaign) => (
                <tr
                  key={campaign.id}
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedCampaigns.includes(campaign.id)}
                      onChange={() => handleSelectCampaign(campaign.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-gray-900 text-lg">
                      {campaign.name}
                    </div>
                    <div className="text-sm text-gray-600">
                      {campaign.description}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden sm:table-cell">
                    {campaign.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden md:table-cell">
                    {campaign.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <Switch
                      checked={campaign.isActive}
                      onChange={() => toggleStatus(campaign.id)}
                      id={`switch-${campaign.id}`}
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-3 py-1.5 text-xs font-bold rounded-full border-2 ${getStatusColor(
                        campaign.status
                      )} shadow-sm`}
                    >
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden lg:table-cell">
                    {campaign.ordersCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden xl:table-cell">
                    {formatDate(campaign.startDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 hidden xl:table-cell">
                    {formatDate(campaign.endDate)}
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
              Không tìm thấy chương trình nào
            </h3>
            <p className="text-gray-500">
              Hãy thử thay đổi bộ lọc hoặc tạo chương trình mới để bắt đầu.
            </p>
            <Button variant="primary" onClick={startCreating} className="mt-4">
              Tạo chương trình đầu tiên
            </Button>
          </div>
        )}

        {/* Pagination - Enhanced with better buttons and shadows */}
        {totalPages > 1 && (
          <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Hiển thị {indexOfFirstItem + 1} đến{" "}
              {Math.min(indexOfLastItem, filteredCampaigns.length)} của{" "}
              {filteredCampaigns.length} kết quả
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

      {/* Report Section - Enhanced styling */}
      {editingCampaign && currentView === "list" && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <h3 className="text-xl font-bold mb-6 text-gray-900">
            Báo cáo chương trình
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="text-center bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl">
              <p className="text-2xl font-bold text-blue-600">
                {editingCampaign.revenue.toLocaleString()}₫
              </p>
              <p className="text-sm text-gray-500 mt-1">Doanh thu</p>
            </div>
            <div className="text-center bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl">
              <p className="text-2xl font-bold text-green-600">
                {editingCampaign.ordersCount}
              </p>
              <p className="text-sm text-gray-500 mt-1">Số đơn hàng</p>
            </div>
            <div className="text-center bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl">
              <p className="text-2xl font-bold text-purple-600">
                {editingCampaign.customersCount}
              </p>
              <p className="text-sm text-gray-500 mt-1">Khách hàng tham gia</p>
            </div>
            <div className="text-center bg-gradient-to-br from-orange-50 to-orange-100 p-4 rounded-xl">
              <p className="text-2xl font-bold text-orange-600">
                {(
                  (editingCampaign.revenue / editingCampaign.budget) *
                  100
                ).toFixed(1)}
                %
              </p>
              <p className="text-sm text-gray-500 mt-1">ROI</p>
            </div>
          </div>
          <div className="bg-gray-50 rounded-xl p-4">
            <h4 className="font-semibold mb-3 text-gray-900">
              Top sản phẩm bán chạy
            </h4>
            <ul className="space-y-2 text-sm text-gray-700">
              {editingCampaign.topProducts.map((product, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-green-500" />
                  {product}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionsPage;
