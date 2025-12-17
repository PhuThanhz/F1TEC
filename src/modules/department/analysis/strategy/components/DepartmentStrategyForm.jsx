import { useState } from "react";

export default function DepartmentStrategyForm({ onSubmit, onCancel }) {
  const departments = [
    "Nhân sự",
    "Công nghệ",
    "Kinh doanh",
    "Tài chính",
    "Marketing",
    "Vận hành",
  ];

  const [formData, setFormData] = useState({
    department: "",
    title: "",
    kpi: "",
    owner: "",
    status: "Draft",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!formData.department || !formData.title) {
      alert("Vui lòng nhập đầy đủ thông tin chiến lược!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Thêm chiến lược phòng ban
          </h1>
          <p className="text-slate-500 mt-1">
            Nhập thông tin chiến lược cụ thể cho phòng ban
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
            💾 Lưu chiến lược
          </button>
        </div>
      </header>

      <div className="rounded-xl border bg-white p-5 shadow-sm space-y-5">
        {/* Chọn phòng ban */}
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

        {/* Tên chiến lược */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            🎯 Tên chiến lược
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange("title", e.target.value)}
            placeholder="VD: Tối ưu quy trình nội bộ"
            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* KPI / Mục tiêu */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            📈 KPI / Mục tiêu định lượng
          </label>
          <input
            type="text"
            value={formData.kpi}
            onChange={(e) => handleChange("kpi", e.target.value)}
            placeholder="VD: Giảm 30% thời gian phê duyệt hồ sơ"
            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Người phụ trách */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            👤 Người phụ trách
          </label>
          <input
            type="text"
            value={formData.owner}
            onChange={(e) => handleChange("owner", e.target.value)}
            placeholder="VD: Trưởng phòng IT"
            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Trạng thái */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            ⚙️ Trạng thái
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-200"
          >
            <option>Draft</option>
            <option>In progress</option>
            <option>Active</option>
            <option>Paused</option>
            <option>Completed</option>
          </select>
        </div>
      </div>
    </div>
  );
}
