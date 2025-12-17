import { useState } from "react";
import DepartmentGoalsForm from "../components/DepartmentGoalsForm";
import DepartmentGoalDetail from "../components/DepartmentGoalDetail";
import { 
  Target,
  Search,
  Eye,
  Plus,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  Briefcase,
  Award,
  Calendar
} from "lucide-react";

export default function DepartmentGoalsPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [goals, setGoals] = useState([
    {
      id: 1,
      department: "Nhân sự",
      title: "Giảm thời gian xử lý hồ sơ tuyển dụng",
      kpi: "Giảm 20%",
      strategy: "Tự động hóa quy trình nội bộ",
      status: "In progress",
      progress: 65,
      deadline: "Q2 2025"
    },
    {
      id: 2,
      department: "Công nghệ",
      title: "Triển khai hệ thống quản lý ticket tự động",
      kpi: "Đạt SLA 95%",
      strategy: "Chuyển đổi số quy trình IT",
      status: "Active",
      progress: 85,
      deadline: "Q1 2025"
    },
    {
      id: 3,
      department: "Kinh doanh",
      title: "Tăng tỷ lệ chuyển đổi khách hàng tiềm năng",
      kpi: "Tăng 30%",
      strategy: "CRM và phân tích dữ liệu",
      status: "Active",
      progress: 75,
      deadline: "Q2 2025"
    },
    {
      id: 4,
      department: "Marketing",
      title: "Tối ưu chi phí quảng cáo digital",
      kpi: "Giảm 25% CPA",
      strategy: "AI Marketing Automation",
      status: "Planned",
      progress: 20,
      deadline: "Q3 2025"
    },
  ]);

  const handleAddGoal = (newGoal) => {
    const goal = { id: Date.now(), ...newGoal, progress: 0 };
    setGoals((prev) => [goal, ...prev]);
    setShowForm(false);
  };

  // Filter goals
  const filteredGoals = goals.filter((g) =>
    g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.strategy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate stats
  const stats = {
    total: goals.length,
    active: goals.filter(g => g.status === "Active").length,
    inProgress: goals.filter(g => g.status === "In progress").length,
    avgProgress: Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length)
  };

  const getStatusConfig = (status) => {
    switch(status) {
      case "Active":
        return { 
          bg: "bg-emerald-100", 
          text: "text-emerald-700", 
          icon: CheckCircle2,
          label: "Đang hoạt động"
        };
      case "In progress":
        return { 
          bg: "bg-blue-100", 
          text: "text-blue-700", 
          icon: Clock,
          label: "Đang thực hiện"
        };
      case "Planned":
        return { 
          bg: "bg-amber-100", 
          text: "text-amber-700", 
          icon: AlertCircle,
          label: "Đã lên kế hoạch"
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
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Award className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng mục tiêu</p>
              <p className="text-xs font-medium text-blue-600">Đang theo dõi</p>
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
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.inProgress}</div>
              <p className="text-sm font-medium text-slate-600">Đang thực hiện</p>
              <p className="text-xs font-medium text-blue-600">Trong tiến trình</p>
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
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Deadline
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredGoals.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Award className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Không tìm thấy mục tiêu</p>
                      <p className="text-slate-500 text-sm mt-1">Thử tìm kiếm với từ khóa khác</p>
                    </td>
                  </tr>
                ) : (
                  filteredGoals.map((goal) => {
                    const statusConfig = getStatusConfig(goal.status);
                    const StatusIcon = statusConfig.icon;
                    
                    return (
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
                          <div className="font-medium text-slate-900 max-w-xs">{goal.title}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-slate-600">{goal.strategy}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-sm text-slate-600">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            {goal.deadline}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${statusConfig.bg} ${statusConfig.text} rounded-lg text-xs font-semibold`}>
                            <StatusIcon className="w-3.5 h-3.5" />
                            {statusConfig.label}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end">
                            <button
                              onClick={() => setSelectedGoal(goal)}
                              className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors group/view"
                              title="Xem chi tiết"
                            >
                              <Eye className="w-4 h-4 group-hover/view:scale-110 transition-transform" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}