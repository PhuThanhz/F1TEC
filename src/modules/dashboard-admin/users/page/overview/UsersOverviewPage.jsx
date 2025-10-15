// src/modules/users/page/overview/UsersOverviewPage.jsx
import React, { useState, useEffect, Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Dialog, Transition } from "@headlessui/react";
import * as yup from "yup";
import {
  UsersIcon,
  UserGroupIcon,
  StarIcon,
  TruckIcon,
  ShoppingCartIcon,
  ChatBubbleLeftIcon,
  DocumentTextIcon,
  PlusIcon,
  XMarkIcon,
  ChartBarIcon,
  ArrowTrendingUpIcon,
  MagnifyingGlassIcon,
  CalendarIcon,
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  LockClosedIcon,
  BriefcaseIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  FunnelIcon,
  ChevronDownIcon,
  EyeIcon,
  CheckIcon,
  ArrowLeftIcon,
  ArrowUturnLeftIcon
} from "@heroicons/react/24/outline";

// Placeholder data
const mockRecentActivities = [
  {
    id: 1,
    activity: "Khách hàng mới đăng ký: Nguyễn Văn A (VIP)",
    type: "Khách hàng",
    time: "2h trước",
    status: "Active",
    link: "/users/customers/all",
    createdAt: "2025-10-06"
  },
  {
    id: 2,
    activity: "Yêu cầu hoàn tiền đơn #123",
    type: "Yêu cầu",
    time: "1 ngày trước",
    status: "Pending",
    link: "/users/customers/requests",
    createdAt: "2025-10-05"
  },
  {
    id: 3,
    activity: "NPP ABC Corp được thêm",
    type: "NPP",
    time: "3 ngày trước",
    status: "Approved",
    link: "/users/distributors/manage",
    createdAt: "2025-10-03"
  },
  {
    id: 4,
    activity: "Đánh giá mới từ khách: 5 sao sản phẩm XYZ",
    type: "Đánh giá",
    time: "4 ngày trước",
    status: "New",
    link: "/users/customers/reviews",
    createdAt: "2025-10-02"
  },
  {
    id: 5,
    activity: "Kho nhãn hàng XYZ thấp tồn kho",
    type: "Nhãn hàng",
    time: "5 ngày trước",
    status: "Alert",
    link: "/users/suppliers/inventory",
    createdAt: "2025-10-01"
  }
];

// Yup schema
const schema = yup.object().shape({
  type: yup.string().required("Vui lòng chọn vai trò người dùng"),
  name: yup.string().required("Tên đầy đủ là bắt buộc"),
  email: yup.string().email("Email không hợp lệ").required("Email là bắt buộc"),
  phone: yup
    .string()
    .matches(/^[0-9]{10,11}$/, "Số điện thoại không hợp lệ")
    .required("Số điện thoại là bắt buộc"),
  password: yup
    .string()
    .min(6, "Mật khẩu phải ít nhất 6 ký tự")
    .required("Mật khẩu là bắt buộc"),
  role: yup.string().when("type", {
    is: "staff",
    then: (schema) => schema.required("Chức vụ là bắt buộc"),
    otherwise: (schema) => schema.notRequired()
  }),
  membership: yup.string().when("type", {
    is: "customer",
    then: (schema) => schema.required("Hạng thành viên là bắt buộc"),
    otherwise: (schema) => schema.notRequired()
  }),
  brand: yup.string().when("type", {
    is: "supplier",
    then: (schema) => schema.required("Nhãn hàng là bắt buộc"),
    otherwise: (schema) => schema.notRequired()
  }),
  warehouseId: yup.string().when("type", {
    is: "supplier",
    then: (schema) => schema.required("ID Kho hàng là bắt buộc"),
    otherwise: (schema) => schema.notRequired()
  }),
  distributorType: yup.string().when("type", {
    is: "distributor",
    then: (schema) => schema.required("Loại nhà phân phối là bắt buộc"),
    otherwise: (schema) => schema.notRequired()
  }),
  region: yup.string().when("type", {
    is: "distributor",
    then: (schema) => schema.required("Khu vực phân phối là bắt buộc"),
    otherwise: (schema) => schema.notRequired()
  })
});

// Sub-component: Form tạo user mới - Tối giản
const CreateUserForm = ({
  onSubmit,
  onCancel,
  control,
  errors,
  handleSubmit,
  isSubmitting,
  supplierBrands,
  distributorTypes,
  watch
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <UserGroupIcon className="h-4 w-4" />
              Vai trò
            </label>
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Chọn vai trò</option>
                  <option value="staff">Nhân viên</option>
                  <option value="customer">Khách hàng</option>
                  <option value="supplier">Nhãn hàng</option>
                  <option value="distributor">Nhà phân phối</option>
                </select>
              )}
            />
            {errors.type && (
              <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <UserIcon className="h-4 w-4" />
              Tên
            </label>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="text"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Nhập tên"
                  required
                />
              )}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <EnvelopeIcon className="h-4 w-4" />
              Email
            </label>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="email"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Nhập email"
                  required
                />
              )}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <PhoneIcon className="h-4 w-4" />
              Số điện thoại
            </label>
            <Controller
              name="phone"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="tel"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Nhập số điện thoại"
                  required
                />
              )}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">
                {errors.phone.message}
              </p>
            )}
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <LockClosedIcon className="h-4 w-4" />
              Mật khẩu
            </label>
            <Controller
              name="password"
              control={control}
              render={({ field }) => (
                <input
                  {...field}
                  type="password"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Nhập mật khẩu"
                  required
                />
              )}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>
        </div>

        {/* Conditional fields */}
        {watch("type") === "staff" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <BriefcaseIcon className="h-4 w-4" />
              Chức vụ
            </label>
            <Controller
              name="role"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Chọn chức vụ</option>
                  <option value="admin">Admin</option>
                  <option value="manager">Manager</option>
                  <option value="staff">Staff</option>
                </select>
              )}
            />
            {errors.role && (
              <p className="mt-1 text-sm text-red-600">{errors.role.message}</p>
            )}
          </div>
        )}

        {watch("type") === "customer" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
              <StarIcon className="h-4 w-4" />
              Hạng thành viên
            </label>
            <Controller
              name="membership"
              control={control}
              render={({ field }) => (
                <select
                  {...field}
                  className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Chọn hạng</option>
                  <option value="normal">Thường</option>
                  <option value="vip">VIP</option>
                </select>
              )}
            />
            {errors.membership && (
              <p className="mt-1 text-sm text-red-600">
                {errors.membership.message}
              </p>
            )}
          </div>
        )}

        {watch("type") === "supplier" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <TruckIcon className="h-4 w-4" />
                Nhãn hàng
              </label>
              <Controller
                name="brand"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Chọn nhãn hàng</option>
                    {supplierBrands.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
              />
              {errors.brand && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.brand.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <BuildingOfficeIcon className="h-4 w-4" />
                ID Kho
              </label>
              <Controller
                name="warehouseId"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="WH-001"
                  />
                )}
              />
              {errors.warehouseId && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.warehouseId.message}
                </p>
              )}
            </div>
          </div>
        )}

        {watch("type") === "distributor" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <TruckIcon className="h-4 w-4" />
                Loại NPP
              </label>
              <Controller
                name="distributorType"
                control={control}
                render={({ field }) => (
                  <select
                    {...field}
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Chọn loại</option>
                    {distributorTypes.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                )}
              />
              {errors.distributorType && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.distributorType.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                <MapPinIcon className="h-4 w-4" />
                Khu vực
              </label>
              <Controller
                name="region"
                control={control}
                render={({ field }) => (
                  <input
                    {...field}
                    type="text"
                    className="w-full border border-gray-300 rounded-lg p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Miền Bắc"
                  />
                )}
              />
              {errors.region && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.region.message}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
          >
            <XMarkIcon className="w-4 h-4 inline mr-1" />
            Hủy
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center"
          >
            {isSubmitting ? "Đang tạo..." : "Tạo"}
          </button>
        </div>
      </form>
    </div>
  );
};

const UsersOverviewPage = () => {
  const navigate = useNavigate();
  const [activities, setActivities] = useState(mockRecentActivities);
  const [filteredActivities, setFilteredActivities] = useState(activities);
  const [searchQuery, setSearchQuery] = useState("");
  const [timeFilter, setTimeFilter] = useState("tháng này");
  const [showFilters, setShowFilters] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const now = new Date("2025-10-07"); // Cập nhật theo current date

  // Options
  const supplierBrands = [
    { value: "lotus-gourmet", label: "Lotus Gourmet" },
    { value: "lotus-rice", label: "Lotus Rice" },
    { value: "blue-ocean", label: "Blue Ocean" },
    { value: "conservo", label: "Conservo" },
    { value: "yoshinoya", label: "Yoshinoya" }
  ];
  const distributorTypes = [
    { value: "regional", label: "Regional" },
    { value: "national", label: "National" },
    { value: "fnb", label: "F&B" },
    { value: "export", label: "Export" }
  ];

  // Form
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    reset
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      type: "",
      name: "",
      email: "",
      phone: "",
      password: "",
      role: "",
      membership: "",
      brand: "",
      warehouseId: "",
      distributorType: "",
      region: ""
    }
  });

  useEffect(() => {
    // TODO: Fetch API
  }, []);

  const handleFilterChange = () => {
    const filtered = activities.filter((activity) => {
      const matchesSearch =
        !searchQuery ||
        activity.activity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        activity.type.toLowerCase().includes(searchQuery.toLowerCase());
      let matchesTime = true;
      const activityDate = new Date(activity.createdAt);
      switch (timeFilter) {
        case "hôm nay":
          matchesTime = activityDate.toDateString() === now.toDateString();
          break;
        case "tuần này":
          const weekStart = new Date(
            now.getTime() - now.getDay() * 24 * 60 * 60 * 1000
          );
          matchesTime = activityDate >= weekStart && activityDate <= now;
          break;
        case "tháng này":
          const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
          matchesTime = activityDate >= monthStart && activityDate <= now;
          break;
        default:
          matchesTime = true;
      }
      return matchesSearch && matchesTime;
    });
    setFilteredActivities(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [searchQuery, timeFilter, activities]);

  const getStatusColor = (status) => {
    const colors = {
      Active: "bg-green-100 text-green-800",
      Pending: "bg-yellow-100 text-yellow-800",
      Approved: "bg-blue-100 text-blue-800",
      New: "bg-red-100 text-red-800",
      Alert: "bg-orange-100 text-orange-800"
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case "roles":
        navigate("/users/roles");
        break;
      default:
        break;
    }
  };

  const handleCreateUser = async (data) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const typeLabel =
        data.type === "staff"
          ? "nhân viên"
          : data.type === "customer"
          ? "khách hàng"
          : data.type === "supplier"
          ? "nhãn hàng"
          : "nhà phân phối";
      const newActivity = {
        id: Date.now(),
        activity: `Tạo mới ${typeLabel}: ${data.name}`,
        type: data.type.charAt(0).toUpperCase() + data.type.slice(1),
        time: "Vừa xong",
        status: "Active",
        link: "/users/overview",
        createdAt: now.toISOString().split("T")[0]
      };
      setActivities([newActivity, ...activities]);
      reset();
      setIsOpen(false);
    } catch (error) {
      console.error("Create user failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFilters = () => {
    setSearchQuery("");
    setTimeFilter("tháng này");
    setShowFilters(false);
  };

  return (
    <>
      <div className="p-4 sm:p-6 space-y-4 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-lg p-4 md:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-1">
                  Tổng quan Người dùng
                </h1>
                <p className="text-gray-600 text-sm">
                  Quản lý hoạt động người dùng
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleQuickAction("roles")}
                  className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl shadow-sm hover:shadow-md hover:from-purple-700 hover:to-purple-800 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                >
                  <UserGroupIcon className="w-4 h-4" />
                  Danh sách vai trò
                </button>
                <button
                  onClick={() => setIsOpen(true)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl shadow-sm hover:shadow-md hover:from-green-700 hover:to-green-800 transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                >
                  <PlusIcon className="w-4 h-4" />
                  Tạo mới
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="inline-flex items-center px-4 py-2 text-sm text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <FunnelIcon className="w-4 h-4 mr-1" />
                {showFilters ? "Ẩn" : "Lọc"}
                <ChevronDownIcon
                  className={`w-4 h-4 ml-1 transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Tìm kiếm..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {showFilters && (
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500">
                      Thời gian
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500"
                      value={timeFilter}
                      onChange={(e) => setTimeFilter(e.target.value)}
                    >
                      <option value="hôm nay">Hôm nay</option>
                      <option value="tuần này">Tuần này</option>
                      <option value="tháng này">Tháng này</option>
                      <option value="tất cả">Tất cả</option>
                    </select>
                  </div>
                </div>
                <div className="flex gap-2 justify-end">
                  <button
                    onClick={resetFilters}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                  >
                    Reset
                  </button>
                  <button
                    onClick={() => setShowFilters(false)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Áp dụng
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">
                Hoạt động gần đây ({filteredActivities.length})
              </h3>
              {filteredActivities.length > 0 && (
                <span className="text-sm text-gray-500">
                  {now.toLocaleDateString("vi-VN")}
                </span>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      Hoạt động
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      Loại
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      Thời gian
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                      Trạng thái
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredActivities.map((activity) => (
                    <tr key={activity.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-sm text-gray-900 max-w-md truncate">
                        {activity.activity}
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <div
                            className={`w-2 h-2 rounded-full ${
                              activity.type === "Khách hàng"
                                ? "bg-blue-500"
                                : activity.type === "NPP"
                                ? "bg-green-500"
                                : activity.type === "Nhãn hàng"
                                ? "bg-yellow-500"
                                : "bg-purple-500"
                            }`}
                          />
                          {activity.type}
                        </div>
                      </td>
                      <td className="px-4 py-2 text-sm text-gray-600">
                        {activity.time}
                      </td>
                      <td className="px-4 py-2">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                            activity.status
                          )}`}
                        >
                          {activity.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredActivities.length === 0 && (
              <div className="text-center py-8 bg-gray-50">
                <DocumentTextIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Không có dữ liệu
                </h3>
                <p className="text-gray-500 mb-4">Thử thay đổi bộ lọc.</p>
                <button
                  onClick={() => setIsOpen(true)}
                  className="px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-all duration-200 transform hover:scale-105"
                >
                  <PlusIcon className="w-4 h-4 inline mr-1" />
                  Tạo mới
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL FORM: Xịn đẹp, overlay mượt */}
      <Transition appear show={isOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50"
          onClose={() => setIsOpen(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/25 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-2xl transition-all">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-bold leading-6 text-gray-900 mb-4 flex items-center gap-2"
                  >
                    <PlusIcon className="w-5 h-5 text-green-600" />
                    Tạo người dùng mới
                  </Dialog.Title>
                  <CreateUserForm
                    onSubmit={handleCreateUser}
                    onCancel={() => setIsOpen(false)}
                    control={control}
                    errors={errors}
                    handleSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                    supplierBrands={supplierBrands}
                    distributorTypes={distributorTypes}
                    watch={watch}
                  />
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default UsersOverviewPage;
