// components/IndividualGoalDetail.jsx
export default function IndividualGoalDetail({ goal, onBack }) {
  if (!goal) return null;

  const statusStyle = {
    "On track": "bg-green-100 text-green-700 border-green-200",
    Planned: "bg-amber-100 text-amber-700 border-amber-200",
    Blocked: "bg-red-100 text-red-700 border-red-200",
    Default: "bg-slate-100 text-slate-700 border-slate-200",
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Chi tiết mục tiêu cá nhân
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Thông tin tổng quan về mục tiêu
          </p>
        </div>

        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-lg bg-white border px-4 py-2 text-slate-700 hover:bg-slate-100 transition"
        >
          ← Quay lại
        </button>
      </header>

      {/* Main card */}
      <section className="bg-white rounded-2xl border shadow-sm p-6 space-y-6">
        {/* Goal name & status */}
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-semibold text-slate-800">
            {goal.name}
          </h2>

          <span
            className={`px-3 py-1 rounded-full text-xs font-medium border ${
              statusStyle[goal.status] || statusStyle.Default
            }`}
          >
            {goal.status}
          </span>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InfoItem label="Nhân sự" value={goal.owner} />
          <InfoItem label="Phòng ban" value={goal.department} />
          <InfoItem label="Công ty" value={goal.company} />
        </div>
      </section>
    </div>
  );
}

function InfoItem({ label, value }) {
  return (
    <div className="rounded-xl border bg-slate-50 px-4 py-3">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-sm font-medium text-slate-800">{value}</p>
    </div>
  );
}
