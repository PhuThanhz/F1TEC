import { useState } from "react";
import { 
  ArrowLeft, 
  Save, 
  X, 
  Building2, 
  Users, 
  UserCircle, 
  Hash, 
  AlertCircle, 
  Info 
} from "lucide-react";

export default function DepartmentForm({ companies = [], department: initialData, onSubmit, onCancel }) {
  const isEdit = !!initialData;

  const [form, setForm] = useState({
    code: initialData?.code || "",
    name: initialData?.name || "",
    companyId: initialData?.companyId || "", // Dùng companyId (number)
    head: initialData?.head || "",
    members: initialData?.members || 0,
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    switch (name) {
      case "code":
        if (!value.trim()) return "Mã phòng ban là bắt buộc";
        if (value.trim().length < 2) return "Mã phải có ít nhất 2 ký tự";
        return "";
      case "name":
        if (!value.trim()) return "Tên phòng ban là bắt buộc";
        if (value.trim().length < 3) return "Tên phải có ít nhất 3 ký tự";
        return "";
      case "companyId":
        if (!value) return "Vui lòng chọn công ty";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let processedValue = value;

    if (name === "members") {
      processedValue = value === "" ? 0 : Number(value);
    } else if (name === "companyId") {
      processedValue = value === "" ? "" : Number(value);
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

    let processedValue = value;
    if (name === "companyId") processedValue = value === "" ? "" : Number(value);

    const error = validateField(name, processedValue);
    setErrors({ ...errors, [name]: error });
  };

  const handleSubmit = () => {
    const newErrors = {};
    ["code", "name", "companyId"].forEach((key) => {
      const error = validateField(key, form[key]);
      if (error) newErrors[key] = error;
    });

    setErrors(newErrors);
    setTouched({ code: true, name: true, companyId: true });

    if (Object.keys(newErrors).length === 0) {
      onSubmit({
        ...form,
        members: Number(form.members) || 0,
      });
    }
  };

  const hasErrors = errors.code || errors.name || errors.companyId;

  // Lấy tên công ty để hiển thị trong preview
  const selectedCompanyName = companies.find(c => c.id === form.companyId)?.name || "";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header Section */}
        <div className="mb-6">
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
              <span className="text-slate-400">Phòng ban</span>
              <span className="mx-2 text-slate-300">/</span>
              <span className="text-slate-700 font-medium">{isEdit ? "Chỉnh sửa" : "Thêm mới"}</span>
            </div>
          </div>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1.5">
                {isEdit ? "Chỉnh sửa phòng ban" : "Thêm phòng ban mới"}
              </h1>
              <p className="text-sm text-slate-600">
                {isEdit ? "Cập nhật thông tin phòng ban" : "Tạo phòng ban mới và gán vào công ty"}
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-100 rounded-lg">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Quản lý phòng ban</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="px-6 py-4 border-b border-slate-100">
                <h2 className="text-base font-semibold text-slate-900">Thông tin phòng ban</h2>
                <p className="text-xs text-slate-500 mt-0.5">Các trường đánh dấu (*) là bắt buộc</p>
              </div>

              <div className="p-6 space-y-5">
                {/* Mã phòng ban */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Mã phòng ban <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Hash className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      name="code"
                      value={form.code}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-4 py-2.5 text-sm border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 transition-all ${
                        errors.code && touched.code
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                      placeholder="VD: HR, IT, SALE, MKT"
                    />
                  </div>
                  {errors.code && touched.code && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.code}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-1.5">Mã viết tắt để nhận diện phòng ban</p>
                </div>

                {/* Tên phòng ban */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Tên phòng ban <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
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
                      placeholder="VD: Phòng Nhân sự, Phòng Công nghệ"
                    />
                  </div>
                  {errors.name && touched.name && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.name}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-1.5">Tên đầy đủ của phòng ban</p>
                </div>

                {/* Công ty */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Thuộc công ty <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <select
                      name="companyId"
                      value={form.companyId}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={`w-full pl-10 pr-10 py-2.5 text-sm border rounded-lg text-slate-900 focus:outline-none focus:ring-2 transition-all appearance-none cursor-pointer ${
                        errors.companyId && touched.companyId
                          ? "border-red-300 focus:ring-red-500/20 focus:border-red-500 bg-red-50/30"
                          : "border-slate-200 focus:ring-blue-500/20 focus:border-blue-500 bg-white"
                      }`}
                    >
                      <option value="">-- Chọn công ty --</option>
                      {companies.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                      <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                  {errors.companyId && touched.companyId && (
                    <div className="flex items-center gap-1.5 mt-2 text-red-600 text-xs">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.companyId}</span>
                    </div>
                  )}
                  <p className="text-xs text-slate-500 mt-1.5">Phòng ban thuộc công ty nào</p>
                </div>

                {/* Trưởng phòng & Số lượng nhân sự */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Trưởng phòng</label>
                    <div className="relative">
                      <UserCircle className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        name="head"
                        value={form.head}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                        placeholder="VD: Nguyễn Văn A"
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-1.5">Người quản lý phòng ban</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Số lượng nhân sự</label>
                    <div className="relative">
                      <Users className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="number"
                        name="members"
                        value={form.members}
                        onChange={handleChange}
                        min="0"
                        className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                        placeholder="0"
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-1.5">Tổng số nhân viên hiện tại</p>
                  </div>
                </div>
              </div>

              {/* Footer buttons */}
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
                  {isEdit ? "Cập nhật phòng ban" : "Lưu phòng ban"}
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

          {/* Sidebar Preview + Info */}
          <div className="lg:col-span-1 space-y-4">
            {/* Preview Card */}
            {(form.code || form.name || form.companyId || form.head) && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-gradient-to-r from-blue-50 to-slate-50 border-b border-slate-100">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    Xem trước
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  {form.code && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Mã phòng ban</p>
                      <p className="text-sm text-slate-900 font-bold uppercase">{form.code}</p>
                    </div>
                  )}
                  {form.name && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Tên phòng ban</p>
                      <p className="text-sm text-slate-900 font-semibold line-clamp-2">{form.name}</p>
                    </div>
                  )}
                  {form.companyId && selectedCompanyName && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Thuộc công ty</p>
                      <p className="text-sm text-slate-700">{selectedCompanyName}</p>
                    </div>
                  )}
                  {form.head && (
                    <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Trưởng phòng</p>
                      <p className="text-sm text-slate-700">{form.head}</p>
                    </div>
                  )}
                  <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                    <p className="text-xs text-slate-500 mb-1 font-medium">Số lượng nhân sự</p>
                    <p className="text-lg text-slate-900 font-bold">{form.members || 0}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Info Card */}
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 border border-blue-100 rounded-xl p-5">
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Info className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">Lưu ý</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Phòng ban cần được gán vào một công ty cụ thể
                  </p>
                </div>
              </div>
              <div className="space-y-2 text-xs text-slate-600">
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Mã phòng ban nên ngắn gọn và dễ nhớ</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Tên phòng ban nên rõ ràng, mô tả chức năng</span>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-blue-600 rounded-full mt-1.5"></div>
                  <span>Có thể cập nhật số lượng nhân sự sau</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}