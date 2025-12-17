import { useState } from "react";
import { Building2, Activity, ArrowLeft, Save, X, AlertCircle } from "lucide-react";

export default function CompanyCreatePage({ onCancel, onSubmit }) {
  const [form, setForm] = useState({
    name: "",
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
    Object.keys(form).forEach(key => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({
      name: true,
      status: true
    });

    if (Object.keys(newErrors).length === 0 || !newErrors.name) {
      onSubmit(form);
    }
  };

  const hasErrors = Object.values(errors).some(error => error);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <button
            onClick={onCancel}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 group transition-colors"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Quay lại danh sách</span>
          </button>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">
              Thêm công ty mới
            </h1>
          </div>
          <p className="text-slate-600 ml-12">
            Nhập thông tin công ty để thêm vào hệ thống
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-8">
          <div className="space-y-6">
            {/* Company Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Tên công ty <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Building2 className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full pl-11 pr-4 py-3.5 border rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                    errors.name && touched.name
                      ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                      : "border-slate-200 focus:ring-blue-500 focus:border-blue-500"
                  }`}
                  placeholder="VD: Công ty Cổ phần Công nghệ 1"
                />
              </div>
              {errors.name && touched.name && (
                <div className="flex items-center gap-1.5 mt-2 text-red-600 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  <span>{errors.name}</span>
                </div>
              )}
            </div>

            {/* Status */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Trạng thái
              </label>
              <div className="relative">
                <Activity className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full pl-11 pr-10 py-3.5 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all appearance-none bg-white cursor-pointer"
                >
                  <option value="Hoạt động">Hoạt động</option>
                  <option value="Tạm ngưng">Tạm ngưng</option>
                  <option value="Đang mở rộng">Đang mở rộng</option>
                  <option value="Đang tái cấu trúc">Đang tái cấu trúc</option>
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-900">
                <p className="font-semibold mb-1">Lưu ý khi tạo công ty mới:</p>
                <ul className="list-disc list-inside space-y-1 text-blue-800">
                  <li>Tên công ty phải đầy đủ và chính xác</li>
                  <li>Có thể cập nhật thông tin sau khi tạo</li>
                  <li>Sau khi tạo, bạn có thể thêm phòng ban và nhân sự</li>
                </ul>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleSubmit}
                disabled={hasErrors && touched.name}
                className={`flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium shadow-lg transition-all ${
                  hasErrors && touched.name
                    ? "bg-slate-300 text-slate-500 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40"
                }`}
              >
                <Save className="w-5 h-5" />
                Lưu công ty
              </button>
              <button
                onClick={onCancel}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-50 hover:border-slate-300 transition-all"
              >
                <X className="w-5 h-5" />
                Hủy bỏ
              </button>
            </div>
          </div>
        </div>

        {/* Preview Card */}
        {form.name && (
          <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-lg p-6">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
              Xem trước thông tin
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                <p className="text-xs text-slate-600 mb-1.5 font-medium">Tên công ty</p>
                <p className="text-sm text-slate-900 font-semibold">{form.name}</p>
              </div>
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                <p className="text-xs text-slate-600 mb-1.5 font-medium">Trạng thái</p>
                <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-semibold ${
                  form.status === "Hoạt động" ? "bg-emerald-100 text-emerald-700" :
                  form.status === "Đang mở rộng" ? "bg-blue-100 text-blue-700" :
                  form.status === "Đang tái cấu trúc" ? "bg-amber-100 text-amber-700" :
                  "bg-slate-100 text-slate-700"
                }`}>
                  {form.status}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}