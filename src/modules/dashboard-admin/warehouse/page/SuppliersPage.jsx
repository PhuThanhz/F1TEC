// src/modules/dashboard-admin/warehouse/page/SuppliersPage.jsx
import React, { useState } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ArrowDownTrayIcon,
  XMarkIcon,
  FunnelIcon,
  ExclamationTriangleIcon,
  ArrowLeftIcon
} from "@heroicons/react/24/outline";
import { CheckIcon } from "@heroicons/react/24/outline";
// Suppliers Add Form Component
const SuppliersAddForm = ({ onSubmit, onBack }) => {
  const [formData, setFormData] = useState({
    ten_nha_cung_cap: "",
    ma_so_thue: "",
    dia_chi: "",
    quoc_gia: "Vietnam",
    tinh_thanh_pho: "",
    phuong_xa: "",
    ten_nguoi_lien_he: "",
    email_lien_he: "",
    so_dien_thoai: "",
    ghi_chu: "",
    trang_thai: "active"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const trangThaiOptions = [
    { value: "active", label: "Đang hoạt động" },
    { value: "inactive", label: "Tạm ngừng" }
  ];

  const tinhThanhPhoOptions = [
    { value: "", label: "Chọn Tỉnh/Thành phố" },
    { value: "Ha Noi", label: "Hà Nội" },
    { value: "TP Ho Chi Minh", label: "TP. Hồ Chí Minh" },
    { value: "Da Nang", label: "Đà Nẵng" }
    // Add more as needed
  ];

  const phuongXaOptions = [
    { value: "", label: "Chọn Phường/Xã" },
    { value: "Phuong Ben Thanh", label: "Phường Bến Thành" },
    { value: "Phuong Nguyen Cu Trinh", label: "Phường Nguyễn Cư Trinh" },
    { value: "Xa Dong Anh", label: "Xã Đông Anh" }
    // Add more as needed
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.ten_nha_cung_cap.trim()) {
      newErrors.ten_nha_cung_cap = "Tên nhà cung cấp là bắt buộc";
    }
    if (!formData.ma_so_thue.trim()) {
      newErrors.ma_so_thue = "Mã số thuế là bắt buộc";
    }
    if (!formData.dia_chi.trim()) {
      newErrors.dia_chi = "Địa chỉ là bắt buộc";
    }
    if (!formData.tinh_thanh_pho.trim()) {
      newErrors.tinh_thanh_pho = "Tỉnh/Thành phố là bắt buộc";
    }
    if (!formData.phuong_xa.trim()) {
      newErrors.phuong_xa = "Phường/Xã là bắt buộc";
    }
    if (!formData.ten_nguoi_lien_he.trim()) {
      newErrors.ten_nguoi_lien_he = "Tên người liên hệ là bắt buộc";
    }
    if (!formData.email_lien_he.trim()) {
      newErrors.email_lien_he = "Địa chỉ email là bắt buộc";
    }
    if (!formData.so_dien_thoai.trim()) {
      newErrors.so_dien_thoai = "Số điện thoại là bắt buộc";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const newSupplier = {
        id: Date.now(),
        ...formData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        deleted_at: null
      };
      onSubmit(newSupplier);
    } catch (error) {
      alert("Lỗi khi thêm nhà cung cấp (demo)");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Thêm nhà cung cấp mới
            </h1>
            <p className="text-sm text-gray-600">
              Điền thông tin để thêm nhà cung cấp vào hệ thống
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Phần 1: Thông tin chung */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Thông tin chung
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="ten_nha_cung_cap"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Tên nhà cung cấp <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="ten_nha_cung_cap"
                    type="text"
                    name="ten_nha_cung_cap"
                    value={formData.ten_nha_cung_cap}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                      errors.ten_nha_cung_cap
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                    placeholder="Nhập công ty"
                  />
                  {errors.ten_nha_cung_cap && (
                    <p className="text-red-600 text-xs flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                      {errors.ten_nha_cung_cap}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="ma_so_thue"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Mã số thuế <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="ma_so_thue"
                    type="text"
                    name="ma_so_thue"
                    value={formData.ma_so_thue}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                      errors.ma_so_thue ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="Nhập mã số thuế"
                  />
                  {errors.ma_so_thue && (
                    <p className="text-red-600 text-xs flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                      {errors.ma_so_thue}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="space-y-2">
                  <label
                    htmlFor="dia_chi"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Địa chỉ <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="dia_chi"
                    type="text"
                    name="dia_chi"
                    value={formData.dia_chi}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                      errors.dia_chi ? "border-red-500" : "border-gray-200"
                    }`}
                    placeholder="Nhập địa chỉ"
                  />
                  {errors.dia_chi && (
                    <p className="text-red-600 text-xs flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                      {errors.dia_chi}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="quoc_gia"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Quốc gia
                  </label>
                  <input
                    id="quoc_gia"
                    type="text"
                    name="quoc_gia"
                    value={formData.quoc_gia}
                    readOnly
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl bg-gray-100 text-sm cursor-not-allowed"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="space-y-2">
                  <label
                    htmlFor="tinh_thanh_pho"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Tỉnh/Thành phố <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="tinh_thanh_pho"
                    name="tinh_thanh_pho"
                    value={formData.tinh_thanh_pho}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                      errors.tinh_thanh_pho
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                  >
                    {tinhThanhPhoOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.tinh_thanh_pho && (
                    <p className="text-red-600 text-xs flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                      {errors.tinh_thanh_pho}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="trang_thai"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Trạng thái <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="trang_thai"
                    name="trang_thai"
                    value={formData.trang_thai}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  >
                    {trangThaiOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="space-y-2">
                  <label
                    htmlFor="phuong_xa"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Phường/Xã <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="phuong_xa"
                    name="phuong_xa"
                    value={formData.phuong_xa}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                      errors.phuong_xa ? "border-red-500" : "border-gray-200"
                    }`}
                  >
                    {phuongXaOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {errors.phuong_xa && (
                    <p className="text-red-600 text-xs flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                      {errors.phuong_xa}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Phần 2: Người liên hệ */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Người liên hệ
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="ten_nguoi_lien_he"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Tên người liên hệ <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="ten_nguoi_lien_he"
                    type="text"
                    name="ten_nguoi_lien_he"
                    value={formData.ten_nguoi_lien_he}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                      errors.ten_nguoi_lien_he
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                    placeholder="Nhập tên người liên hệ"
                  />
                  {errors.ten_nguoi_lien_he && (
                    <p className="text-red-600 text-xs flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                      {errors.ten_nguoi_lien_he}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="so_dien_thoai"
                    className="text-sm font-semibold text-gray-700 block"
                  >
                    Số điện thoại <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="so_dien_thoai"
                    type="tel"
                    name="so_dien_thoai"
                    value={formData.so_dien_thoai}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                      errors.so_dien_thoai
                        ? "border-red-500"
                        : "border-gray-200"
                    }`}
                    placeholder="Nhập số điện thoại"
                  />
                  {errors.so_dien_thoai && (
                    <p className="text-red-600 text-xs flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                      {errors.so_dien_thoai}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <label
                  htmlFor="email_lien_he"
                  className="text-sm font-semibold text-gray-700 block"
                >
                  Địa chỉ email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email_lien_he"
                  type="email"
                  name="email_lien_he"
                  value={formData.email_lien_he}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm ${
                    errors.email_lien_he ? "border-red-500" : "border-gray-200"
                  }`}
                  placeholder="Nhập địa chỉ email"
                />
                {errors.email_lien_he && (
                  <p className="text-red-600 text-xs flex items-center">
                    <ExclamationTriangleIcon className="w-4 h-4 mr-1" />
                    {errors.email_lien_he}
                  </p>
                )}
              </div>
            </div>

            {/* Phần 3: Ghi chú */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Ghi chú
              </h2>
              <div className="space-y-2">
                <label
                  htmlFor="ghi_chu"
                  className="text-sm font-semibold text-gray-700 block"
                >
                  Ghi chú
                </label>
                <textarea
                  id="ghi_chu"
                  name="ghi_chu"
                  rows={3}
                  value={formData.ghi_chu}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm resize-none"
                  placeholder="Ghi chú thêm về nhà cung cấp (tùy chọn)"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
                disabled={isSubmitting}
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Đang lưu...
                  </>
                ) : (
                  <>
                    <CheckIcon className="w-4 h-4" />
                    Lưu nhà cung cấp
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Main List Component
export default function SuppliersPage() {
  const [currentView, setCurrentView] = useState("list"); // "list" or "form"
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [suppliers, setSuppliers] = useState([
    {
      id: 1,
      ten_nha_cung_cap: "Nha Cung Cap 1",
      ma_so_thue: "0123456789",
      dia_chi: "123 Đường ABC, Quận 1",
      quoc_gia: "Vietnam",
      tinh_thanh_pho: "TP. Hồ Chí Minh",
      phuong_xa: "Phuong Ben Thanh",
      ten_nguoi_lien_he: "Nguyễn Văn A",
      so_dien_thoai: "0123456789",
      email_lien_he: "vanA@nhacungcap.com",
      ghi_chu: "Ghi chú 1",
      trang_thai: "active",
      created_at: "2025-10-01"
    },
    {
      id: 2,
      ten_nha_cung_cap: "Nha Cung Cap 2",
      ma_so_thue: "0987654321",
      dia_chi: "456 Đường XYZ, Quận Ba Đình",
      quoc_gia: "Vietnam",
      tinh_thanh_pho: "Hà Nội",
      phuong_xa: "Xa Dong Anh",
      ten_nguoi_lien_he: "Trần Thị B",
      so_dien_thoai: "0987654321",
      email_lien_he: "thiB@nhacungcap.com",
      ghi_chu: "Ghi chú 2",
      trang_thai: "inactive",
      created_at: "2025-10-02"
    }
  ]);

  const filteredSuppliers = suppliers.filter((supplier) =>
    supplier.ten_nha_cung_cap.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const resetFilters = () => {
    setSearchTerm("");
  };

  const handleAddSupplier = (newSupplier) => {
    setSuppliers((prev) => [...prev, newSupplier]);
    setCurrentView("list");
  };

  const handleBackToList = () => {
    setCurrentView("list");
  };

  if (currentView === "form") {
    return (
      <SuppliersAddForm
        onSubmit={handleAddSupplier}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Phần 1: Header */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Danh sách nhà cung cấp
            </h1>
            <button
              onClick={() => setCurrentView("form")}
              className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm text-sm"
            >
              <PlusIcon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Thêm nhà cung cấp</span>
            </button>
          </div>
        </section>

        {/* Phần 2: Tìm kiếm và bộ lọc */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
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
                placeholder="Tìm theo tên..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {showFilters && (
            <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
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
        </section>

        {/* Phần 3: Bảng danh sách */}
        <section className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">
              Danh sách nhà cung cấp ({filteredSuppliers.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nhà cung cấp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Số điện thoại
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nợ phải trả
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tổng mua
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSuppliers.map((supplier) => (
                  <tr key={supplier.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {supplier.ten_nha_cung_cap}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          supplier.trang_thai === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {supplier.trang_thai === "active"
                          ? "Đang hoạt động"
                          : "Tạm ngừng"}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {supplier.so_dien_thoai}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {supplier.email_lien_he}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      0 VNĐ {/* Demo value */}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      0 VNĐ {/* Demo value */}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredSuppliers.length === 0 && (
            <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
              <ExclamationTriangleIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Không có nhà cung cấp nào
              </h3>
              <p className="text-gray-500">
                Hãy thử thay đổi bộ lọc để bắt đầu.
              </p>
            </div>
          )}
        </section>

        <div className="flex justify-center mt-6 space-x-2">
          <button className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50">
            Trước
          </button>
          <span className="px-3 py-2 text-sm">1 / 1</span>
          <button className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50">
            Sau
          </button>
        </div>
      </div>
    </div>
  );
}
