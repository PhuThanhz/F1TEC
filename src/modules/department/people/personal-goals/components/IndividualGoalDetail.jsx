// components/IndividualGoalDetail.jsx
export default function IndividualGoalDetail({ goal, onBack }) {
  if (!goal) return null;

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-slate-800">
          Chi tiết mục tiêu cá nhân
        </h1>
        <button
          onClick={onBack}
          className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded-lg"
        >
          ← Quay lại
        </button>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <p><strong>Tên mục tiêu:</strong> {goal.name}</p>
        <p><strong>Nhân sự:</strong> {goal.owner}</p>
        <p><strong>Phòng ban:</strong> {goal.department}</p>
        <p><strong>Công ty:</strong> {goal.company}</p>
        <p>
          <strong>Trạng thái:</strong>{" "}
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${
              goal.status === "On track"
                ? "bg-green-100 text-green-700"
                : goal.status === "Planned"
                ? "bg-amber-100 text-amber-700"
                : goal.status === "Blocked"
                ? "bg-red-100 text-red-700"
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
