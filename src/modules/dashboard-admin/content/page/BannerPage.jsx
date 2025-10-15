// BannerPage.jsx (updated to match PromotionsPage structure exactly)
import React, { useState, useEffect } from "react";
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
  EyeIcon,
  PhotoIcon,
  FunnelIcon,
  ChevronDownIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import BannerForm from "../components/BannerForm"; // Adjust path as needed

const BannerPage = () => {
  const [banners, setBanners] = useState([
    {
      id: 1,
      title: "Banner Hè 2025 - Sushi Sale",
      position: "Homepage Slider",
      image:
        "https://tenkujapan.vn/wp-content/uploads/2025/08/Thumbnail-750x350-px-1024x478.jpg",
      link: "/products/sushi-collection",
      startDate: "2025-10-01",
      endDate: "2025-10-31",
      status: "Hiển thị",
      order: 1,
      impressions: 12500,
      clicks: 850,
      ctr: 6.8
    },
    {
      id: 2,
      title: "Banner Ramen Khuyến Mãi",
      position: "Category Page",
      image:
        "https://tenkujapan.vn/wp-content/uploads/2025/08/Thumbnail-750x350-px-1024x478.jpg",
      link: "/category/ramen",
      startDate: "2025-10-05",
      endDate: "2025-10-15",
      status: "Ẩn",
      order: 2,
      impressions: 8900,
      clicks: 450,
      ctr: 5.1
    },
    {
      id: 3,
      title: "Mobile App Banner - Mochi",
      position: "Mobile App",
      image:
        "https://tenkujapan.vn/wp-content/uploads/2025/08/Thumbnail-750x350-px-1024x478.jpg",
      link: "/app/mochi-special",
      startDate: "2025-10-10",
      endDate: "2025-11-10",
      status: "Hiển thị",
      order: 3,
      impressions: 21000,
      clicks: 1200,
      ctr: 5.7
    }
  ]);

  const [filteredBanners, setFilteredBanners] = useState(banners);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [startDateFilter, setStartDateFilter] = useState("");
  const [endDateFilter, setEndDateFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBanners, setSelectedBanners] = useState([]);
  const [currentView, setCurrentView] = useState("list"); // "list", "add", "edit"
  const [editingBanner, setEditingBanner] = useState(null);

  const positions = [
    "all",
    "Homepage Slider",
    "Category Page",
    "Mobile App",
    "Footer Banner"
  ];
  const statuses = ["all", "Hiển thị", "Ẩn", "Hết hạn"];

  useEffect(() => {
    let filtered = banners.filter((banner) => {
      const matchesSearch = banner.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesPosition =
        selectedPosition === "all" || banner.position === selectedPosition;
      const matchesStatus =
        selectedStatus === "all" || banner.status === selectedStatus;
      const matchesStartDate =
        !startDateFilter ||
        new Date(banner.startDate) >= new Date(startDateFilter);
      const matchesEndDate =
        !endDateFilter || new Date(banner.endDate) <= new Date(endDateFilter);
      return (
        matchesSearch &&
        matchesPosition &&
        matchesStatus &&
        matchesStartDate &&
        matchesEndDate
      );
    });
    setFilteredBanners(filtered);
  }, [
    searchTerm,
    selectedPosition,
    selectedStatus,
    startDateFilter,
    endDateFilter,
    banners
  ]);

  const activeBanners = banners.filter((b) => b.status === "Hiển thị").length;
  const totalImpressions = banners.reduce((sum, b) => sum + b.impressions, 0);
  const totalClicks = banners.reduce((sum, b) => sum + b.clicks, 0);
  const avgCTR =
    totalImpressions > 0
      ? ((totalClicks / totalImpressions) * 100).toFixed(1)
      : 0;
  const topBanner = banners.reduce(
    (max, b) => (b.impressions > max.impressions ? b : max),
    { impressions: 0 }
  );

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedBanners(filteredBanners.map((b) => b.id));
    } else {
      setSelectedBanners([]);
    }
  };

  const handleSelectBanner = (id) => {
    setSelectedBanners((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleStatus = (id) => {
    setBanners((prev) =>
      prev.map((b) =>
        b.id === id
          ? {
              ...b,
              status: b.status === "Hiển thị" ? "Ẩn" : "Hiển thị"
            }
          : b
      )
    );
  };

  const deleteBanner = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa banner này?")) {
      setBanners((prev) => prev.filter((b) => b.id !== id));
      setSelectedBanners((prev) => prev.filter((p) => p !== id));
    }
  };

  const startCreating = () => {
    setCurrentView("add");
  };

  const handleEditBanner = (banner) => {
    setEditingBanner(banner);
    setCurrentView("edit");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setEditingBanner(null);
  };

  const handleSaveBanner = (updatedBanner) => {
    if (updatedBanner.id) {
      // Edit
      setBanners((prev) =>
        prev.map((b) => (b.id === updatedBanner.id ? updatedBanner : b))
      );
    } else {
      // Add
      setBanners((prev) => [...prev, { ...updatedBanner, id: Date.now() }]);
    }
    handleBackToList();
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedPosition("all");
    setSelectedStatus("all");
    setStartDateFilter("");
    setEndDateFilter("");
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");

  const getStatusColor = (status) => {
    if (status === "Hiển thị")
      return "bg-green-100 text-green-800 border-green-200";
    if (status === "Hết hạn")
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    if (status === "Ẩn") return "bg-red-100 text-red-800 border-red-200";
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
      <BannerForm
        banner={currentView === "edit" ? editingBanner : null}
        onSave={handleSaveBanner}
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
            Danh sách Banner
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
              Thêm mới
            </Button>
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
              placeholder="Tìm theo tiêu đề..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters - Collapsible */}
        {showFilters && (
          <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="position-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Vị trí
                </label>
                <select
                  id="position-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedPosition}
                  onChange={(e) => setSelectedPosition(e.target.value)}
                >
                  {positions.map((position) => (
                    <option key={position} value={position}>
                      {position === "all" ? "Tất cả vị trí" : position}
                    </option>
                  ))}
                </select>
              </div>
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
                  htmlFor="start-date"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Từ ngày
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
                  Đến ngày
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
        {selectedBanners.length > 0 && (
          <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700">
                Đã chọn {selectedBanners.length} banner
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
                      selectedBanners.length === filteredBanners.length &&
                      filteredBanners.length > 0
                    }
                    onChange={handleSelectAll}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tiêu đề
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Banner
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vị trí
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thời gian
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
              {filteredBanners.map((banner) => (
                <tr key={banner.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedBanners.includes(banner.id)}
                      onChange={() => handleSelectBanner(banner.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-gray-900">
                      {banner.title}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="w-20 h-10 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {banner.position}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(banner.startDate)} -{" "}
                    {formatDate(banner.endDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                        banner.status
                      )}`}
                    >
                      {banner.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => console.log("View details:", banner.id)}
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
                      onClick={() => handleEditBanner(banner)}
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
                      onClick={() => toggleStatus(banner.id)}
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
                      onClick={() => deleteBanner(banner.id)}
                    >
                      <TrashIcon className="w-4 h-4 text-red-600" title="Xóa" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredBanners.length === 0 && (
            <div className="text-center py-12">
              <PhotoIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 text-lg">
                Không tìm thấy banner nào.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BannerPage;
