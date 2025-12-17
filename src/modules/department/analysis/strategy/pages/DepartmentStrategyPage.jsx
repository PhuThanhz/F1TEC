import { useState } from "react";
import DepartmentStrategyForm from "../components/DepartmentStrategyForm";
import DepartmentStrategyDetail from "../components/DepartmentStrategyDetail";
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
  UserCircle
} from "lucide-react";

export default function DepartmentStrategyPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  
  const [strategies, setStrategies] = useState([
    {
      id: 1,
      department: "Nhân sự",
      title: "Tự động hóa quy trình tuyển dụng và chấm công",
      kpi: "Giảm 40% thời gian xử lý hồ sơ",
      owner: "Trưởng phòng HR",
      status: "Active",
      progress: 85
    },
    {
      id: 2,
      department: "Công nghệ",
      title: "Chuẩn hóa hạ tầng và bảo mật dữ liệu",
      kpi: "100% hệ thống chuyển sang Cloud trong 2025",
      owner: "Trưởng phòng IT",
      status: "In progress",
      progress: 65
    },
    {
      id: 3,
      department: "Kinh doanh",
      title: "Mở rộng thị trường khu vực miền Nam",
      kpi: "Tăng 30% doanh thu từ khu vực mới",
      owner: "Trưởng phòng Sales",
      status: "Active",
      progress: 45
    },
    {
      id: 4,
      department: "Marketing",
      title: "Chuyển đổi sang Digital Marketing toàn diện",
      kpi: "70% ngân sách marketing sang kênh online",
      owner: "Trưởng phòng Marketing",
      status: "Planning",
      progress: 20
    },
  ]);

  const addStrategy = (newStrategy) => {
    const data = { id: Date.now(), ...newStrategy, progress: 0 };
    setStrategies((prev) => [data, ...prev]);
    setShowForm(false);
  };

  // Filter strategies
  const filteredStrategies = strategies.filter((s) =>
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.owner.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate stats
  const stats = {
    total: strategies.length,
    active: strategies.filter(s => s.status === "Active").length,
    inProgress: strategies.filter(s => s.status === "In progress").length,
    avgProgress: Math.round(strategies.reduce((sum, s) => sum + s.progress, 0) / strategies.length)
  };

  const getStatusConfig = (status) => {
    switch(status) {
      case "Active":
        return { 
          bg: "bg-emerald-100", 
          text: "text-emerald-700", 
          icon: CheckCircle2,
          label: "Đang triển khai"
        };
      case "In progress":
        return { 
          bg: "bg-blue-100", 
          text: "text-blue-700", 
          icon: Clock,
          label: "Đang thực hiện"
        };
      case "Planning":
        return { 
          bg: "bg-amber-100", 
          text: "text-amber-700", 
          icon: AlertCircle,
          label: "Đang lên kế hoạch"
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
      <DepartmentStrategyForm
        onSubmit={addStrategy}
        onCancel={() => setShowForm(false)}
      />
    );
  }

  if (selectedStrategy) {
    return (
      <DepartmentStrategyDetail
        strategy={selectedStrategy}
        onBack={() => setSelectedStrategy(null)}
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
                  Chiến lược Phòng ban
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Các chiến lược thực thi chuyển đổi số theo từng phòng ban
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
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Target className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng chiến lược</p>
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
              <p className="text-sm font-medium text-slate-600">Đang triển khai</p>
              <p className="text-xs font-medium text-emerald-600">Hoạt động tích cực</p>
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
              <p className="text-xs font-medium text-blue-600">Trong quá trình</p>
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
              <p className="text-xs font-medium text-blue-600">Toàn bộ chiến lược</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm chiến lược theo tên, phòng ban hoặc người phụ trách..."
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
                    Chiến lược
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    KPI / Mục tiêu
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Phụ trách
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Tiến độ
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
                {filteredStrategies.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Target className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Không tìm thấy chiến lược</p>
                      <p className="text-slate-500 text-sm mt-1">Thử tìm kiếm với từ khóa khác</p>
                    </td>
                  </tr>
                ) : (
                  filteredStrategies.map((strategy) => {
                    const statusConfig = getStatusConfig(strategy.status);
                    const StatusIcon = statusConfig.icon;
                    
                    return (
                      <tr
                        key={strategy.id}
                        className="hover:bg-slate-50 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <Briefcase className="w-4 h-4 text-slate-400" />
                            <span className="font-semibold text-slate-900">{strategy.department}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="font-medium text-slate-900 max-w-xs">{strategy.title}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-slate-600">{strategy.kpi}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-slate-700">
                            <UserCircle className="w-4 h-4 text-slate-400" />
                            {strategy.owner}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-slate-900">{strategy.progress}%</span>
                              </div>
                              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"
                                  style={{ width: `${strategy.progress}%` }}
                                ></div>
                              </div>
                            </div>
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
                              onClick={() => setSelectedStrategy(strategy)}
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