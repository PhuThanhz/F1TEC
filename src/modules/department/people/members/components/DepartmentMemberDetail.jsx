// components/DepartmentMemberDetail.jsx
export default function DepartmentMemberDetail({ member, onBack }) {
  if (!member) return null;

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          Chi tiết nhân sự
        </h1>
        <button
          onClick={onBack}
          className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg"
        >
          ← Quay lại
        </button>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <p><strong>Họ và tên:</strong> {member.name}</p>
        <p><strong>Công ty:</strong> {member.company}</p>
        <p><strong>Phòng ban:</strong> {member.dept}</p>
        <p><strong>Vai trò:</strong> {member.role}</p>
      </section>
    </div>
  );
}
