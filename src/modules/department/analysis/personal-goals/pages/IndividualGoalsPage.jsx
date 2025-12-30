import { useState } from "react";
import IndividualGoalForm from "../components/IndividualGoalForm";
import IndividualGoalDetail from "../components/IndividualGoalDetail";
import { 
  Target,
  Search,
  Eye,
  Edit2,
  Trash2,
  Plus,
  UserCircle,
  Building2,
  Briefcase,
  CheckCircle2,
  Clock,
  AlertCircle,
  XCircle,
  Filter,
  TrendingUp
} from "lucide-react";

export default function IndividualGoalsPage() {
  const [mode, setMode] = useState("list");
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState("all");
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const [goals, setGoals] = useState([
    {
      id: 1,
      name: "Hoàn thành OKR quý 3",
      owner: "Nguyễn Văn A",
      department: "Công nghệ",
      company: "Công ty A",
      status: "On track",
      progress: 75
    },
    {
      id: 2,
      name: "Tăng doanh số cá nhân 15%",
      owner: "Trần Thị B",
      department: "Kinh doanh",
      company: "Công ty B",
      status: "Planned",
      progress: 30
    },
    {
      id: 3,
      name: "Học xong khóa AWS Solutions Architect",
      owner: "Lê Văn C",
      department: "Công nghệ",
      company: "Công ty A",
      status: "On track",
      progress: 60
    },
    {
      id: 4,
      name: "Cải thiện customer satisfaction score lên 90%",
      owner: "Phạm Thị D",
      department: "Chăm sóc khách hàng",
      company: "Công ty B",
      status: "Blocked",
      progress: 20
    },
    {
      id: 5,
      name: "Tăng conversion rate website lên 5%",
      owner: "Hoàng Văn E",
      department: "Marketing",
      company: "Công ty A",
      status: "On track",
      progress: 85
    },
    {
      id: 6,
      name: "Giảm bug rate xuống dưới 2%",
      owner: "Nguyễn Văn A",
      department: "Công nghệ",
      company: "Công ty A",
      status: "At risk",
      progress: 40
    },
  ]);

  const handleAddGoal = (newGoal) => {
    const goal = { id: Date.now(), ...newGoal, progress: 0 };
    setGoals((prev) => [goal, ...prev]);
    setMode("list");
  };

  const handleUpdateGoal = (updatedGoal) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === updatedGoal.id ? updatedGoal : g))
    );
    setSelectedGoal(null);
    setMode("list");
  };

  const handleDeleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    setShowDeleteModal(null);
  };

  // Get unique companies and departments
  const companies = [...new Set(goals.map(g => g.company))];
  const departments = selectedCompany === "all" 
    ? [...new Set(goals.map(g => g.department))]
    : [...new Set(goals.filter(g => g.company === selectedCompany).map(g => g.department))];

  // Filter goals
  let filteredGoals = goals.filter((g) =>
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedCompany !== "all") {
    filteredGoals = filteredGoals.filter(g => g.company === selectedCompany);
  }

  if (selectedDepartment !== "all") {
    filteredGoals = filteredGoals.filter(g => g.department === selectedDepartment);
  }

  // Group by owner
  const groupedByOwner = filteredGoals.reduce((acc, goal) => {
    if (!acc[goal.owner]) {
      acc[goal.owner] = [];
    }
    acc[goal.owner].push(goal);
    return acc;
  }, {});

  // Calculate stats
  const stats = {
    total: filteredGoals.length,
    onTrack: filteredGoals.filter(g => g.status === "On track").length,
    atRisk: filteredGoals.filter(g => g.status === "At risk").length,
    blocked: filteredGoals.filter(g => g.status === "Blocked").length,
    avgProgress: filteredGoals.length > 0 
      ? Math.round(filteredGoals.reduce((sum, g) => sum + g.progress, 0) / filteredGoals.length)
      : 0
  };

  const getStatusConfig = (status) => {
    switch(status) {
      case "On track":
        return { 
          bg: "bg-emerald-100", 
          text: "text-emerald-700", 
          icon: CheckCircle2,
          label: "Đúng tiến độ"
        };
      case "Planned":
        return { 
          bg: "bg-blue-100", 
          text: "text-blue-700", 
          icon: Clock,
          label: "Lên kế hoạch"
        };
      case "Blocked":
        return { 
          bg: "bg-red-100", 
          text: "text-red-700", 
          icon: XCircle,
          label: "Bị chặn"
        };
      case "At risk":
        return { 
          bg: "bg-amber-100", 
          text: "text-amber-700", 
          icon: AlertCircle,
          label: "Có rủi ro"
        };
      default:
        return { 
          bg: "bg-slate-100", 
          text: "text-slate-700", 
          icon: Clock,
          label: status
        };
    }
  };

  if (mode === "form") {
    return (
      <IndividualGoalForm
        goal={selectedGoal}
        onSubmit={selectedGoal ? handleUpdateGoal : handleAddGoal}
        onCancel={() => {
          setSelectedGoal(null);
          setMode("list");
        }}
      />
    );
  }

  if (mode === "detail" && selectedGoal) {
    return (
      <IndividualGoalDetail
        goal={selectedGoal}
        onBack={() => {
          setSelectedGoal(null);
          setMode("list");
        }}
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
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Mục tiêu Cá nhân
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Theo dõi và quản lý mục tiêu của từng nhân viên theo công ty và phòng ban
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedGoal(null);
                setMode("form");
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm mục tiêu
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white">
                <Target className="w-5 h-5" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Tổng mục tiêu</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md text-white">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.onTrack}</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Đúng tiến độ</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-md text-white">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.atRisk}</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Có rủi ro</p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div className="text-3xl font-bold text-slate-900">{stats.avgProgress}%</div>
            </div>
            <p className="text-sm font-medium text-slate-600">Tiến độ TB</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-slate-600" />
            <h3 className="text-sm font-bold text-slate-900">Bộ lọc</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">Công ty</label>
              <select
                value={selectedCompany}
                onChange={(e) => {
                  setSelectedCompany(e.target.value);
                  setSelectedDepartment("all");
                }}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tất cả công ty</option>
                {companies.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">Phòng ban</label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tất cả phòng ban</option>
                {departments.map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">Tìm kiếm</label>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Tìm theo tên hoặc nhân viên..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grouped by Owner */}
        <div className="space-y-6">
          {Object.keys(groupedByOwner).length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-16 text-center">
              <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                <Target className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-600 font-medium">Không tìm thấy mục tiêu</p>
              <p className="text-slate-500 text-sm mt-1">Thử điều chỉnh bộ lọc hoặc tìm kiếm</p>
            </div>
          ) : (
            Object.entries(groupedByOwner).map(([owner, ownerGoals]) => (
              <div key={owner} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                {/* Owner Header */}
                <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-md">
                        {owner.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-slate-900">{owner}</h3>
                        <p className="text-xs text-slate-500">{ownerGoals.length} mục tiêu</p>
                      </div>
                    </div>
                    <div className="text-sm text-slate-600">
                      Tiến độ TB: <span className="font-bold text-slate-900">
                        {Math.round(ownerGoals.reduce((sum, g) => sum + g.progress, 0) / ownerGoals.length)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Goals List */}
                <div className="divide-y divide-slate-100">
                  {ownerGoals.map((goal) => {
                    const statusConfig = getStatusConfig(goal.status);
                    const StatusIcon = statusConfig.icon;
                    
                    return (
                      <div key={goal.id} className="px-6 py-4 hover:bg-slate-50 transition-colors group">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3 mb-2">
                              <h4 className="font-semibold text-slate-900">{goal.name}</h4>
                              <span className={`flex-shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 ${statusConfig.bg} ${statusConfig.text} rounded-lg text-xs font-semibold`}>
                                <StatusIcon className="w-3 h-3" />
                                {statusConfig.label}
                              </span>
                            </div>
                            <div className="flex items-center gap-4 mb-2">
                              <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-100 rounded text-xs text-slate-600">
                                <Building2 className="w-3 h-3" />
                                {goal.company}
                              </div>
                              <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-violet-50 rounded text-xs text-violet-700">
                                <Briefcase className="w-3 h-3" />
                                {goal.department}
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <div className="flex-1 max-w-xs">
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all"
                                    style={{ width: `${goal.progress}%` }}
                                  ></div>
                                </div>
                              </div>
                              <span className="text-sm font-bold text-slate-900">{goal.progress}%</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => {
                                setSelectedGoal(goal);
                                setMode("detail");
                              }}
                              className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                              title="Xem"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedGoal(goal);
                                setMode("form");
                              }}
                              className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors"
                              title="Sửa"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setShowDeleteModal(goal.id)}
                              className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                              title="Xóa"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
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
                  onClick={() => handleDeleteGoal(showDeleteModal)}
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