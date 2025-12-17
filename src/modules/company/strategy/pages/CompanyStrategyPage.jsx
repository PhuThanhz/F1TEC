import { useState } from "react";
import CompanyStrategyForm from "../components/CompanyStrategyForm";
import { Target, Plus, Edit2, Trash2, Users, Activity, TrendingUp, CheckCircle, Clock, FileText } from "lucide-react";

export default function CompanyStrategyPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingStrategy, setEditingStrategy] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [strategies, setStrategies] = useState([
    { id: "cs1", title: "Chuyển đổi số toàn công ty", owner: "Ban điều hành", status: "Active", goals: 8, completion: 75 },
    { id: "cs2", title: "Tăng trưởng thị trường quốc tế", owner: "Phòng Kinh doanh", status: "Draft", goals: 5, completion: 45 },
    { id: "cs3", title: "Nâng cao trải nghiệm khách hàng", owner: "Phòng Dịch vụ", status: "Active", goals: 6, completion: 88 },
    { id: "cs4", title: "Tối ưu hóa quy trình vận hành", owner: "Phòng Vận hành", status: "Paused", goals: 4, completion: 60 },
  ]);

  const summary = {
    total: strategies.length,
    active: strategies.filter(s => s.status === "Active").length,
    draft: strategies.filter(s => s.status === "Draft").length,
    avgCompletion: Math.round(strategies.reduce((acc, s) => acc + (s.completion || 0), 0) / strategies.length)
  };

  const addStrategy = (data) => {
    const newStrategy = { 
      id: Date.now().toString(), 
      ...data,
      goals: 0,
      completion: 0
    };
    setStrategies((prev) => [newStrategy, ...prev]);
    setShowForm(false);
  };

  const updateStrategy = (data) => {
    setStrategies((prev) => prev.map(s => 
      s.id === editingStrategy.id ? { ...s, ...data } : s
    ));
    setEditingStrategy(null);
  };

  const deleteStrategy = (id) => {
    setStrategies((prev) => prev.filter((s) => s.id !== id));
    setShowDeleteModal(null);
  };

  if (showForm) {
    return (
      <CompanyStrategyForm
        onSubmit={addStrategy}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  if (editingStrategy) {
    return (
      <CompanyStrategyForm
        initialData={editingStrategy}
        onSubmit={updateStrategy}
        onCancel={() => setEditingStrategy(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Chiến lược công ty
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Quản lý và theo dõi các chiến lược cấp công ty
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm chiến lược
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <KpiCard 
            title="Tổng chiến lược" 
            value={summary.total} 
            icon={<FileText className="w-6 h-6" />}
            color="blue"
            description="Đang quản lý"
          />
          <KpiCard 
            title="Đang triển khai" 
            value={summary.active} 
            icon={<Activity className="w-6 h-6" />}
            color="emerald"
            description="Active strategies"
          />
          <KpiCard 
            title="Nháp" 
            value={summary.draft} 
            icon={<Clock className="w-6 h-6" />}
            color="amber"
            description="Chưa triển khai"
          />
          <KpiCard
            title="Hoàn thành TB"
            value={`${summary.avgCompletion}%`}
            icon={<TrendingUp className="w-6 h-6" />}
            color="violet"
            description="Trung bình"
          />
        </div>

        {/* Strategy List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {strategies.length === 0 ? (
            <div className="p-16 text-center">
              <div className="inline-flex p-5 bg-slate-100 rounded-2xl mb-4">
                <Target className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Chưa có chiến lược</h3>
              <p className="text-slate-600 mb-6">Bắt đầu bằng cách thêm chiến lược đầu tiên của bạn</p>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 transition-all"
              >
                <Plus className="w-5 h-5" />
                Thêm chiến lược
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Tên chiến lược
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Người phụ trách
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Tiến độ
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {strategies.map((strategy) => (
                    <tr key={strategy.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Target className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              {strategy.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {strategy.goals || 0} mục tiêu
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-700">{strategy.owner}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={strategy.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex-1">
                            <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className={`absolute inset-y-0 left-0 rounded-full transition-all ${
                                  (strategy.completion || 0) >= 80 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' :
                                  (strategy.completion || 0) >= 60 ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                                  'bg-gradient-to-r from-amber-500 to-amber-600'
                                }`}
                                style={{ width: `${strategy.completion || 0}%` }}
                              />
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-slate-900 min-w-[3rem] text-right">
                            {strategy.completion || 0}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setEditingStrategy(strategy)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShowDeleteModal(strategy.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Delete Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Trash2 className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">
                Xác nhận xóa chiến lược
              </h3>
              <p className="text-slate-600 text-center mb-8 leading-relaxed">
                Bạn có chắc chắn muốn xóa chiến lược này không? Hành động này không thể hoàn tác.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={() => deleteStrategy(showDeleteModal)}
                  className="flex-1 px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl shadow-lg shadow-red-500/30 transition-all"
                >
                  Xóa chiến lược
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function KpiCard({ title, value, icon, color, description }) {
  const colorStyles = {
    blue: {
      icon: "bg-gradient-to-br from-blue-500 to-blue-600",
      text: "text-blue-600"
    },
    emerald: {
      icon: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      text: "text-emerald-600"
    },
    violet: {
      icon: "bg-gradient-to-br from-violet-500 to-violet-600",
      text: "text-violet-600"
    },
    amber: {
      icon: "bg-gradient-to-br from-amber-500 to-amber-600",
      text: "text-amber-600"
    }
  };

  const style = colorStyles[color];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className={`${style.icon} p-3 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200`}>
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-sm font-medium text-slate-600">{title}</p>
        <p className="text-3xl font-bold text-slate-900">{value}</p>
        <p className={`text-xs font-medium ${style.text}`}>{description}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Draft: "bg-slate-100 text-slate-700 border-slate-200",
    Paused: "bg-amber-100 text-amber-700 border-amber-200"
  };

  const icons = {
    Active: <CheckCircle className="w-3.5 h-3.5" />,
    Draft: <FileText className="w-3.5 h-3.5" />,
    Paused: <Clock className="w-3.5 h-3.5" />
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
}