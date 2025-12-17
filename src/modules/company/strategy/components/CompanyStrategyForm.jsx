import { useState } from "react";
import { 
  ArrowLeft,
  Save,
  Building2,
  UserCircle,
  Calendar,
  Target,
  DollarSign,
  FileText,
  AlertCircle
} from "lucide-react";

export default function CompanyStrategyForm({ strategy, onSubmit, onCancel }) {
  const isEdit = !!strategy;
  
  const [form, setForm] = useState({
    title: strategy?.title || "",
    description: strategy?.description || "",
    owner: strategy?.owner || "",
    status: strategy?.status || "Draft",
    priority: strategy?.priority || "Medium",
    startDate: strategy?.startDate || "",
    endDate: strategy?.endDate || "",
    budget: strategy?.budget || "",
    kpi: strategy?.kpi || "",
    departments: strategy?.departments || [],
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleDepartmentsChange = (e) => {
    const options = Array.from(e.target.selectedOptions, option => option.value);
    setForm({ ...form, departments: options });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.title.trim()) {
      newErrors.title = "Vui lòng nhập tên chiến lược";
    }
    
    if (!form.description.trim()) {
      newErrors.description = "Vui lòng nhập mô tả chiến lược";
    }
    
    if (!form.owner.trim()) {
      newErrors.owner = "Vui lòng nhập người phụ trách";
    }
    
    if (!form.startDate) {
      newErrors.startDate = "Vui lòng chọn ngày bắt đầu";
    }
    
    if (!form.endDate) {
      newErrors.endDate = "Vui lòng chọn ngày kết thúc";
    }
    
    if (form.startDate && form.endDate && form.startDate > form.endDate) {
      newErrors.endDate = "Ngày kết thúc phải sau ngày bắt đầu";
    }
    
    if (!form.kpi.trim()) {
      newErrors.kpi = "Vui lòng nhập KPI đo lường";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    onSubmit(form);
  };

  const availableDepartments = [
    "Nhân sự",
    "Công nghệ",
    "Kinh doanh",
    "Marketing",
    "Tài chính",
    "Vận hành",
    "R&D"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
              <Building2 className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">
              {isEdit ? "Chỉnh sửa chiến lược" : "Thêm chiến lược công ty"}
            </h1>
          </div>
          <p className="text-slate-600 ml-12">
            {isEdit ? "Cập nhật thông tin chiến lược" : "Nhập thông tin chi tiết cho chiến lược mới"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Thông tin cơ bản
            </h2>
            
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Tên chiến lược <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="VD: Mở rộng thị trường châu Á - Thái Bình Dương"
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.title ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  }`}
                />
                {errors.title && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Mô tả chiến lược <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Mô tả chi tiết về chiến lược, mục tiêu và phạm vi thực hiện..."
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                    errors.description ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.description}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <div className="flex items-center gap-2">
                      <UserCircle className="w-4 h-4 text-blue-600" />
                      Người phụ trách <span className="text-red-500">*</span>
                    </div>
                  </label>
                  <input
                    type="text"
                    name="owner"
                    value={form.owner}
                    onChange={handleChange}
                    placeholder="VD: Ban điều hành / CEO"
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.owner ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.owner && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.owner}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-blue-600" />
                      KPI đo lường <span className="text-red-500">*</span>
                    </div>
                  </label>
                  <input
                    type="text"
                    name="kpi"
                    value={form.kpi}
                    onChange={handleChange}
                    placeholder="VD: Tăng 30% doanh thu thị trường mới"
                    className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.kpi ? 'border-red-300 bg-red-50' : 'border-slate-200'
                    }`}
                  />
                  {errors.kpi && (
                    <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {errors.kpi}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Timeline & Budget */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" />
              Timeline & Ngân sách
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Ngày bắt đầu <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.startDate ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  }`}
                />
                {errors.startDate && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.startDate}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Ngày kết thúc <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={form.endDate}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.endDate ? 'border-red-300 bg-red-50' : 'border-slate-200'
                  }`}
                />
                {errors.endDate && (
                  <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {errors.endDate}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-blue-600" />
                    Ngân sách (VNĐ)
                  </div>
                </label>
                <input
                  type="text"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  placeholder="VD: 10,000,000,000"
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Status & Priority */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 mb-5">Trạng thái & Ưu tiên</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Trạng thái
                </label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Draft">Bản nháp</option>
                  <option value="Planning">Đang lên kế hoạch</option>
                  <option value="Active">Đang triển khai</option>
                  <option value="On hold">Tạm dừng</option>
                  <option value="Completed">Hoàn thành</option>
                  <option value="Cancelled">Đã hủy</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Mức độ ưu tiên
                </label>
                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Low">Thấp</option>
                  <option value="Medium">Trung bình</option>
                  <option value="High">Cao</option>
                  <option value="Critical">Rất cao</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phòng ban liên quan
                </label>
                <select
                  multiple
                  value={form.departments}
                  onChange={handleDepartmentsChange}
                  className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  size="3"
                >
                  {availableDepartments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">Giữ Ctrl/Cmd để chọn nhiều</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Hủy bỏ
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Save className="w-5 h-5" />
              {isEdit ? "Cập nhật chiến lược" : "Lưu chiến lược"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}