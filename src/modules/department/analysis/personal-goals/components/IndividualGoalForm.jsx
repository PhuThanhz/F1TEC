import { useState } from "react";
import { Building2, Users, User, Target, TrendingUp, ArrowLeft, Save } from "lucide-react";

export default function IndividualGoalForm({ onSubmit, onCancel }) {
  const companies = ["Công ty A", "Công ty B"];
  const departmentsByCompany = {
    "Công ty A": ["Công nghệ", "Nhân sự", "Kinh doanh"],
    "Công ty B": ["Tài chính", "Marketing", "Hành chính"],
  };

  const [formData, setFormData] = useState({
    company: "",
    department: "",
    owner: "",
    name: "",
    status: "Planned",
  });

  const statusColors = {
    Planned: "bg-slate-100 text-slate-700 border-slate-200",
    "On track": "bg-emerald-50 text-emerald-700 border-emerald-200",
    Completed: "bg-blue-50 text-blue-700 border-blue-200",
    Blocked: "bg-red-50 text-red-700 border-red-200",
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "company") {
      setFormData((prev) => ({ ...prev, department: "" }));
    }
  };

  const handleSave = () => {
    if (!formData.company || !formData.department || !formData.owner || !formData.name) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Header với gradient và shadow */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl shadow-md">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                    Thêm Mục Tiêu Cá Nhân
                  </h1>
                  <p className="text-slate-500 mt-1 text-sm">
                    Thiết lập mục tiêu và gắn kết với tổ chức
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={onCancel}
                  className="flex items-center gap-2 px-5 py-2.5 border-2 border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 hover:border-slate-400 transition-all duration-200 font-medium shadow-sm"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Quay lại
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl transition-all duration-200 font-medium shadow-lg shadow-blue-200"
                >
                  <Save className="w-4 h-4" />
                  Lưu mục tiêu
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Form với card design hiện đại */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
            <h2 className="text-white font-semibold text-lg flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Thông Tin Mục Tiêu
            </h2>
          </div>

          <div className="p-8 space-y-6">
            {/* Công ty */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                Công ty
              </label>
              <select
                value={formData.company}
                onChange={(e) => handleChange("company", e.target.value)}
                className="w-full border-2 border-slate-200 rounded-xl p-3 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-slate-50 hover:bg-white font-medium text-slate-700"
              >
                <option value="">-- Chọn công ty --</option>
                {companies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Phòng ban */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                <Users className="w-4 h-4 text-blue-600" />
                Phòng ban
              </label>
              <select
                value={formData.department}
                onChange={(e) => handleChange("department", e.target.value)}
                disabled={!formData.company}
                className="w-full border-2 border-slate-200 rounded-xl p-3 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-slate-50 hover:bg-white disabled:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60 font-medium text-slate-700"
              >
                <option value="">-- Chọn phòng ban --</option>
                {(departmentsByCompany[formData.company] || []).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {!formData.company && (
                <p className="text-xs text-slate-400 mt-2 ml-1">
                  Vui lòng chọn công ty trước
                </p>
              )}
            </div>

            {/* Nhân sự */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                <User className="w-4 h-4 text-blue-600" />
                Nhân sự
              </label>
              <input
                type="text"
                value={formData.owner}
                onChange={(e) => handleChange("owner", e.target.value)}
                placeholder="VD: Nguyễn Văn A"
                className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-slate-50 hover:bg-white placeholder-slate-400 font-medium text-slate-700"
              />
            </div>

            {/* Tên mục tiêu */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                <Target className="w-4 h-4 text-blue-600" />
                Tên mục tiêu
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="VD: Hoàn thành OKR Q3"
                className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 bg-slate-50 hover:bg-white placeholder-slate-400 font-medium text-slate-700"
              />
            </div>

            {/* Trạng thái với visual indicator */}
            <div className="group">
              <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                Trạng thái
              </label>
              <div className="grid grid-cols-2 gap-3">
                {Object.keys(statusColors).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleChange("status", status)}
                    className={`px-4 py-3 rounded-xl border-2 font-semibold transition-all duration-200 ${
                      formData.status === status
                        ? statusColors[status] + " ring-4 ring-opacity-20"
                        : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer với subtle gradient */}
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-8 py-4 border-t border-slate-200">
            <p className="text-xs text-slate-500 text-center">
              💡 Mẹo: Hãy đặt mục tiêu SMART để đạt hiệu quả cao nhất
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}