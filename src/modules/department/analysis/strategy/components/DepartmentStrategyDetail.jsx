import { ArrowLeft, Users, Target, TrendingUp, Calendar, CheckCircle, Clock, Edit, Trash2 } from 'lucide-react';

export default function DepartmentStrategyDetail({ strategy, onBack, onEdit, onDelete }) {
  if (!strategy) return null;

  // Dữ liệu từ strategy
  const data = {
    department: strategy.department || "Chưa xác định",
    title: strategy.title || "Chưa có tiêu đề",
    deadline: strategy.deadline || "Chưa xác định",
    status: strategy.status || "Planning",
    kpis: strategy.kpis && strategy.kpis.length > 0 
      ? strategy.kpis 
      : ["Chưa có mục tiêu KPI nào"],
    createdDate: strategy.createdDate || new Date(strategy.id).toLocaleDateString('vi-VN') || "Chưa rõ",
  };

  const getStatusConfig = (status) => {
    switch (status) {
      case "Active":
        return { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200", label: "Đang thực hiện" };
      case "In progress":
        return { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200", label: "Đang tiến hành" };
      case "Completed":
        return { bg: "bg-gray-50", text: "text-gray-700", border: "border-gray-200", label: "Hoàn thành" };
      case "Planning":
        return { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200", label: "Đang lập kế hoạch" };
      default:
        return { bg: "bg-slate-50", text: "text-slate-700", border: "border-slate-200", label: status };
    }
  };

  const statusConfig = getStatusConfig(data.status);

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>

            <div className="flex gap-2">
              {onEdit && (
                <button
                  onClick={() => onEdit(strategy)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg transition-all"
                >
                  <Edit className="w-4 h-4" />
                  Chỉnh sửa
                </button>
              )}
              {onDelete && (
                <button
                  onClick={() => onDelete(strategy.id)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                  Xóa
                </button>
              )}
            </div>
          </div>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 mb-1">
                Chi tiết chiến lược
              </h1>
              <p className="text-sm text-slate-600">
                Thông tin chi tiết và mục tiêu KPIs của chiến lược
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          {/* Strategy Header */}
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-slate-900 mb-2">
                  {data.title}
                </h2>
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-sm font-medium border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
                    <CheckCircle className="w-3.5 h-3.5" />
                    {statusConfig.label}
                  </span>
                </div>
              </div>
            </div>

            {/* Info Grid - Chỉ còn 2 cột */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Department */}
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="p-2 bg-white rounded-lg">
                  <Users className="w-4 h-4 text-slate-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 mb-0.5">Phòng ban</p>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {data.department}
                  </p>
                </div>
              </div>

              {/* Deadline */}
              <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
                <div className="p-2 bg-white rounded-lg">
                  <Calendar className="w-4 h-4 text-slate-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-500 mb-0.5">Thời gian hoàn thành</p>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    {data.deadline}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* KPIs Section */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
              <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-600" />
                Mục tiêu KPIs
              </h3>
              <span className="text-xs text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full font-medium">
                {data.kpis.length} mục tiêu
              </span>
            </div>

            <div className="space-y-3">
              {data.kpis.map((kpi, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3 p-3 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-blue-100 text-blue-700 font-semibold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="flex-1 text-sm text-slate-700 leading-relaxed pt-0.5">
                    {kpi}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Info */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>Ngày tạo: {data.createdDate}</span>
            </div>
            <div className="text-xs text-slate-400">
              ID: #{strategy.id?.toString(36).toUpperCase() || "N/A"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}