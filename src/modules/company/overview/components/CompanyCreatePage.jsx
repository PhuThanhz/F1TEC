import { useState } from "react";
import { Building2, Activity, ArrowLeft, Save, X, AlertCircle, Users } from "lucide-react";

export default function CompanyCreatePage({ onCancel, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    employees: "",
    status: "Hoạt động",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Tên công ty là bắt buộc";
        if (value.trim().length < 3) return "Tên công ty phải có ít nhất 3 ký tự";
        return "";
      case "employees":
        if (value === "") return "";
        if (isNaN(value) || Number(value) < 1) return "Số nhân viên phải là số dương";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;

    // Chỉ cho phép số ở trường employees
    if (name === "employees") {
      processedValue = value.replace(/\D/g, ""); // Chỉ giữ số
    }

    setForm({ ...form, [name]: processedValue });

    if (touched[name]) {
      const error = validateField(name, processedValue);
      setErrors({ ...errors, [name]: error });
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched({ ...touched, [name]: true });
    const error = validateField(name, value);
    setErrors({ ...errors, [name]: error });
  };

  const handleSubmit = () => {
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      employees: true,
      status: true,
    });

    // Chỉ kiểm tra lỗi tên công ty (bắt buộc), các trường khác có thể để trống hoặc mặc định
    if (!newErrors.name) {
      onSubmit({
        name: form.name.trim(),
        employees: form.employees ? Number(form.employees) : 0,
        status: form.status,
      });
    }
  };

  const hasCriticalError = errors.name && touched.name;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header Section */}
        <div className="mb-6">
          {/* Top Navigation */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
            <button
              onClick={onCancel}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg shadow-sm hover:shadow transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>

            <div className="flex items-center text-xs text-slate-500">
              <span className="text-slate-400">Trang chủ</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-400">Công ty</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-700 font-medium">Thêm mới</span>
            </div>
          </div>

          {/* Page Title */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1.5">
                Thêm công ty mới
              </h1>
              <p className="text-sm text-slate-600">
                Nhập thông tin công ty để thêm vào hệ thống quản lý
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-100 rounded-lg">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Quản lý công ty</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form - Left Side */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              {/* Form Header */}
              <div className="px-6 py-4 border-b border-slate-100">
                <h2 className="text-base font-semibold text-slate-900">Thông tin công ty</h2>
                <p className="text-xs text-slate-500 mt-0.5">Các trường đánh dấu (*) là bắt buộc</p>
              </div>

              {/* Form Content */}
              <div className="p-6 space-y-6">
                {/* Company Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tên công ty <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.name && touched.name
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                      placeholder="Nhập tên công ty đầy đủ"
                    />
                  </div>
                  {errors.name && touched.name && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-1.5">
                    VD: Công ty Cổ phần Công nghệ ABC, Công ty TNHH XYZ
                  </p>
                </div>

                {/* Employees */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Số lượng nhân viên
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="employees"
                      value={form.employees}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white ${
                        errors.employees && touched.employees ? "border-red-300" : "border-slate-200"
                      }`}
                      placeholder="VD: 150"
                    />
                  </div>
                  {errors.employees && touched.employees && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.employees}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-1.5">
                    Để trống nếu chưa có thông tin chính xác
                  </p>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Trạng thái hoạt động
                  </label>
                  <div className="relative">
                    <Activity className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer"
                    >
                      <option value="Hoạt động">Hoạt động</option>
                      <option value="Tạm ngưng">Tạm ngưng</option>
                      <option value="Đang mở rộng">Đang mở rộng</option>
                      <option value="Đang tái cấu trúc">Đang tái cấu trúc</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5">
                    Chọn trạng thái hoạt động hiện tại của công ty
                  </p>
                </div>
              </div>

              {/* Form Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 rounded-b-xl flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleSubmit}
                  disabled={hasCriticalError}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-lg font-medium transition-all ${
                    hasCriticalError
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow"
                  }`}
                >
                  <Save className="w-4 h-4" />
                  Lưu công ty
                </button>
                <button
                  onClick={onCancel}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-300 transition-all bg-white"
                >
                  <X className="w-4 h-4" />
                  Hủy bỏ
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar - Right Side */}
          <div className="lg:col-span-1 space-y-4">
            {/* Preview Card */}
            {form.name && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-slate-50 border-b border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Xem trước thẻ công ty
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-xs text-slate-500 mb-1 font-medium">Tên công ty</p>
                    <p className="text-sm text-slate-900 font-semibold line-clamp-2">{form.name}</p>
                  </div>

                  {form.employees && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Số nhân viên</p>
                      <p className="text-sm text-slate-900 font-semibold">
                        {Number(form.employees).toLocaleString()} người
                      </p>
                    </div>
                  )}

                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-xs text-slate-500 mb-1.5 font-medium">Trạng thái</p>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${
                      form.status === "Hoạt động" ? "bg-emerald-100 text-emerald-700" :
                      form.status === "Đang mở rộng" ? "bg-blue-100 text-blue-700" :
                      form.status === "Đang tái cấu trúc" ? "bg-amber-100 text-amber-700" :
                      "bg-slate-100 text-slate-700"
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        form.status === "Hoạt động" ? "bg-emerald-500" :
                        form.status === "Đang mở rộng" ? "bg-blue-500" :
                        form.status === "Đang tái cấu trúc" ? "bg-amber-500" :
                        "bg-slate-500"
                      }`}></div>
                      {form.status}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-xl p-4">
              <h3 className="text-xs font-semibold text-slate-700 mb-3 uppercase tracking-wide">Thống kê hệ thống</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">Tổng công ty</span>
                  <span className="font-semibold text-slate-900">24</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">Đang hoạt động</span>
                  <span className="font-semibold text-emerald-600">20</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">Tạm ngưng</span>
                  <span className="font-semibold text-slate-600">4</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}