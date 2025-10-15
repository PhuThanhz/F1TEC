// src/modules/users/components/roles/CreateRole.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  ArrowUturnLeftIcon,
  UserGroupIcon,
  LockClosedIcon,
  CheckIcon,
  XMarkIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CheckCircleIcon
} from "@heroicons/react/24/outline";

// Mock permissions data - Cập nhật theo hình ảnh, với sub-items cho dropdown
const mockPermissions = {
  "Trạng thái quản (0/1)": [
    { id: "overview-admin", name: "Tổng quan quản trị", checked: false }
  ],
  Xem: [{ id: "view", name: "Xem", checked: false }],
  "Đơn hàng (0/5)": [
    { id: "order-list", name: "Danh sách đơn hàng", checked: false },
    { id: "order-detail", name: "Chi tiết đơn hàng", checked: false },
    { id: "order-update", name: "Cập nhật đơn hàng", checked: false },
    { id: "order-delete", name: "Xóa đơn hàng", checked: false },
    { id: "order-export", name: "Xuất báo cáo", checked: false }
  ],
  "Vận chuyển (0/9)": [
    { id: "shipping-list", name: "Danh sách vận chuyển", checked: false },
    { id: "shipping-detail", name: "Chi tiết vận chuyển", checked: false },
    { id: "shipping-update", name: "Cập nhật vận chuyển", checked: false },
    { id: "shipping-delete", name: "Xóa vận chuyển", checked: false },
    { id: "shipping-export", name: "Xuất báo cáo", checked: false },
    { id: "shipping-config", name: "Cấu hình vận chuyển", checked: false },
    { id: "shipping-integrate", name: "Tích hợp đối tác", checked: false },
    { id: "shipping-report", name: "Báo cáo vận chuyển", checked: false },
    { id: "shipping-history", name: "Lịch sử vận chuyển", checked: false }
  ],
  "Sản phẩm (0/9)": [
    { id: "product-list", name: "Danh sách sản phẩm", checked: false },
    { id: "product-detail", name: "Chi tiết sản phẩm", checked: false },
    { id: "product-update", name: "Cập nhật sản phẩm", checked: false },
    { id: "product-delete", name: "Xóa sản phẩm", checked: false },
    { id: "product-import", name: "Nhập sản phẩm", checked: false },
    { id: "product-export", name: "Xuất sản phẩm", checked: false },
    { id: "product-category", name: "Quản lý danh mục", checked: false },
    { id: "product-variant", name: "Quản lý biến thể", checked: false },
    { id: "product-price", name: "Quản lý giá", checked: false }
  ],
  "Khách hàng (0/3)": [
    { id: "customer-list", name: "Danh sách khách hàng", checked: false },
    { id: "customer-detail", name: "Chi tiết khách hàng", checked: false },
    { id: "customer-update", name: "Cập nhật khách hàng", checked: false }
  ],
  "Tồn kho (0/19)": [
    { id: "stock-list", name: "Danh sách tồn kho", checked: false },
    { id: "stock-detail", name: "Chi tiết tồn kho", checked: false },
    { id: "stock-update", name: "Cập nhật tồn kho", checked: false },
    { id: "stock-import", name: "Nhập kho", checked: false },
    { id: "stock-export", name: "Xuất kho", checked: false },
    { id: "stock-transfer", name: "Chuyển kho", checked: false },
    { id: "stock-report", name: "Báo cáo tồn kho", checked: false },
    { id: "stock-history", name: "Lịch sử tồn kho", checked: false },
    { id: "stock-alert", name: "Cảnh báo tồn kho", checked: false },
    { id: "stock-adjust", name: "Điều chỉnh tồn kho", checked: false },
    { id: "stock-supplier", name: "Nhà cung cấp", checked: false },
    { id: "stock-purchase", name: "Phiếu mua hàng", checked: false },
    { id: "stock-return", name: "Trả hàng NCC", checked: false },
    { id: "stock-check", name: "Kiểm kho", checked: false },
    { id: "stock-lot", name: "Quản lý lô hàng", checked: false },
    { id: "stock-expiry", name: "Hạn sử dụng", checked: false },
    { id: "stock-location", name: "Vị trí kho", checked: false },
    { id: "stock-multi-warehouse", name: "Đa kho", checked: false },
    { id: "stock-integration", name: "Tích hợp kho", checked: false }
  ],
  "Sổ quỹ (0/5)": [
    { id: "cashbook-list", name: "Danh sách sổ quỹ", checked: false },
    { id: "cashbook-detail", name: "Chi tiết sổ quỹ", checked: false },
    { id: "cashbook-update", name: "Cập nhật sổ quỹ", checked: false },
    { id: "cashbook-report", name: "Báo cáo sổ quỹ", checked: false },
    { id: "cashbook-export", name: "Xuất sổ quỹ", checked: false }
  ],
  "Khuyến mãi (0/3)": [
    { id: "promo-list", name: "Danh sách khuyến mãi", checked: false },
    { id: "promo-detail", name: "Chi tiết khuyến mãi", checked: false },
    { id: "promo-update", name: "Cập nhật khuyến mãi", checked: false }
  ],
  "Báo cáo (0/4)": [
    { id: "report-list", name: "Danh sách báo cáo", checked: false },
    { id: "report-detail", name: "Chi tiết báo cáo", checked: false },
    { id: "report-export", name: "Xuất báo cáo", checked: false },
    { id: "report-custom", name: "Báo cáo tùy chỉnh", checked: false }
  ],
  "Cấu hình (0/21)": [
    { id: "config-general", name: "Cấu hình chung", checked: false },
    { id: "config-account", name: "Tài khoản", checked: false },
    { id: "config-role", name: "Vai trò", checked: false },
    { id: "config-assignment", name: "Nhóm phân công", checked: false },
    { id: "config-address", name: "Địa chỉ", checked: false },
    { id: "config-payment", name: "Thanh toán", checked: false },
    { id: "config-shipping", name: "Vận chuyển", checked: false },
    { id: "config-billing", name: "Billing", checked: false },
    { id: "config-file", name: "File", checked: false },
    { id: "config-notification", name: "Thông báo", checked: false },
    { id: "config-domain", name: "Tên miền website", checked: false },
    { id: "config-harasocial", name: "Harasocial", checked: false },
    {
      id: "config-google-shopping",
      name: "Google Smart Shopping",
      checked: false
    },
    { id: "config-interface", name: "Giao diện", checked: false },
    { id: "config-menu", name: "Menu", checked: false },
    { id: "config-content", name: "Nội dung (Blog, Article)", checked: false },
    { id: "config-search", name: "Tìm kiếm", checked: false },
    { id: "config-delivery-note", name: "Biên bản bàn giao", checked: false },
    { id: "config-return-note", name: "Biên bản hoàn hàng", checked: false },
    { id: "config-product-group", name: "Nhóm sản phẩm", checked: false },
    { id: "config-price-list", name: "Bảng giá", checked: false }
  ],
  "Ứng dụng (0/1)": [{ id: "app", name: "Ứng dụng", checked: false }],
  "Kênh bán hàng (0/5)": [
    { id: "channel-list", name: "Danh sách kênh", checked: false },
    { id: "channel-detail", name: "Chi tiết kênh", checked: false },
    { id: "channel-update", name: "Cập nhật kênh", checked: false },
    { id: "channel-sync", name: "Đồng bộ kênh", checked: false },
    { id: "channel-report", name: "Báo cáo kênh", checked: false }
  ],
  "Website (0/8)": [
    { id: "website-list", name: "Danh sách website", checked: false },
    { id: "website-detail", name: "Chi tiết website", checked: false },
    { id: "website-update", name: "Cập nhật website", checked: false },
    { id: "website-config", name: "Cấu hình website", checked: false },
    { id: "website-content", name: "Nội dung website", checked: false },
    { id: "website-seo", name: "SEO website", checked: false },
    { id: "website-analytics", name: "Phân tích website", checked: false },
    { id: "website-export", name: "Xuất dữ liệu", checked: false }
  ]
};

// Yup schema cho validation form tạo vai trò
const schema = yup.object().shape({
  name: yup
    .string()
    .required("Tên vai trò là bắt buộc")
    .min(3, "Tên vai trò phải ít nhất 3 ký tự"),
  code: yup
    .string()
    .required("Mã vai trò là bắt buộc")
    .matches(
      /^[A-Z][A-Za-z0-9]*$/,
      "Mã vai trò phải bắt đầu bằng chữ cái viết hoa và chỉ chứa chữ cái, số"
    )
    .min(3, "Mã vai trò phải ít nhất 3 ký tự")
});

// Constants cho styling xịn đẹp
const CONTAINER_BASE =
  "bg-white rounded-xl shadow-sm border border-gray-200 p-6";
const INPUT_BASE =
  "w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all duration-200";
const BUTTON_PRIMARY =
  "px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2";
const BUTTON_SECONDARY =
  "px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200 flex items-center gap-2";
const SECTION_HEADER =
  "text-lg font-semibold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent border-b border-gray-200 pb-2";

const CreateRole = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [permissions, setPermissions] = useState(mockPermissions);
  const [selectAll, setSelectAll] = useState(false);
  const [openCategories, setOpenCategories] = useState({}); // State cho dropdown open/close
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false); // State cho success message
  const [createdRoleName, setCreatedRoleName] = useState(""); // Lưu tên role để hiển thị sau reset

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
    getValues
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      code: ""
    }
  });

  // Toggle category open/close
  const toggleCategory = (category) => {
    setOpenCategories((prev) => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  // Toggle all permissions in a category
  const toggleAllInCategory = (category, items) => {
    const allChecked = items.every((item) => item.checked);
    setPermissions((prev) => ({
      ...prev,
      [category]: prev[category].map((perm) => ({
        ...perm,
        checked: !allChecked
      }))
    }));
  };

  // Handle permission toggle
  const togglePermission = (category, id) => {
    setPermissions((prev) => ({
      ...prev,
      [category]: prev[category].map((perm) =>
        perm.id === id ? { ...perm, checked: !perm.checked } : perm
      )
    }));
  };

  // Handle select all
  const handleSelectAll = () => {
    const newState = !selectAll;
    setSelectAll(newState);
    setPermissions((prev) => {
      const updated = { ...prev };
      Object.keys(updated).forEach((category) => {
        updated[category] = updated[category].map((perm) => ({
          ...perm,
          checked: newState
        }));
      });
      return updated;
    });
  };

  // Filter permissions based on search
  const filteredPermissions = Object.entries(permissions).reduce(
    (acc, [category, items]) => {
      const filteredItems = items.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
      if (filteredItems.length > 0) {
        acc[category] = filteredItems;
      }
      return acc;
    },
    {}
  );

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);
      setError(null);
      // Collect selected permissions
      const selectedPermissions = Object.values(permissions)
        .flat()
        .filter((p) => p.checked)
        .map((p) => p.id);
      const fullData = { ...data, permissions: selectedPermissions };
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      console.log("Tạo vai trò mới:", fullData);

      // Lưu tên role trước khi reset để hiển thị success message
      setCreatedRoleName(data.name);

      // Tạo new role object với id unique (sử dụng timestamp để tránh conflict với mock id)
      const newRole = {
        id: Date.now(), // Unique ID dựa trên timestamp
        name: data.name,
        code: data.code,
        creator: "Admin User", // Hoặc lấy từ context/user
        createdAt: new Date()
          .toLocaleString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
          })
          .replace(", ", " ") // Loại bỏ dấu phẩy nếu có để khớp format mock
      };

      // Lưu vào localStorage để hiển thị ở RolesList
      const existingRoles = JSON.parse(localStorage.getItem("roles") || "[]");
      const updatedRoles = [...existingRoles, newRole];
      localStorage.setItem("roles", JSON.stringify(updatedRoles));

      // Reset form và states
      reset();
      setPermissions(mockPermissions);
      setSearchTerm("");
      setOpenCategories({});
      setSelectAll(false);

      // Hiển thị success và tự động navigate sau 2s để xem danh sách
      setSuccess(true);

      // Sau 2s, navigate về RolesList để hiển thị danh sách mới
      setTimeout(() => {
        setSuccess(false);
        navigate("/users/roles");
      }, 2000);
    } catch (err) {
      console.error("Lỗi tạo vai trò:", err);
      setError("Có lỗi xảy ra khi tạo vai trò. Vui lòng thử lại.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    reset();
    setPermissions(mockPermissions);
    setSearchTerm("");
    setOpenCategories({});
    setSelectAll(false);
    navigate("/users/roles");
  };

  if (error) {
    return (
      <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={handleCancel}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-200"
            >
              <ArrowUturnLeftIcon className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-semibold text-gray-900">
              Lỗi: {error}
            </h1>
          </div>
        </div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen flex items-center justify-center">
        <div
          className={`${CONTAINER_BASE} text-center max-w-md w-full shadow-md`}
        >
          <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4 animate-bounce" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Tạo vai trò thành công!
          </h2>
          <p className="text-gray-600 mb-6">
            Vai trò "
            <span className="font-semibold text-blue-600">
              {createdRoleName}
            </span>
            " đã được thêm vào danh sách (lưu tại localStorage).
          </p>
          <div className="flex justify-center space-x-3">
            <button
              onClick={handleCancel}
              className={`${BUTTON_SECONDARY} text-sm`}
            >
              <XMarkIcon className="w-4 h-4" />
              Quay lại
            </button>
            <button
              onClick={() => navigate("/users/roles")}
              className={`${BUTTON_PRIMARY} text-sm bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800`}
            >
              <CheckIcon className="w-4 h-4" />
              Xem danh sách
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Tự động chuyển hướng sau 2 giây...
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            type="button"
            onClick={handleCancel}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-200"
          >
            <ArrowUturnLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Tạo vai trò
          </h1>
        </div>

        {/* Form Container */}
        <div className={`${CONTAINER_BASE} shadow-md`}>
          {/* Thông tin chung */}
          <div className="space-y-4">
            <h2 className={SECTION_HEADER}>Thông tin chung</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <UserGroupIcon className="h-4 w-4 text-blue-500" />
                  Tên vai trò
                </label>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      className={`${INPUT_BASE} shadow-sm`}
                      placeholder="Nhập tên vai trò"
                    />
                  )}
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                  <LockClosedIcon className="h-4 w-4 text-indigo-500" />
                  Mã vai trò
                </label>
                <Controller
                  name="code"
                  control={control}
                  render={({ field }) => (
                    <input
                      {...field}
                      type="text"
                      className={`${INPUT_BASE} shadow-sm focus:ring-indigo-500/50 focus:border-indigo-500`}
                      placeholder="Nhập mã vai trò"
                    />
                  )}
                />
                {errors.code && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.code.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Phân quyền theo vai trò */}
          <div className="space-y-4 mt-8">
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <h2 className={SECTION_HEADER}>Phân quyền theo vai trò</h2>
              <button
                type="button"
                onClick={() => {
                  /* TODO: Load sample role */
                }}
                className="text-sm text-blue-600 hover:text-blue-700 px-3 py-1 rounded-lg hover:bg-blue-50 transition-all duration-200"
              >
                Chọn vai trò mẫu
              </button>
            </div>
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <MagnifyingGlassIcon className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Tìm kiếm phân quyền..."
                  className={`${INPUT_BASE} pl-10 shadow-sm`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              {/* Select All */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectAll}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 focus:ring-2 focus:ring-blue-500/50"
                />
                <span className="text-sm text-gray-700 font-medium">
                  Chọn tất cả
                </span>
              </label>
              {/* Permissions List - Collapsible */}
              <div className="space-y-2 max-h-96 overflow-y-auto border border-gray-200 rounded-xl shadow-inner">
                {Object.entries(filteredPermissions).map(
                  ([category, items]) => (
                    <div
                      key={category}
                      className="bg-white border-b border-gray-100 last:border-b-0 rounded-lg overflow-hidden"
                    >
                      {/* Category header - Click to toggle */}
                      <div
                        className="p-3 flex items-center justify-between cursor-pointer hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100 transition-all duration-200"
                        onClick={() => toggleCategory(category)}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={items.every((item) => item.checked)}
                            indeterminate={
                              items.some((item) => item.checked) &&
                              !items.every((item) => item.checked)
                            }
                            onChange={() =>
                              toggleAllInCategory(category, items)
                            } // Toggle all in category
                            className="rounded border-gray-300 focus:ring-2 focus:ring-blue-500/50"
                          />
                          <span className="text-sm font-medium text-gray-900">
                            {category}
                          </span>
                        </div>
                        {openCategories[category] ? (
                          <ChevronUpIcon className="h-4 w-4 text-gray-400" />
                        ) : (
                          <ChevronDownIcon className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                      {/* Sub-items - Hidden by default, show when open */}
                      {openCategories[category] && (
                        <div className="space-y-2 p-3 bg-gradient-to-b from-gray-50 to-white">
                          {items.map((perm) => (
                            <label
                              key={perm.id}
                              className="flex items-center gap-2 p-2 rounded-lg hover:bg-white cursor-pointer transition-all duration-200 hover:shadow-sm"
                            >
                              <input
                                type="checkbox"
                                checked={perm.checked}
                                onChange={() =>
                                  togglePermission(category, perm.id)
                                }
                                className="rounded border-gray-300 focus:ring-2 focus:ring-blue-500/50"
                              />
                              <span className="text-sm text-gray-700">
                                {perm.name}
                              </span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  )
                )}
                {Object.keys(filteredPermissions).length === 0 &&
                  searchTerm && (
                    <div className="p-4 text-center text-gray-500 text-sm bg-gray-50 rounded-lg">
                      Không tìm thấy phân quyền nào phù hợp.
                    </div>
                  )}
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200 mt-8">
            <button
              type="button"
              onClick={handleCancel}
              className={`${BUTTON_SECONDARY} disabled:opacity-50`}
              disabled={isSubmitting}
            >
              <XMarkIcon className="w-4 h-4" />
              Hủy
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`${BUTTON_PRIMARY} disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              <CheckIcon className="w-4 h-4" />
              {isSubmitting ? "Đang tạo..." : "Tạo vai trò"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default CreateRole;
