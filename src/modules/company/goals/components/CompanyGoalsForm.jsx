import { useState, useEffect } from "react"; // Thêm useEffect
import { ArrowLeft, Save, X, Target, TrendingUp, Award, Activity, AlertCircle, Info } from "lucide-react";

const LOCAL_STORAGE_KEY = "company_goal_draft";

export default function CompanyGoalsForm({ onSubmit, onCancel, initialData }) {
  const isEdit = !!initialData;

  const defaultForm = {
    title: initialData?.title || "",
    kpi: initialData?.kpi || "",
    strategy: initialData?.strategy || "",
    status: initialData?.status || "In progress",
  };

  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Load draft từ localStorage khi thêm mới (không phải edit)
  useEffect(() => {
    if (!isEdit) {
      const draft = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (draft) {
        try {
          const parsed = JSON.parse(draft);
          setForm({ ...defaultForm, ...parsed });
        } catch (e) {
          console.warn("Không load được draft mục tiêu");
        }
      }
    }
  }, [isEdit]);

  // Lưu draft tự động khi form thay đổi (chỉ khi thêm mới)
  useEffect(() => {
    if (!isEdit) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(form));
    }
  }, [form, isEdit]);

  const validateField = (name, value) => {
    switch (name) {
      case "title":
        if (!value.trim()) return "Tên mục tiêu là bắt buộc";
        if (value.trim().length < 5) return "Tên mục tiêu phải có ít nhất 5 ký tự";
        return "";
      case "kpi":
        if (!value.trim()) return "KPI/Target là bắt buộc";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (touched[name]) {
      const error = validateField(name, value);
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
    const requiredFields = ["title", "kpi"];
    requiredFields.forEach(key => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({
      title: true,
      kpi: true,
      strategy: true,
      status: true,
    });

    const hasRequiredErrors = newErrors.title || newErrors.kpi;

    if (!hasRequiredErrors) {
      // Xóa draft khi lưu thành công (dù thêm mới hay chỉnh sửa)
      if (!isEdit) {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
      onSubmit(form);
    }
  };

  const hasErrors = errors.title || errors.kpi;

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
              <span className="text-slate-400">Mục tiêu công ty</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-700 font-medium">{isEdit ? "Chỉnh sửa" : "Thêm mới"}</span>
            </div>
          </div>

          {/* Page Title */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1.5">
                {isEdit ? "Chỉnh sửa mục tiêu" : "Thêm mục tiêu công ty"}
              </h1>
              <p className="text-sm text-slate-600">
                Nhập thông tin mục tiêu của công ty để quản lý hiệu quả
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-100 rounded-lg">
              <Award className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Quản lý mục tiêu</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form - Left Side */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              {/* Form Header */}
              <div className="px-6 py-4 border-b border-slate-100">
                <h2 className="text-base font-semibold text-slate-900">Thông tin mục tiêu</h2>
                <p className="text-xs text-slate-500 mt-0.5">Các trường đánh dấu (*) là bắt buộc</p>
              </div>

              {/* Form Content */}
              <div className="p-6 space-y-5">
                {/* Goal Title */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tên mục tiêu <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Target className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.title && touched.title
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                      placeholder="VD: Tăng doanh thu quý 1, Mở rộng thị trường..."
                    />
                  </div>
                  {errors.title && touched.title && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.title}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-1.5">
                    Mô tả ngắn gọn về mục tiêu cần đạt được
                  </p>
                </div>

                {/* KPI */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    KPI / Target <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <TrendingUp className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="kpi"
                      value={form.kpi}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.kpi && touched.kpi
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                      placeholder="VD: Tăng 20% doanh thu, Giảm 15% chi phí..."
                    />
                  </div>
                  {errors.kpi && touched.kpi && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.kpi}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-1.5">
                    Chỉ số đo lường cụ thể để đánh giá thành công
                  </p>
                </div>

                {/* Strategy */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Chiến lược liên quan
                  </label>
                  <div className="relative">
                    <Award className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="strategy"
                      value={form.strategy}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                      placeholder="VD: Mở rộng thị trường quốc tế..."
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5">
                    Chiến lược mà mục tiêu này hỗ trợ
                  </p>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Trạng thái
                  </label>
                  <div className="relative">
                    <Activity className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      name="status"
                      value={form.status}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer"
                    >
                      <option value="Not started">Not started</option>
                      <option value="In progress">In progress</option>
                      <option value="Done">Done</option>
                      <option value="Blocked">Blocked</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5">
                    Trạng thái hiện tại của mục tiêu
                  </p>
                </div>
              </div>

              {/* Form Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 rounded-b-xl flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleSubmit}
                  disabled={hasErrors}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-lg font-medium transition-all ${
                    hasErrors
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700 text-white shadow-sm hover:shadow"
                  }`}
                >
                  <Save className="w-4 h-4" />
                  {isEdit ? "Cập nhật mục tiêu" : "Lưu mục tiêu"}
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
            {(form.title || form.kpi) && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-slate-50 border-b border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Xem trước
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  {form.title && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Tên mục tiêu</p>
                      <p className="text-sm text-slate-900 font-semibold line-clamp-2">{form.title}</p>
                    </div>
                  )}
                  {form.kpi && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">KPI/Target</p>
                      <p className="text-sm text-slate-900 font-semibold">{form.kpi}</p>
                    </div>
                  )}
                  {form.strategy && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Chiến lược</p>
                      <p className="text-sm text-slate-700">{form.strategy}</p>
                    </div>
                  )}
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-xs text-slate-500 mb-1.5 font-medium">Trạng thái</p>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${
                      form.status === "Done" ? "bg-emerald-100 text-emerald-700" :
                      form.status === "In progress" ? "bg-blue-100 text-blue-700" :
                      form.status === "Blocked" ? "bg-red-100 text-red-700" :
                      "bg-slate-100 text-slate-700"
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        form.status === "Done" ? "bg-emerald-500" :
                        form.status === "In progress" ? "bg-blue-500" :
                        form.status === "Blocked" ? "bg-red-500" :
                        "bg-slate-500"
                      }`}></div>
                      {form.status}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Help Card */}
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 border border-blue-100 rounded-xl p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Info className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">Gợi ý</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Mục tiêu nên rõ ràng, đo lường được và có thời hạn cụ thể (SMART)
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Specific - Cụ thể rõ ràng</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Measurable - Đo lường được</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Achievable - Có thể đạt được</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Relevant - Liên quan đến mục tiêu lớn</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Time-bound - Có thời hạn</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}