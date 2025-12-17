import { useState } from "react";

export default function CompanyGoalsForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    kpi: "",
    strategy: "",
    status: "Planned",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Vui lòng nhập tên mục tiêu!");
    onSubmit(form);
  };

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Thêm mục tiêu công ty</h1>
        <p className="text-slate-500 mt-1">Nhập thông tin mục tiêu mới của công ty</p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-xl shadow-sm p-6 space-y-4 max-w-2xl"
      >
        <div>
          <label className="block text-sm font-medium text-slate-700">
            Tên mục tiêu
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="VD: Tăng doanh thu quý 1"
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            KPI / Target
          </label>
          <input
            type="text"
            name="kpi"
            value={form.kpi}
            onChange={handleChange}
            placeholder="VD: Tăng 20% doanh thu"
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Chiến lược liên quan
          </label>
          <input
            type="text"
            name="strategy"
            value={form.strategy}
            onChange={handleChange}
            placeholder="VD: Mở rộng thị trường quốc tế"
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">
            Trạng thái
          </label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          >
            <option>Planned</option>
            <option>In progress</option>
            <option>Done</option>
            <option>Blocked</option>
          </select>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Lưu mục tiêu
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="border border-slate-300 px-4 py-2 rounded-lg text-slate-700 hover:bg-slate-50"
          >
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
}
