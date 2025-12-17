import { useState } from "react";

export default function DepartmentMemberForm({ onSubmit, onCancel }) {
  const companies = ["Công ty A", "Công ty B"];
  const departmentsByCompany = {
    "Công ty A": ["Nhân sự", "Công nghệ", "Kinh doanh"],
    "Công ty B": ["Tài chính", "Marketing", "Hành chính"],
  };
  const roles = ["Manager", "Leader", "Staff", "Intern"];

  const [formData, setFormData] = useState({
    company: "",
    dept: "",
    name: "",
    role: "Staff",
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field === "company") {
      setFormData((prev) => ({ ...prev, dept: "" })); // reset phòng ban khi đổi công ty
    }
  };

  const handleSave = () => {
    if (!formData.company || !formData.dept || !formData.name) {
      alert("Vui lòng nhập đầy đủ thông tin nhân sự!");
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
            Thêm nhân sự phòng ban
          </h1>
          <p className="text-slate-500 mt-1">
            Chọn công ty, phòng ban và nhập thông tin nhân sự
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
            💾 Lưu nhân sự
          </button>
        </div>
      </header>

      <div className="rounded-xl border bg-white p-5 shadow-sm space-y-5">
        {/* Công ty */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            🏢 Công ty
          </label>
          <select
            value={formData.company}
            onChange={(e) => handleChange("company", e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-200"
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
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            🧩 Phòng ban
          </label>
          <select
            value={formData.dept}
            onChange={(e) => handleChange("dept", e.target.value)}
            disabled={!formData.company}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-200 disabled:bg-slate-100 disabled:cursor-not-allowed"
          >
            <option value="">-- Chọn phòng ban --</option>
            {(departmentsByCompany[formData.company] || []).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        {/* Tên nhân sự */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            👤 Họ và tên
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange("name", e.target.value)}
            placeholder="VD: Nguyễn Văn A"
            className="w-full rounded-lg border px-3 py-2 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Vai trò */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            🎯 Vai trò
          </label>
          <select
            value={formData.role}
            onChange={(e) => handleChange("role", e.target.value)}
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-200"
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
