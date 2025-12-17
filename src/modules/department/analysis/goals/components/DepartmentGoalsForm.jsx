import { useState } from "react";

export default function DepartmentGoalsForm({ onSubmit, onCancel }) {
  const departments = [
    "Nhân sự",
    "Công nghệ",
    "Kinh doanh",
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

  const [formData, setFormData] = useState({
    department: "",
    title: "",
    kpi: "",
    strategy: "",
    status: "Planned",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!formData.department || !formData.title) {
      alert("Vui lòng nhập đầy đủ thông tin mục tiêu!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Thêm mục tiêu phòng ban
          </h1>
          <p className="text-slate-500 mt-1">
            Gắn mục tiêu định lượng giúp theo dõi tiến độ chiến lược
          </p>
        </div>
        <div className="space-x-2">
          <button
            onClick={onCancel}
            className="border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-100"
          >
            ← Quay lại
          </button>
          <button
            onClick={handleSave}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            💾 Lưu mục tiêu
          </button>
        </div>
      </header>

      {/* Form content */}
      <div className="rounded-xl border bg-white p-5 shadow-sm space-y-5">
        {/* Phòng ban */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            🧩 Phòng ban
          </label>
          <select
            value={formData.department}
            onChange={(e) => handleChange("department", e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">-- Chọn phòng ban --</option>
            {departments.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Tên mục tiêu */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            🎯 Tên mục tiêu
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="VD: Giảm thời gian xử lý hồ sơ tuyển dụng"
            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* KPI */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            📊 KPI / Target
          </label>
          <input
            type="text"
            value={formData.kpi}
            onChange={(e) => handleChange("kpi", e.target.value)}
            placeholder="VD: Giảm 20%"
            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Chiến lược liên quan */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            ⚙️ Chiến lược liên quan
          </label>
          <select
            value={formData.strategy}
            onChange={(e) => handleChange("strategy", e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-200"
          >
            <option value="">-- Chọn chiến lược liên quan --</option>
            {strategies.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Trạng thái */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            📅 Trạng thái
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-200"
          >
            <option>Planned</option>
            <option>In progress</option>
            <option>Active</option>
            <option>Completed</option>
            <option>Blocked</option>
          </select>
        </div>
      </div>
    </div>
  );
}
