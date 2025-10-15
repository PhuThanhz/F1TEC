// NewsPage.jsx
import React, { useState, useEffect } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  DocumentPlusIcon,
  ArrowDownTrayIcon,
  ChartBarIcon,
  EyeIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  ChevronUpDownIcon,
  DocumentTextIcon,
  FunnelIcon,
  ChevronDownIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import NewsForm from "../components/NewsForm"; // Adjust path as needed

const NewsPage = () => {
  const [articles, setArticles] = useState([
    {
      id: 1,
      title: "Tin tức mới",
      thumbnail:
        "https://tenkujapan.vn/wp-content/uploads/2025/08/Thumbnail-750x350-px-1024x478.jpg",
      category: "Blog",
      publishDate: "2025-10-01",
      status: "Đã publish",
      views: 1234,
      shares: 45,
      tags: ["thời trang", "2025"],
      metaTitle: "Thời trang 2025",
      metaDescription: "Cập nhật xu hướng thời trang mới nhất.",
      slug: "thoi-trang-2025",
      content: "Nội dung bài viết chi tiết về thời trang..."
    },
    {
      id: 2,
      title: "Khuyến mãi sushi cuối năm",
      thumbnail:
        "https://tenkujapan.vn/wp-content/uploads/2025/08/Thumbnail-750x350-px-1024x478.jpg",
      category: "Tin khuyến mãi",
      publishDate: "2025-09-30",
      status: "Nháp",
      views: 567,
      shares: 12,
      tags: ["khuyến mãi", "sushi"],
      metaTitle: "Khuyến mãi sushi",
      metaDescription: "Giảm giá sushi lên đến 30%.",
      slug: "khuyen-mai-sushi",
      content: "Chi tiết khuyến mãi sushi..."
    },
    {
      id: 3,
      title: "Thông báo bảo trì hệ thống",
      thumbnail:
        "https://tenkujapan.vn/wp-content/uploads/2025/08/Thumbnail-750x350-px-1024x478.jpg",
      category: "Thông báo",
      publishDate: "2025-10-02",
      status: "Đã publish",
      views: 890,
      shares: 5,
      tags: ["bảo trì"],
      metaTitle: "Thông báo bảo trì",
      metaDescription: "Hệ thống sẽ bảo trì từ 22h.",
      slug: "thong-bao-bao-tri",
      content: "Thông báo chi tiết về bảo trì..."
    }
  ]);

  const [filteredArticles, setFilteredArticles] = useState(articles);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedArticles, setSelectedArticles] = useState([]);
  const [currentView, setCurrentView] = useState("list"); // "list", "add", "edit"
  const [editingArticle, setEditingArticle] = useState(null);

  const categories = ["all", "Tin khuyến mãi", "Blog", "Thông báo"];
  const statuses = ["all", "Nháp", "Đã publish", "Ẩn"];

  useEffect(() => {
    let filtered = articles.filter((article) => {
      const matchesSearch =
        article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        article.content.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || article.category === selectedCategory;
      const matchesStatus =
        selectedStatus === "all" || article.status === selectedStatus;
      const matchesFromDate =
        !fromDate || new Date(article.publishDate) >= new Date(fromDate);
      const matchesToDate =
        !toDate || new Date(article.publishDate) <= new Date(toDate);
      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    });
    setFilteredArticles(filtered);
  }, [
    searchTerm,
    selectedCategory,
    selectedStatus,
    fromDate,
    toDate,
    articles
  ]);

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedArticles(filteredArticles.map((a) => a.id));
    } else {
      setSelectedArticles([]);
    }
  };

  const handleSelectArticle = (id) => {
    setSelectedArticles((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleStatus = (id) => {
    setArticles((prev) =>
      prev.map((a) =>
        a.id === id
          ? {
              ...a,
              status: a.status === "Đã publish" ? "Ẩn" : "Đã publish"
            }
          : a
      )
    );
  };

  const deleteArticle = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
      setArticles((prev) => prev.filter((a) => a.id !== id));
      setSelectedArticles((prev) => prev.filter((p) => p !== id));
    }
  };

  const startCreating = () => {
    setCurrentView("add");
  };

  const handleEditArticle = (article) => {
    setEditingArticle(article);
    setCurrentView("edit");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setEditingArticle(null);
  };

  const handleSaveArticle = (updatedArticle) => {
    if (updatedArticle.id) {
      // Edit
      setArticles((prev) =>
        prev.map((a) => (a.id === updatedArticle.id ? updatedArticle : a))
      );
    } else {
      // Add
      setArticles((prev) => [...prev, { ...updatedArticle, id: Date.now() }]);
    }
    handleBackToList();
  };

  const previewArticle = (article) => {
    console.log("Preview article:", article);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedStatus("all");
    setFromDate("");
    setToDate("");
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");

  const getStatusColor = (status) => {
    if (status === "Đã publish")
      return "bg-green-100 text-green-800 border-green-200";
    if (status === "Nháp")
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
      <NewsForm
        article={currentView === "edit" ? editingArticle : null}
        onSave={handleSaveArticle}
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
            Quản lý Tin Tức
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
              Thêm Bài Viết Mới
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
              placeholder="Tìm theo tiêu đề hoặc từ khóa..."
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
                  htmlFor="category-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Danh mục
                </label>
                <select
                  id="category-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "all" ? "Tất cả danh mục" : cat}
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
                  htmlFor="from-date"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Từ ngày
                </label>
                <input
                  id="from-date"
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="to-date"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Đến ngày
                </label>
                <input
                  id="to-date"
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

        {/* Bulk Actions */}
        {selectedArticles.length > 0 && (
          <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-700">
                Đã chọn {selectedArticles.length} bài viết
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
                      selectedArticles.length === filteredArticles.length &&
                      filteredArticles.length > 0
                    }
                    onChange={handleSelectAll}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thumbnail
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tiêu đề
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Danh mục
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày đăng
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lượt xem
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredArticles.map((article) => (
                <tr key={article.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedArticles.includes(article.id)}
                      onChange={() => handleSelectArticle(article.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <img
                      src={article.thumbnail}
                      alt={article.title}
                      className="w-12 h-8 object-cover rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">
                      {article.title}
                    </div>
                    <div className="text-xs text-gray-500">
                      {article.tags.join(", ")}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {article.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDate(article.publishDate)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                        article.status
                      )}`}
                    >
                      {article.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {article.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => previewArticle(article)}
                    >
                      <EyeIcon
                        className="w-4 h-4 text-blue-600"
                        title="Xem trước"
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => handleEditArticle(article)}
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
                      onClick={() => toggleStatus(article.id)}
                    >
                      <CheckIcon
                        className="w-4 h-4 text-gray-600"
                        title="Ẩn/Hiện"
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => deleteArticle(article.id)}
                    >
                      <TrashIcon className="w-4 h-4 text-red-600" title="Xóa" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <DocumentTextIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 text-lg">
                Không tìm thấy bài viết nào.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
