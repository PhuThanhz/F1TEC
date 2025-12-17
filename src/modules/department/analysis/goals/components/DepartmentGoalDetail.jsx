// components/DepartmentGoalDetail.jsx
export default function DepartmentGoalDetail({ goal, onBack }) {
  if (!goal) return null;

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50 space-y-6">
      <header className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Chi tiết mục tiêu phòng ban
          </h1>
          <p className="text-slate-500 mt-1">
            Thông tin cụ thể về mục tiêu đã chọn
          </p>
        </div>
        <button
          onClick={onBack}
          className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg"
        >
          ← Quay lại
        </button>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <p><strong>Phòng ban:</strong> {goal.department}</p>
        <p><strong>Tên mục tiêu:</strong> {goal.title}</p>
        <p><strong>KPI / Target:</strong> {goal.kpi}</p>
        <p><strong>Chiến lược liên quan:</strong> {goal.strategy}</p>
        <p>
          <strong>Trạng thái:</strong>{" "}
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              goal.status === "Active"
                ? "bg-green-100 text-green-700"
                : goal.status === "In progress"
                ? "bg-blue-100 text-blue-700"
                : goal.status === "Planned"
                ? "bg-amber-100 text-amber-700"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {goal.status}
          </span>
        </p>
      </section>
    </div>
  );
}
