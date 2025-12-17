// components/DepartmentDetail.jsx
export default function DepartmentDetail({ department, onBack }) {
  if (!department) return null;

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          Chi tiết phòng ban
        </h1>
        <button
          onClick={onBack}
          className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg"
        >
          ← Quay lại
        </button>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <p>
          <strong>Mã phòng ban:</strong> {department.code}
        </p>
        <p>
          <strong>Tên phòng ban:</strong> {department.name}
        </p>
        <p>
          <strong>Thuộc công ty:</strong> {department.company}
        </p>
        <p>
          <strong>Trưởng phòng:</strong> {department.head}
        </p>
        <p>
          <strong>Số lượng nhân sự:</strong> {department.members}
        </p>
      </section>
    </div>
  );
}
