import { useState } from "react";

export default function DepartmentForm({ companies, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    code: "",
    name: "",
    head: "",
    members: 0,
    company: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.company)
      return alert("Vui lòng nhập đầy đủ thông tin và chọn công ty!");
    onSubmit(form);
  };

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">Thêm phòng ban</h1>
        <p className="text-slate-500 mt-1">Tạo phòng ban mới và gán vào công ty</p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="bg-white border rounded-xl shadow-sm p-6 space-y-4 max-w-2xl"
      >
        <div>
          <label className="block text-sm font-medium text-slate-700">Mã phòng ban</label>
          <input
            type="text"
            name="code"
            value={form.code}
            onChange={handleChange}
            placeholder="VD: HR, IT, SALE"
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Tên phòng ban</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="VD: Phòng Nhân sự"
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Thuộc công ty</label>
          <select
            name="company"
            value={form.company}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          >
            <option value="">-- Chọn công ty --</option>
            {companies.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Trưởng phòng</label>
          <input
            type="text"
            name="head"
            value={form.head}
            onChange={handleChange}
            placeholder="VD: Nguyễn Văn A"
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700">Số lượng nhân sự</label>
          <input
            type="number"
            name="members"
            value={form.members}
            onChange={handleChange}
            min="0"
            className="mt-1 w-full border rounded-lg p-2 text-sm focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Lưu phòng ban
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
