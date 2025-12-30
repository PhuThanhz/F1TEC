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
      setFormData((prev) => ({ ...prev, dept: "" }));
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 mb-1">
                Thêm nhân sự phòng ban
              </h1>
              <p className="text-sm text-gray-500">
                Chọn công ty, phòng ban và nhập thông tin nhân sự
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onCancel}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 font-medium transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition-colors"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="space-y-5">
            {/* Công ty */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Công ty <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.company}
                onChange={(e) => handleChange("company", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Chọn công ty</option>
                {companies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Phòng ban */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phòng ban <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.dept}
                onChange={(e) => handleChange("dept", e.target.value)}
                disabled={!formData.company}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
              >
                <option value="">Chọn phòng ban</option>
                {(departmentsByCompany[formData.company] || []).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Họ và tên */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Họ và tên <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Nhập họ và tên"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Vai trò */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vai trò <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2">
                {roles.map((r) => (
                  <label
                    key={r}
                    className={`flex-1 px-4 py-2 text-center border rounded-md cursor-pointer transition-colors ${
                      formData.role === r
                        ? "bg-blue-50 border-blue-500 text-blue-700"
                        : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={r}
                      checked={formData.role === r}
                      onChange={(e) => handleChange("role", e.target.value)}
                      className="hidden"
                    />
                    {r}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Các trường đánh dấu (<span className="text-red-500">*</span>) là bắt buộc
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}