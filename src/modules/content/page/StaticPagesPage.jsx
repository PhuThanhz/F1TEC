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
  ClockIcon,
  XMarkIcon,
  ChevronUpDownIcon,
  DocumentTextIcon
} from "@heroicons/react/24/outline";

const StaticPagesPage = () => {
  const [pages] = useState([
    {
      id: 1,
      title: "Giới thiệu về Lotus Japan Mall",
      slug: "gioi-thieu",
      createdDate: "2025-09-15",
      lastUpdated: "2025-10-01",
      updatedBy: "Admin User",
      status: "Đã publish",
      views: 5678,
      history: [
        { date: "2025-10-01", user: "Admin User", action: "Cập nhật nội dung" },
        { date: "2025-09-20", user: "Editor", action: "Thêm SEO" }
      ],
      metaTitle: "Giới thiệu Lotus Japan Mall",
      metaDescription:
        "Khám phá Lotus Japan Mall - Thiên đường sản phẩm Nhật Bản.",
      keywords: "lotus japan, sản phẩm nhật",
      content: "Nội dung trang giới thiệu chi tiết..."
    },
    {
      id: 2,
      title: "Chính sách bảo mật",
      slug: "chinh-sach-bao-mat",
      createdDate: "2025-08-10",
      lastUpdated: "2025-09-25",
      updatedBy: "Legal Team",
      status: "Nháp",
      views: 1234,
      history: [
        { date: "2025-09-25", user: "Legal Team", action: "Soạn thảo" }
      ],
      metaTitle: "Chính sách bảo mật",
      metaDescription: "Chính sách bảo mật thông tin khách hàng.",
      keywords: "bảo mật, privacy",
      content: "Nội dung chính sách bảo mật..."
    },
    {
      id: 3,
      title: "Điều khoản dịch vụ",
      slug: "dieu-khoan-dich-vu",
      createdDate: "2025-09-01",
      lastUpdated: "2025-10-02",
      updatedBy: "Admin User",
      status: "Đã publish",
      views: 3456,
      history: [
        {
          date: "2025-10-02",
          user: "Admin User",
          action: "Cập nhật điều khoản"
        },
        { date: "2025-09-01", user: "Legal Team", action: "Tạo mới" }
      ],
      metaTitle: "Điều khoản dịch vụ",
      metaDescription: "Điều khoản sử dụng dịch vụ Lotus Japan Mall.",
      keywords: "điều khoản, terms",
      content: "Nội dung điều khoản dịch vụ..."
    }
  ]);

  const [filteredPages, setFilteredPages] = useState(pages);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState(null);
  const [selectedPages, setSelectedPages] = useState([]);

  const statuses = ["all", "Nháp", "Đã publish", "Ẩn"];

  useEffect(() => {
    let filtered = pages.filter((page) => {
      const matchesSearch =
        page.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        page.slug.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "all" || page.status === selectedStatus;
      return matchesSearch && matchesStatus;
    });
    setFilteredPages(filtered);
  }, [searchTerm, selectedStatus]);

  const totalPagesCount = pages.length;
  const publishedPages = pages.filter((p) => p.status === "Đã publish").length;
  const totalViews = pages.reduce((sum, p) => sum + p.views, 0);
  const topPage = pages.reduce((max, p) => (p.views > max.views ? p : max), {
    views: 0
  });

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedPages(filteredPages.map((p) => p.id));
    } else {
      setSelectedPages([]);
    }
  };

  const handleSelectPage = (id) => {
    setSelectedPages((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const toggleStatus = (id) => {
    console.log("Toggle status for page:", id);
  };

  const openModal = (page = null) => {
    setEditingPage(page);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPage(null);
  };

  const savePage = () => {
    console.log("Save page:", editingPage);
    closeModal();
  };

  const previewPage = () => {
    console.log("Preview page:", editingPage);
  };

  const exportPage = (id) => {
    console.log("Export page:", id);
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");

  const getStatusColor = (status) => {
    if (status === "Đã publish")
      return "bg-green-100 text-green-800 border-green-200";
    if (status === "Nháp")
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    if (status === "Ẩn") return "bg-gray-100 text-gray-800 border-gray-200";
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

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            Quản lý Trang Tĩnh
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
            <Button onClick={() => openModal()} variant="primary">
              <PlusIcon className="w-4 h-4 mr-2" />
              Thêm Trang Mới
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm theo tên hoặc slug..."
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
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-blue-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">Tổng Trang</p>
              <p className="text-2xl font-bold text-gray-900">
                {totalPagesCount}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <EyeIcon className="w-6 h-6 text-green-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">Đã Publish</p>
              <p className="text-2xl font-bold text-green-600">
                {publishedPages}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-6 h-6 text-blue-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">Tổng Lượt Xem</p>
              <p className="text-2xl font-bold text-blue-600">
                {totalViews.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-purple-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">
                Trang Xem Nhiều Nhất
              </p>
              <p className="text-2xl font-bold text-purple-600 truncate max-w-32">
                {topPage.title || "N/A"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedPages.length > 0 && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              Đã chọn {selectedPages.length} trang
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
                    selectedPages.length === filteredPages.length &&
                    filteredPages.length > 0
                  }
                  onChange={handleSelectAll}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tiêu đề
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Slug
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ngày tạo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cập nhật cuối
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
            {filteredPages.map((page) => (
              <tr key={page.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={selectedPages.includes(page.id)}
                    onChange={() => handleSelectPage(page.id)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">
                    {page.title}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {page.slug}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(page.createdDate)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {formatDate(page.lastUpdated)}
                  </div>
                  <div className="text-xs text-gray-500">{page.updatedBy}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                      page.status
                    )}`}
                  >
                    {page.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {page.views.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => previewPage(page)}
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
                    onClick={() => openModal(page)}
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
                    onClick={() => toggleStatus(page.id)}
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
                    onClick={() => exportPage(page.id)}
                  >
                    <DocumentTextIcon
                      className="w-4 h-4 text-gray-600"
                      title="Xuất file"
                    />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-1"
                    onClick={() => console.log("Delete", page.id)}
                  >
                    <TrashIcon className="w-4 h-4 text-red-600" title="Xóa" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Empty State */}
        {filteredPages.length === 0 && (
          <div className="text-center py-12">
            <DocumentTextIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 text-lg">Không tìm thấy trang nào.</p>
          </div>
        )}
      </div>

      {/* History Log Example */}
      {editingPage && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4">Lịch sử chỉnh sửa</h3>
          <ul className="space-y-2">
            {editingPage.history.map((log, i) => (
              <li
                key={i}
                className="text-sm text-gray-600 flex justify-between"
              >
                <span>{log.action}</span>
                <span>
                  {log.date} - {log.user}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Modal for Add/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingPage ? "Chỉnh sửa" : "Tạo mới"} Trang
              </h2>
              <Button variant="ghost" onClick={closeModal} size="sm">
                <XMarkIcon className="w-5 h-5" />
              </Button>
            </div>
            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tên trang
                </label>
                <input
                  type="text"
                  defaultValue={editingPage?.title}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Nhập tên trang..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Slug URL
                </label>
                <input
                  type="text"
                  defaultValue={editingPage?.slug}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="gioi-thieu"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mô tả ngắn
                </label>
                <textarea
                  defaultValue={editingPage?.metaDescription}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Mô tả ngắn cho trang..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nội dung (WYSIWYG Editor)
                </label>
                <textarea
                  defaultValue={editingPage?.content}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={10}
                  placeholder="Nội dung trang..."
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    defaultValue={editingPage?.metaTitle}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Meta title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Keywords
                  </label>
                  <input
                    type="text"
                    defaultValue={editingPage?.keywords}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="keyword1, keyword2"
                  />
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      defaultChecked={editingPage?.status === "Đã publish"}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-2"
                    />
                    <span className="text-sm text-gray-700">Đã publish</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mr-2"
                    />
                    <span className="text-sm text-gray-700">
                      Hẹn giờ publish
                    </span>
                  </label>
                </div>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => previewPage(editingPage)}
                  >
                    Xem trước
                  </Button>
                  <Button variant="secondary" onClick={closeModal}>
                    Hủy
                  </Button>
                  <Button onClick={savePage} variant="primary">
                    Lưu
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaticPagesPage;
