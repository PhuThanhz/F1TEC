import { useState, useEffect } from "react";
import DepartmentGoalsForm from "../components/DepartmentGoalsForm";
import DepartmentGoalDetail from "../components/DepartmentGoalDetail";
import { 
  Target,
  Search,
  Eye,
  Plus,
  TrendingUp,
  CheckCircle2,
  Briefcase,
  Award,
  Trash2
} from "lucide-react";

const LOCAL_STORAGE_KEY = "department_goals";

export default function DepartmentGoalsPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Load từ localStorage, nếu không có thì mảng rỗng
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Lỗi parse localStorage:", e);
        return [];
      }
    }
    return []; // Bắt đầu trống hoàn toàn
  });

  // Lưu vào localStorage mỗi khi goals thay đổi
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(goals));
  }, [goals]);

  const handleAddGoal = (newGoal) => {
    const goal = {
      id: Date.now(),
      progress: 0,
      status: "Planned",
      ...newGoal,
    };
    setGoals((prev) => [goal, ...prev]);
    setShowForm(false);
  };

  // Hàm xóa mục tiêu
  const handleDeleteGoal = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa mục tiêu này không?")) {
      setGoals((prev) => prev.filter((g) => g.id !== id));
    }
  };

  // Filter goals
  const filteredGoals = goals.filter((g) => {
    const search = searchTerm.toLowerCase();
    return (
      (g.title || "").toLowerCase().includes(search) ||
      (g.department || "").toLowerCase().includes(search) ||
      (g.strategy || "").toLowerCase().includes(search)
    );
  });

  // Calculate stats
  const stats = {
    total: goals.length,
    active: goals.filter(g => g.status === "Active").length,
    avgProgress: goals.length > 0
      ? Math.round(goals.reduce((sum, g) => sum + (g.progress || 0), 0) / goals.length)
      : 0,
  };

  if (showForm) {
    return (
      <DepartmentGoalsForm
        onSubmit={handleAddGoal}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  if (selectedGoal) {
    return (
      <DepartmentGoalDetail
        goal={selectedGoal}
        onBack={() => setSelectedGoal(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Mục tiêu Phòng ban
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Các mục tiêu định lượng giúp đo lường mức độ hoàn thành chiến lược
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-purple-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng mục tiêu</p>
              <p className="text-xs font-medium text-purple-600">Đang theo dõi</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.active}</div>
              <p className="text-sm font-medium text-slate-600">Đang hoạt động</p>
              <p className="text-xs font-medium text-emerald-600">Triển khai tích cực</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.avgProgress}%</div>
              <p className="text-sm font-medium text-slate-600">Tiến độ trung bình</p>
              <p className="text-xs font-medium text-blue-600">Toàn bộ mục tiêu</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm mục tiêu theo tên, phòng ban hoặc chiến lược..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Phòng ban
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Tên mục tiêu
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Chiến lược liên quan
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredGoals.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Award className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Chưa có mục tiêu nào</p>
                      <p className="text-slate-500 text-sm mt-1">Nhấn "Thêm mục tiêu" để bắt đầu</p>
                    </td>
                  </tr>
                ) : (
                  filteredGoals.map((goal) => (
                    <tr
                      key={goal.id}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Briefcase className="w-4 h-4 text-slate-400" />
                          <span className="font-semibold text-slate-900">{goal.department}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-slate-900">{goal.title}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-600">{goal.strategy}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedGoal(goal)}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteGoal(goal.id)}
                            className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                            title="Xóa mục tiêu"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}