import { useState, useEffect } from "react";
import DepartmentStrategyForm from "../components/DepartmentStrategyForm";
import DepartmentStrategyDetail from "../components/DepartmentStrategyDetail";
import { 
  Target,
  Search,
  Eye,
  Plus,
  TrendingUp,
  CheckCircle2,
  Briefcase,
  Trash2,
  Edit3
} from "lucide-react";

const LOCAL_STORAGE_KEY = "department_strategies";

export default function DepartmentStrategyPage() {
  const [showForm, setShowForm] = useState(false);
  const [selectedStrategy, setSelectedStrategy] = useState(null);
  const [editingStrategy, setEditingStrategy] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // Load từ localStorage
  const [strategies, setStrategies] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Lỗi parse localStorage:", e);
        return [];
      }
    }
    return [];
  });

  // Lưu vào localStorage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(strategies));
  }, [strategies]);

  // Thêm mới chiến lược → thêm VÀO CUỐI danh sách
  const addStrategy = (newStrategy) => {
    const data = {
      id: Date.now(),
      progress: 0,
      status: "Planning",
      ...newStrategy,
    };
    setStrategies((prev) => [...prev, data]); // ← Thêm vào cuối
    setShowForm(false);
  };

  // Cập nhật chiến lược (edit)
  const updateStrategy = (updatedStrategy) => {
    setStrategies((prev) =>
      prev.map((s) => (s.id === updatedStrategy.id ? { ...s, ...updatedStrategy } : s))
    );
    setShowForm(false);
    setEditingStrategy(null);
  };

  // Xử lý submit form (thêm mới hoặc chỉnh sửa)
  const handleFormSubmit = (formData) => {
    if (editingStrategy) {
      updateStrategy({
        ...formData,
        id: editingStrategy.id,
        progress: editingStrategy.progress,
        status: editingStrategy.status,
      });
    } else {
      addStrategy(formData);
    }
  };

  // Xóa chiến lược
  const deleteStrategy = (id) => {
    if (window.confirm("Bạn có chắc muốn xóa chiến lược này không?")) {
      setStrategies((prev) => prev.filter((s) => s.id !== id));
    }
  };

  // Filter strategies (giữ nguyên thứ tự gốc)
  const filteredStrategies = strategies.filter((s) => {
    const title = (s.title || "").toLowerCase();
    const department = (s.department || "").toLowerCase();
    const search = (searchTerm || "").toLowerCase();

    return title.includes(search) || department.includes(search);
  });

  // Calculate stats
  const stats = {
    total: strategies.length,
    active: strategies.filter(s => (s.status || "") === "Active").length,
    avgProgress: strategies.length > 0
      ? Math.round(
          strategies.reduce((sum, s) => sum + (s.progress || 0), 0) / strategies.length
        )
      : 0,
  };

  if (showForm) {
    return (
      <DepartmentStrategyForm
        initialData={editingStrategy}
        onSubmit={handleFormSubmit}
        onCancel={() => {
          setShowForm(false);
          setEditingStrategy(null);
        }}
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
                <div className="p-2.5 bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl shadow-lg shadow-purple-500/30">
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
              onClick={() => {
                setShowForm(true);
                setEditingStrategy(null);
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm chiến lược
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-purple-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Target className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng chiến lược</p>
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
              <p className="text-sm font-medium text-slate-600">Đang triển khai</p>
              <p className="text-xs font-medium text-emerald-600">Hoạt động tích cực</p>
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
              placeholder="Tìm kiếm chiến lược theo tên hoặc phòng ban..."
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
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStrategies.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Target className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Chưa có chiến lược nào</p>
                      <p className="text-slate-500 text-sm mt-1">Nhấn "Thêm chiến lược" để bắt đầu</p>
                    </td>
                  </tr>
                ) : (
                  filteredStrategies.map((strategy) => (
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
                        <div className="font-medium text-slate-900">{strategy.title}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-600">
                          {strategy.kpis && strategy.kpis[0] ? strategy.kpis[0] : "Chưa có KPI"}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setSelectedStrategy(strategy)}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => {
                              setEditingStrategy(strategy);
                              setShowForm(true);
                            }}
                            className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => deleteStrategy(strategy.id)}
                            className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                            title="Xóa chiến lược"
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