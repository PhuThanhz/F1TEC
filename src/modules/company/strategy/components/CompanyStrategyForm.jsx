import { useState, useEffect } from "react"; // Thêm useEffect
import { 
  ArrowLeft,
  Save,
  X,
  Building2,
  UserCircle,
  Calendar,
  Target,
  DollarSign,
  FileText,
  AlertCircle,
  Activity,
  Flag
} from "lucide-react";

const LOCAL_STORAGE_KEY = "company_strategy_draft";

export default function CompanyStrategyForm({ strategy, onSubmit, onCancel }) {
  const isEdit = !!strategy;

  const initialForm = {
    title: strategy?.title || "",
    description: strategy?.description || "",
    owner: strategy?.owner || "",
    status: strategy?.status || "Draft",
    priority: strategy?.priority || "Medium",
    startDate: strategy?.startDate || "",
    endDate: strategy?.endDate || "",
    budget: strategy?.budget || "",
    kpi: strategy?.kpi || "",
  };

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Load draft từ localStorage khi thêm mới (không phải edit)
  useEffect(() => {
    if (!isEdit) {
      const draft = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (draft) {
        try {
          const parsed = JSON.parse(draft);
          setForm({ ...initialForm, ...parsed });
        } catch (e) {
          console.warn("Không load được draft chiến lược");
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
        if (!value.trim()) return "Vui lòng nhập tên chiến lược";
        if (value.trim().length < 5) return "Tên chiến lược phải có ít nhất 5 ký tự";
        return "";
      case "description":
        if (!value.trim()) return "Vui lòng nhập mô tả chiến lược";
        return "";
      case "owner":
        if (!value.trim()) return "Vui lòng nhập người phụ trách";
        return "";
      case "startDate":
        if (!value) return "Vui lòng chọn ngày bắt đầu";
        return "";
      case "endDate":
        if (!value) return "Vui lòng chọn ngày kết thúc";
        if (form.startDate && value && form.startDate > value) {
          return "Ngày kết thúc phải sau ngày bắt đầu";
        }
        return "";
      case "kpi":
        if (!value.trim()) return "Vui lòng nhập KPI đo lường";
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
    const fieldsToValidate = ["title", "description", "owner", "startDate", "endDate", "kpi"];
    fieldsToValidate.forEach(key => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({
      title: true,
      description: true,
      owner: true,
      startDate: true,
      endDate: true,
      kpi: true,
    });

    const hasRequiredErrors = Object.values(newErrors).some(err => err);

    if (!hasRequiredErrors) {
      // Xóa draft khi lưu thành công (dù thêm mới hay chỉnh sửa)
      if (!isEdit) {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
      onSubmit(form);
    }
  };

  const hasErrors = errors.title || errors.description || errors.owner ||
                    errors.startDate || errors.endDate || errors.kpi;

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
              <span className="text-slate-400">Chiến lược công ty</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-700 font-medium">{isEdit ? "Chỉnh sửa" : "Thêm mới"}</span>
            </div>
          </div>

          {/* Page Title */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1.5">
                {isEdit ? "Chỉnh sửa chiến lược" : "Thêm chiến lược công ty"}
              </h1>
              <p className="text-sm text-slate-600">
                {isEdit ? "Cập nhật thông tin chiến lược" : "Nhập thông tin chi tiết cho chiến lược mới"}
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-100 rounded-lg">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Quản lý chiến lược</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {/* Basic Information */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                Thông tin cơ bản
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Các trường đánh dấu (*) là bắt buộc</p>
            </div>

            <div className="p-6 space-y-5">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Tên chiến lược <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Target className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="VD: Mở rộng thị trường châu Á - Thái Bình Dương"
                    className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                      errors.title && touched.title
                        ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                        : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                    }`}
                  />
                </div>
                {errors.title && touched.title && (
                  <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.title}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Mô tả chiến lược <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows="4"
                  placeholder="Mô tả chi tiết về chiến lược, mục tiêu và phạm vi thực hiện..."
                  className={`w-full px-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all resize-none ${
                    errors.description && touched.description
                      ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                      : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                  }`}
                />
                {errors.description && touched.description && (
                  <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.description}</span>
                  </div>
                )}
              </div>

              {/* Owner & KPI */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Người phụ trách <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <UserCircle className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="owner"
                      value={form.owner}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="VD: Ban điều hành / CEO"
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.owner && touched.owner
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    />
                  </div>
                  {errors.owner && touched.owner && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.owner}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    KPI đo lường <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Target className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="kpi"
                      value={form.kpi}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="VD: Tăng 30% doanh thu thị trường mới"
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.kpi && touched.kpi
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    />
                  </div>
                  {errors.kpi && touched.kpi && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.kpi}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline & Budget */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-600" />
                Timeline & Ngân sách
              </h2>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Ngày bắt đầu <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                        errors.startDate && touched.startDate
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    />
                  </div>
                  {errors.startDate && touched.startDate && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.startDate}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Ngày kết thúc <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      type="date"
                      name="endDate"
                      value={form.endDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 focus:outline-none focus:ring-2 transition-all ${
                        errors.endDate && touched.endDate
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    />
                  </div>
                  {errors.endDate && touched.endDate && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.endDate}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Ngân sách (VNĐ)
                  </label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      placeholder="VD: 10,000,000,000"
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Status & Priority */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="px-6 py-4 border-b border-slate-100">
              <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                Trạng thái & Ưu tiên
              </h2>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
                      <option value="Draft">Bản nháp</option>
                      <option value="Planning">Đang lên kế hoạch</option>
                      <option value="Active">Đang triển khai</option>
                      <option value="On hold">Tạm dừng</option>
                      <option value="Completed">Hoàn thành</option>
                      <option value="Cancelled">Đã hủy</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Mức độ ưu tiên
                  </label>
                  <div className="relative">
                    <Flag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      name="priority"
                      value={form.priority}
                      onChange={handleChange}
                      className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer"
                    >
                      <option value="Low">Thấp</option>
                      <option value="Medium">Trung bình</option>
                      <option value="High">Cao</option>
                      <option value="Critical">Rất cao</option>
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Footer */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
            <div className="px-6 py-4 flex flex-col sm:flex-row gap-3">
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
                {isEdit ? "Cập nhật chiến lược" : "Lưu chiến lược"}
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
      </div>
    </div>
  );
}