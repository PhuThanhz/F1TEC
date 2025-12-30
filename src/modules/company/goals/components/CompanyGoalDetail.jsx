// components/CompanyGoalDetail.jsx
import { ArrowLeft, Target, TrendingUp, Award, Activity } from "lucide-react";

export default function CompanyGoalDetail({ goal, onBack }) {
  if (!goal) return null;

  // Màu trạng thái
  const statusConfig = {
    "Done": { bg: "bg-emerald-100", text: "text-emerald-700", dot: "bg-emerald-500", label: "Hoàn thành" },
    "In progress": { bg: "bg-blue-100", text: "text-blue-700", dot: "bg-blue-500", label: "Đang thực hiện" },
    "Blocked": { bg: "bg-red-100", text: "text-red-700", dot: "bg-red-500", label: "Bị chặn" },
    "Not started": { bg: "bg-slate-100", text: "text-slate-700", dot: "bg-slate-500", label: "Chưa bắt đầu" },
  };

  const status = statusConfig[goal.status] || statusConfig["Not started"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Award className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {goal.title}
              </h1>
              <p className="text-slate-600 mt-1">
                Thông tin chi tiết và trạng thái mục tiêu công ty
              </p>
              <div className="flex items-center gap-4 mt-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold ${status.bg} ${status.text}`}>
                  <div className={`w-2 h-2 rounded-full ${status.dot}`} />
                  {status.label}
                </span>
                <span className="text-sm text-slate-500">
                  Tiến độ: <strong>{goal.progress || 0}%</strong>
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-xl shadow-sm hover:shadow transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Quay lại danh sách
          </button>
        </div>

        {/* Thông tin chi tiết */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card chính */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-5 flex items-center gap-3">
              <Target className="w-5 h-5 text-blue-600" />
              Thông tin mục tiêu
            </h2>
            <div className="space-y-5">
              <div>
                <p className="text-sm text-slate-600 mb-1">Tên mục tiêu</p>
                <p className="text-base font-semibold text-slate-900">{goal.title}</p>
              </div>

              <div>
                <p className="text-sm text-slate-600 mb-1">KPI / Target</p>
                <p className="text-base font-semibold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  {goal.kpi}
                </p>
              </div>

              {goal.strategy && (
                <div>
                  <p className="text-sm text-slate-600 mb-1">Chiến lược liên quan</p>
                  <p className="text-base font-semibold text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-purple-600" />
                    {goal.strategy}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Tiến độ */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-5 flex items-center gap-3">
              <Activity className="w-5 h-5 text-blue-600" />
              Tiến độ hoàn thành
            </h2>

            <div className="flex items-center justify-center mb-6">
              <div className="relative w-40 h-40">
                <svg className="w-40 h-40 transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="#e2e8f0"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - (goal.progress || 0) / 100)}`}
                    className="transition-all duration-700"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-slate-900">
                    {goal.progress || 0}%
                  </span>
                </div>
              </div>
            </div>

            <div className="text-center">
              <p className="text-sm text-slate-600">
                {(goal.progress || 0) === 100
                  ? "Mục tiêu đã hoàn thành xuất sắc!"
                  : (goal.progress || 0) >= 70
                  ? "Tiến độ tốt, tiếp tục phát huy!"
                  : (goal.progress || 0) >= 40
                  ? "Đang tiến triển, cần theo dõi sát sao"
                  : "Cần đẩy mạnh tiến độ để đạt mục tiêu"}
              </p>
            </div>
          </div>
        </div>

        {/* Card trạng thái */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Trạng thái hiện tại
          </h2>
          <div className="flex items-center justify-center">
            <span className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl text-lg font-semibold ${status.bg} ${status.text}`}>
              <div className={`w-4 h-4 rounded-full ${status.dot}`} />
              {status.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}