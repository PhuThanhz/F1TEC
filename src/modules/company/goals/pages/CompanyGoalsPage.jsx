import { useState } from "react";
import CompanyGoalsForm from "../components/CompanyGoalsForm";
import CompanyGoalDetail from "../components/CompanyGoalDetail";
import { Award, Plus, Eye, Edit2, Trash2, Target, TrendingUp, CheckCircle, Clock, AlertCircle, Loader } from "lucide-react";

export default function CompanyGoalsPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [editingGoal, setEditingGoal] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [goals, setGoals] = useState([
    {
      id: "cg1",
      title: "Tăng hiệu quả vận hành",
      kpi: "Giảm chi phí 10%",
      strategy: "Chuyển đổi số toàn công ty",
      status: "In progress",
      progress: 65,
    },
    {
      id: "cg2",
      title: "Mở rộng thị trường châu Á",
      kpi: "Tăng doanh thu 25%",
      strategy: "Tăng trưởng thị trường quốc tế",
      status: "In progress",
      progress: 45,
    },
    {
      id: "cg3",
      title: "Nâng cao chất lượng dịch vụ",
      kpi: "NPS score > 80",
      strategy: "Nâng cao trải nghiệm khách hàng",
      status: "Done",
      progress: 100,
    },
    {
      id: "cg4",
      title: "Giảm thời gian xử lý đơn hàng",
      kpi: "Giảm 30% thời gian",
      strategy: "Tối ưu hóa quy trình vận hành",
      status: "Blocked",
      progress: 20,
    },
  ]);

  const summary = {
    total: goals.length,
    done: goals.filter(g => g.status === "Done").length,
    inProgress: goals.filter(g => g.status === "In progress").length,
    blocked: goals.filter(g => g.status === "Blocked").length
  };

  const addGoal = (newGoal) => {
    const goal = {
      id: Date.now().toString(),
      ...newGoal,
      progress: 0,
    };
    setGoals((prev) => [goal, ...prev]);
    setShowForm(false);
  };

  const updateGoal = (data) => {
    setGoals((prev) => prev.map(g => 
      g.id === editingGoal.id ? { ...g, ...data } : g
    ));
    setEditingGoal(null);
  };

  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    setShowDeleteModal(null);
  };

  if (showForm) {
    return (
      <CompanyGoalsForm
        onSubmit={addGoal}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  if (editingGoal) {
    return (
      <CompanyGoalsForm
        initialData={editingGoal}
        onSubmit={updateGoal}
        onCancel={() => setEditingGoal(null)}
      />
    );
  }

  if (selectedGoal) {
    return (
      <CompanyGoalDetail
        goal={selectedGoal}
        onBack={() => setSelectedGoal(null)}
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
                  <Award className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Mục tiêu công ty
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Các mục tiêu được sinh ra từ chiến lược công ty
              </p>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm mục tiêu
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <KpiCard 
            title="Tổng mục tiêu" 
            value={summary.total} 
            icon={<Award className="w-6 h-6" />}
            color="blue"
            description="Đang quản lý"
          />
          <KpiCard 
            title="Hoàn thành" 
            value={summary.done} 
            icon={<CheckCircle className="w-6 h-6" />}
            color="emerald"
            description="Done goals"
          />
          <KpiCard 
            title="Đang thực hiện" 
            value={summary.inProgress} 
            icon={<Loader className="w-6 h-6" />}
            color="amber"
            description="In progress"
          />
          <KpiCard
            title="Bị chặn"
            value={summary.blocked}
            icon={<AlertCircle className="w-6 h-6" />}
            color="red"
            description="Cần xử lý"
          />
        </div>

        {/* Goals List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {goals.length === 0 ? (
            <div className="p-16 text-center">
              <div className="inline-flex p-5 bg-slate-100 rounded-2xl mb-4">
                <Award className="w-12 h-12 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">Chưa có mục tiêu</h3>
              <p className="text-slate-600 mb-6">Bắt đầu bằng cách thêm mục tiêu đầu tiên của bạn</p>
              <button
                onClick={() => setShowForm(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 transition-all"
              >
                <Plus className="w-5 h-5" />
                Thêm mục tiêu
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Tên mục tiêu
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      KPI / Target
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Chiến lược
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {goals.map((goal) => (
                    <tr key={goal.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-lg">
                            <Award className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="text-sm font-semibold text-slate-900">
                            {goal.title}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-slate-400" />
                          <span className="text-sm text-slate-700">{goal.kpi}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-700">{goal.strategy}</span>
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={goal.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedGoal(goal)}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setEditingGoal(goal)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShowDeleteModal(goal.id)}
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
                Xác nhận xóa mục tiêu
              </h3>
              <p className="text-slate-600 text-center mb-8 leading-relaxed">
                Bạn có chắc chắn muốn xóa mục tiêu này không? Hành động này không thể hoàn tác.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={() => deleteGoal(showDeleteModal)}
                  className="flex-1 px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl shadow-lg shadow-red-500/30 transition-all"
                >
                  Xóa mục tiêu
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
    },
    red: {
      icon: "bg-gradient-to-br from-red-500 to-red-600",
      text: "text-red-600"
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
    "Done": "bg-emerald-100 text-emerald-700 border-emerald-200",
    "In progress": "bg-blue-100 text-blue-700 border-blue-200",
    "Blocked": "bg-red-100 text-red-700 border-red-200",
    "Not started": "bg-slate-100 text-slate-700 border-slate-200"
  };

  const icons = {
    "Done": <CheckCircle className="w-3.5 h-3.5" />,
    "In progress": <Loader className="w-3.5 h-3.5" />,
    "Blocked": <AlertCircle className="w-3.5 h-3.5" />,
    "Not started": <Clock className="w-3.5 h-3.5" />
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${styles[status]}`}>
      {icons[status]}
      {status}
    </span>
  );
}