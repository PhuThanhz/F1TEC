import { useState } from "react";
import { ArrowLeft, Save, X, Users, Target, TrendingUp, Plus, Trash2, Calendar, AlertCircle } from "lucide-react";

export default function DepartmentStrategyForm({ onSubmit, onCancel, initialData = null }) {
  const isEdit = !!initialData;

  const departments = [
    "Nhân sự",
    "Công nghệ",
    "Kinh doanh",
    "Hành Chính - Nhân Sự",
    "Marketing",
    "Vận hành",
  ];

  // Load initial data nếu đang edit
  const [formData, setFormData] = useState({
    department: initialData?.department || "",
    title: initialData?.title || "",           // Đổi thành title để khớp với trang danh sách
    deadline: initialData?.deadline || "",
    kpis: initialData?.kpis?.length > 0 ? initialData.kpis : [""],
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case "department":
        if (!value) return "Vui lòng chọn phòng ban";
        return "";
      case "title":
        if (!value.trim()) return "Tên chiến lược là bắt buộc";
        if (value.trim().length < 5) return "Tên chiến lược phải có ít nhất 5 ký tự";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    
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

  const handleKpiChange = (index, value) => {
    const newKpis = [...formData.kpis];
    newKpis[index] = value;
    setFormData({ ...formData, kpis: newKpis });
  };

  const addKpi = () => {
    setFormData({ ...formData, kpis: [...formData.kpis, ""] });
  };

  const removeKpi = (index) => {
    if (formData.kpis.length > 1) {
      const newKpis = formData.kpis.filter((_, i) => i !== index);
      setFormData({ ...formData, kpis: newKpis });
    }
  };

  const handleSave = () => {
    const newErrors = {};
    newErrors.department = validateField("department", formData.department);
    newErrors.title = validateField("title", formData.title);

    const hasValidKpi = formData.kpis.some(kpi => kpi.trim());
    if (!hasValidKpi) {
      newErrors.kpis = "Cần có ít nhất 1 mục tiêu KPI";
    }

    setErrors(newErrors);
    setTouched({
      department: true,
      title: true,
      kpis: true,
    });

    if (!newErrors.department && !newErrors.title && !newErrors.kpis) {
      const validKpis = formData.kpis.filter(kpi => kpi.trim());
      
      // Gửi dữ liệu đúng cấu trúc mà trang danh sách mong đợi
      onSubmit({
        department: formData.department,
        title: formData.title,              // Quan trọng: title thay vì strategyTitle
        deadline: formData.deadline,
        kpis: validKpis,
      });
    }
  };

  const hasErrors = errors.department || errors.title || errors.kpis;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onCancel}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>
          </div>
          
          <h1 className="text-2xl font-bold text-slate-900 mb-1">
            {isEdit ? "Chỉnh sửa chiến lược" : "Thêm chiến lược mới"}
          </h1>
          <p className="text-sm text-slate-600">
            Nhập thông tin chiến lược và các mục tiêu KPIs
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="p-6 space-y-6">
            {/* Strategy Info Section */}
            <div>
              <h2 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">
                Thông tin chiến lược
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Department */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Phòng ban <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      value={formData.department}
                      onChange={(e) => handleChange("department", e.target.value)}
                      onBlur={() => handleBlur("department")}
                      className={`w-full pl-10 pr-10 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all appearance-none cursor-pointer ${
                        errors.department && touched.department
                          ? "border-red-300 focus:ring-red-500/20"
                          : "border-slate-200 focus:ring-blue-500/20"
                      }`}
                    >
                      <option value="">-- Chọn phòng ban --</option>
                      {departments.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  {errors.department && touched.department && (
                    <div className="flex items-center gap-1.5 mt-1.5 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.department}</span>
                    </div>
                  )}
                </div>

                {/* Strategy Title */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tên chiến lược <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Target className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => handleChange("title", e.target.value)}
                      onBlur={() => handleBlur("title")}
                      placeholder="VD: Chuyển đổi số quy trình"
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg focus:outline-none focus:ring-2 transition-all ${
                        errors.title && touched.title
                          ? "border-red-300 focus:ring-red-500/20"
                          : "border-slate-200 focus:ring-blue-500/20"
                      }`}
                    />
                  </div>
                  {errors.title && touched.title && (
                    <div className="flex items-center gap-1.5 mt-1.5 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.title}</span>
                    </div>
                  )}
                </div>

                {/* Deadline */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Thời gian hoàn thành
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={formData.deadline}
                      onChange={(e) => handleChange("deadline", e.target.value)}
                      placeholder="VD: Q2 2025"
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* KPIs Section */}
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
                <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  Mục tiêu KPIs
                </h2>
                <button
                  onClick={addKpi}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Thêm KPI
                </button>
              </div>

              {errors.kpis && touched.kpis && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg mb-4 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.kpis}</span>
                </div>
              )}

              <div className="space-y-3">
                {formData.kpis.map((kpi, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-700 font-semibold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <input
                      type="text"
                      value={kpi}
                      onChange={(e) => handleKpiChange(index, e.target.value)}
                      placeholder={`VD: Giảm ${20 + index * 10}% thời gian xử lý`}
                      className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all"
                    />
                    {formData.kpis.length > 1 && (
                      <button
                        onClick={() => removeKpi(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Xóa KPI"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={addKpi}
                className="w-full mt-3 py-2.5 border-2 border-dashed border-slate-200 hover:border-blue-300 hover:bg-blue-50 rounded-lg text-slate-500 hover:text-blue-600 text-sm font-medium transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Thêm mục tiêu KPI
              </button>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex gap-3">
            <button
              onClick={handleSave}
              disabled={hasErrors && (touched.department || touched.title || touched.kpis)}
              className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm rounded-lg font-medium transition-all ${
                hasErrors && (touched.department || touched.title || touched.kpis)
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
            >
              <Save className="w-4 h-4" />
              {isEdit ? "Cập nhật" : "Lưu chiến lược"}
            </button>
            <button
              onClick={onCancel}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-all"
            >
              <X className="w-4 h-4" />
              Hủy bỏ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}