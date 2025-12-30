import { useState } from "react";
import { ArrowLeft, Save, X, Users, Target, TrendingUp, Activity, AlertCircle, Info, Link2 } from "lucide-react";

export default function DepartmentGoalsForm({ onSubmit, onCancel, initialData }) {
  const isEdit = !!initialData;
  
  const departments = [
    "Nhân sự",
    "Công nghệ",
    "Hành Chính Nhân Sự",
    "Tài chính",
    "Marketing",
    "Vận hành",
  ];

  const strategies = [
    "Tự động hóa quy trình nội bộ",
    "Chuyển đổi số quy trình IT",
    "Tối ưu chi phí vận hành",
    "Cải thiện trải nghiệm khách hàng",
  ];

  const [formData, setFormData] = useState(initialData || {
    department: "",
    title: "",
    kpi: "",
    strategy: "",
    status: "Planned",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isDirty, setIsDirty] = useState(false);

  // Validation function
  const validateField = (name, value) => {
    switch (name) {
      case "department":
        if (!value) return "Vui lòng chọn phòng ban";
        return "";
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

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setIsDirty(true);
    
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors({ ...errors, [field]: error });
    }
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    const error = validateField(field, formData[field]);
    setErrors({ ...errors, [field]: error });
  };

  const validateForm = () => {
    const newErrors = {};
    const requiredFields = ["department", "title", "kpi"];
    
    requiredFields.forEach(field => {
      const error = validateField(field, formData[field]);
      if (error) newErrors[field] = error;
    });
    
    return newErrors;
  };

  const handleSave = () => {
    const newErrors = validateForm();
    
    setErrors(newErrors);
    setTouched({
      department: true,
      title: true,
      kpi: true,
    });

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
      setIsDirty(false);
    }
  };

  const handleCancel = () => {
    if (isDirty) {
      if (window.confirm("Bạn có thay đổi chưa lưu. Bạn có chắc muốn hủy?")) {
        onCancel();
      }
    } else {
      onCancel();
    }
  };

  const formIsValid = Object.keys(validateForm()).length === 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header Section */}
        <div className="mb-6">
          {/* Top Navigation */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
            <button
              onClick={handleCancel}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 rounded-lg shadow-sm hover:shadow transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại</span>
            </button>
            
            <div className="flex items-center text-xs text-slate-500">
              <span className="text-slate-400">Trang chủ</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-400">Mục tiêu phòng ban</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-700 font-medium">{isEdit ? "Chỉnh sửa" : "Thêm mới"}</span>
            </div>
          </div>
          
          {/* Page Title */}
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1.5">
                {isEdit ? "Chỉnh sửa mục tiêu phòng ban" : "Thêm mục tiêu phòng ban"}
              </h1>
              <p className="text-sm text-slate-600">
                Gắn mục tiêu định lượng giúp theo dõi tiến độ chiến lược
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-emerald-50 border border-emerald-100 rounded-lg">
              <Target className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-medium text-emerald-900">Mục tiêu phòng ban</span>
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
                {/* Department */}
                <div>
                  <label htmlFor="department" className="block text-sm font-medium text-slate-700 mb-2">
                    Phòng ban <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      id="department"
                      value={formData.department}
                      onChange={(e) => handleChange("department", e.target.value)}
                      onBlur={() => handleBlur("department")}
                      aria-invalid={errors.department && touched.department ? "true" : "false"}
                      aria-describedby={errors.department && touched.department ? "department-error" : "department-help"}
                      className={`w-full pl-10 pr-10 py-2.5 text-sm border rounded-lg text-slate-900 focus:outline-none focus:ring-2 transition-all appearance-none cursor-pointer ${
                        errors.department && touched.department
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    >
                      <option value="">-- Chọn phòng ban --</option>
                      {departments.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  {errors.department && touched.department && (
                    <div id="department-error" className="flex items-center gap-1.5 mt-2 text-red-600 text-xs" role="alert">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.department}</span>
                    </div>
                  )}
                  <p id="department-help" className="text-xs text-slate-500 mt-1.5">
                    Chọn phòng ban áp dụng mục tiêu này
                  </p>
                </div>

                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-slate-700 mb-2">
                    Tên mục tiêu <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Target className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="title"
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleChange("title", e.target.value)}
                      onBlur={() => handleBlur("title")}
                      placeholder="VD: Giảm thời gian xử lý hồ sơ tuyển dụng"
                      aria-invalid={errors.title && touched.title ? "true" : "false"}
                      aria-describedby={errors.title && touched.title ? "title-error" : "title-help"}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.title && touched.title
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    />
                  </div>
                  {errors.title && touched.title && (
                    <div id="title-error" className="flex items-center gap-1.5 mt-2 text-red-600 text-xs" role="alert">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.title}</span>
                    </div>
                  )}
                  <p id="title-help" className="text-xs text-slate-500 mt-1.5">
                    Mô tả ngắn gọn về mục tiêu cần đạt được
                  </p>
                </div>

                {/* KPI */}
                <div>
                  <label htmlFor="kpi" className="block text-sm font-medium text-slate-700 mb-2">
                    KPI / Target <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <TrendingUp className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      id="kpi"
                      type="text"
                      value={formData.kpi}
                      onChange={(e) => handleChange("kpi", e.target.value)}
                      onBlur={() => handleBlur("kpi")}
                      placeholder="VD: Giảm 20% hoặc Đạt 500 triệu doanh thu"
                      aria-invalid={errors.kpi && touched.kpi ? "true" : "false"}
                      aria-describedby={errors.kpi && touched.kpi ? "kpi-error" : "kpi-help"}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.kpi && touched.kpi
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    />
                  </div>
                  {errors.kpi && touched.kpi && (
                    <div id="kpi-error" className="flex items-center gap-1.5 mt-2 text-red-600 text-xs" role="alert">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.kpi}</span>
                    </div>
                  )}
                  <p id="kpi-help" className="text-xs text-slate-500 mt-1.5">
                    Chỉ số đo lường cụ thể và có thể đo đếm được
                  </p>
                </div>

                {/* Strategy & Status */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="strategy" className="block text-sm font-medium text-slate-700 mb-2">
                      Chiến lược liên quan
                    </label>
                    <div className="relative">
                      <Link2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <select
                        id="strategy"
                        value={formData.strategy}
                        onChange={(e) => handleChange("strategy", e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer"
                      >
                        <option value="">-- Chọn chiến lược --</option>
                        {strategies.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1.5">
                      Gắn với chiến lược tổng thể
                    </p>
                  </div>

                  <div>
                    <label htmlFor="status" className="block text-sm font-medium text-slate-700 mb-2">
                      Trạng thái
                    </label>
                    <div className="relative">
                      <Activity className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <select
                        id="status"
                        value={formData.status}
                        onChange={(e) => handleChange("status", e.target.value)}
                        className="w-full pl-10 pr-10 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer"
                      >
                        <option value="Planned">Kế hoạch</option>
                        <option value="In progress">Đang thực hiện</option>
                        <option value="Active">Đang hoạt động</option>
                        <option value="Completed">Hoàn thành</option>
                        <option value="Blocked">Bị chặn</option>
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
              </div>

              {/* Form Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 rounded-b-xl flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleSave}
                  disabled={!formIsValid}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-lg font-medium transition-all ${
                    !formIsValid
                      ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm hover:shadow"
                  }`}
                >
                  <Save className="w-4 h-4" />
                  {isEdit ? "Cập nhật mục tiêu" : "Lưu mục tiêu"}
                </button>
                <button
                  onClick={handleCancel}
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
            {(formData.department || formData.title) && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-gradient-to-r from-emerald-50 to-slate-50 border-b border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></div>
                    Xem trước
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  {formData.department && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Phòng ban</p>
                      <p className="text-sm text-slate-900 font-semibold">{formData.department}</p>
                    </div>
                  )}
                  {formData.title && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Tên mục tiêu</p>
                      <p className="text-sm text-slate-900 font-semibold line-clamp-2">{formData.title}</p>
                    </div>
                  )}
                  {formData.kpi && (
                    <div className="bg-emerald-50 rounded-lg p-3 border border-emerald-100">
                      <p className="text-xs text-emerald-600 mb-1 font-medium">KPI/Target</p>
                      <p className="text-sm text-emerald-900 font-bold">{formData.kpi}</p>
                    </div>
                  )}
                  {formData.strategy && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Chiến lược liên quan</p>
                      <p className="text-sm text-slate-700">{formData.strategy}</p>
                    </div>
                  )}
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-xs text-slate-500 mb-1.5 font-medium">Trạng thái</p>
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold ${
                      formData.status === "Completed" ? "bg-emerald-100 text-emerald-700" :
                      formData.status === "Active" || formData.status === "In progress" ? "bg-blue-100 text-blue-700" :
                      formData.status === "Blocked" ? "bg-red-100 text-red-700" :
                      "bg-slate-100 text-slate-700"
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        formData.status === "Completed" ? "bg-emerald-500" :
                        formData.status === "Active" || formData.status === "In progress" ? "bg-blue-500" :
                        formData.status === "Blocked" ? "bg-red-500" :
                        "bg-slate-500"
                      }`}></div>
                      {formData.status}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Info Card */}
            <div className="bg-gradient-to-br from-emerald-50 to-slate-50 border border-emerald-100 rounded-xl p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Info className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">Gợi ý</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Mục tiêu phòng ban nên SMART: Cụ thể, Đo lường được, Khả thi, Liên quan và Có thời hạn
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-emerald-600 rounded-full mt-1.5"></div>
                  <span>Mục tiêu phải có chỉ số đo lường rõ ràng</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-emerald-600 rounded-full mt-1.5"></div>
                  <span>Gắn với chiến lược tổng thể của công ty</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-emerald-600 rounded-full mt-1.5"></div>
                  <span>Theo dõi tiến độ định kỳ để đảm bảo đạt mục tiêu</span>
                </div>
              </div>
            </div>

            {/* Progress Reminder */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                <h4 className="text-sm font-semibold text-blue-900">Theo dõi tiến độ</h4>
              </div>
              <p className="text-xs text-blue-700 leading-relaxed">
                Sau khi tạo mục tiêu, nhớ cập nhật tiến độ thường xuyên để đảm bảo đạt được KPI đã đề ra.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}