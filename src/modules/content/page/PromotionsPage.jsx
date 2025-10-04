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
  EyeIcon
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
      ]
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
      ]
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
      history: [{ date: "2025-10-02", action: "Lên lịch", user: "Admin" }]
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
      const matchesStartDate =
        !startDateFilter ||
        new Date(campaign.startDate) >= new Date(startDateFilter);
      const matchesEndDate =
        !endDateFilter || new Date(campaign.endDate) <= new Date(endDateFilter);
      return (
        matchesSearch &&
        matchesStatus &&
        matchesType &&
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
    campaigns
  ]);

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
      setSelectedCampaigns(filteredCampaigns.map((c) => c.id));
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
              status: c.status === "Đang chạy" ? "Kết thúc" : "Đang chạy"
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
      <PromotionForm
        campaign={currentView === "edit" ? editingCampaign : null}
        onSave={handleSaveCampaign}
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
            Danh sách chương trình khuyến mãi
          </h1>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => console.log("Import")}>
              <DocumentPlusIcon className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" onClick={() => console.log("Export")}>
              <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button onClick={startCreating} variant="primary">
              <PlusIcon className="w-4 h-4 mr-2" />
              Tạo chương trình mới
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm theo tên hoặc mô tả..."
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
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-gray-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">
                Tổng chương trình
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {campaigns.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-6 h-6 text-green-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">Đang chạy</p>
              <p className="text-2xl font-bold text-green-600">
                {activeCampaigns}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-blue-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">
                Tổng doanh thu
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {totalRevenue.toLocaleString()}₫
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-purple-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">Tổng đơn hàng</p>
              <p className="text-2xl font-bold text-purple-600">
                {totalOrders.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedCampaigns.length > 0 && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              Đã chọn {selectedCampaigns.length} chương trình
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
                    selectedCampaigns.length === filteredCampaigns.length &&
                    filteredCampaigns.length > 0
                  }
                  onChange={handleSelectAll}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tên chương trình
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Banner
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Loại khuyến mãi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Thời gian chạy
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
            {filteredCampaigns.map((campaign) => (
              <tr key={campaign.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={selectedCampaigns.includes(campaign.id)}
                    onChange={() => handleSelectCampaign(campaign.id)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">
                    {campaign.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {campaign.description}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <img
                    src={campaign.banner}
                    alt={campaign.name}
                    className="w-20 h-10 object-cover rounded"
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {campaign.type}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(campaign.startDate)} -{" "}
                  {formatDate(campaign.endDate)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                      campaign.status
                    )}`}
                  >
                    {campaign.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => console.log("View details:", campaign.id)}
                  >
                    <EyeIcon
                      className="w-4 h-4 text-blue-600"
                      title="Xem chi tiết"
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => handleEditCampaign(campaign)}
                  >
                    <PencilIcon
                      className="w-4 h-4 text-green-600"
                      title="Chỉnh sửa"
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => toggleStatus(campaign.id)}
                  >
                    <ClockIcon
                      className="w-4 h-4 text-gray-600"
                      title="Ẩn/Hiện"
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => deleteCampaign(campaign.id)}
                  >
                    <TrashIcon className="w-4 h-4 text-red-600" title="Xóa" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredCampaigns.length === 0 && (
          <div className="text-center py-12">
            <DocumentTextIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 text-lg">
              Không tìm thấy chương trình nào.
            </p>
          </div>
        )}
      </div>

      {/* Report Section Example */}
      {editingCampaign && currentView === "list" && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Báo cáo chương trình</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">
                {editingCampaign.revenue.toLocaleString()}₫
              </p>
              <p className="text-sm text-gray-500">Doanh thu</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">
                {editingCampaign.ordersCount}
              </p>
              <p className="text-sm text-gray-500">Số đơn hàng</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">
                {editingCampaign.customersCount}
              </p>
              <p className="text-sm text-gray-500">Khách hàng tham gia</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">
                {(
                  (editingCampaign.revenue / editingCampaign.budget) *
                  100
                ).toFixed(1)}
                %
              </p>
              <p className="text-sm text-gray-500">ROI</p>
            </div>
          </div>
          <div>
            <h4 className="font-medium mb-2">Top sản phẩm bán chạy</h4>
            <ul className="space-y-1 text-sm text-gray-600">
              {editingCampaign.topProducts.map((product, i) => (
                <li key={i}>{product}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default PromotionsPage;
