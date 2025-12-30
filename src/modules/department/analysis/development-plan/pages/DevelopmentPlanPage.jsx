// src/pages/DevelopmentPlanPage.jsx
import { useState, useEffect } from "react";
import {
  Map,
  Plus,
  Eye,
  Calendar,
  CheckCircle2,
  TrendingUp,
  Search,
  Edit2,
  AlertCircle,
  Trash2,
} from "lucide-react";

import DevelopmentPlanForm from "../components/DevelopmentPlanForm";
import DevelopmentPlanDetail from "../components/DevelopmentPlanDetail";

const LOCAL_STORAGE_KEY = "development_plans";

export default function DevelopmentPlanPage() {
  const [mode, setMode] = useState("list"); // list | form | detail
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");

  // Năm kế hoạch tự động: hiện tại là cuối 2025 → dùng năm 2026
  const planYear = new Date().getFullYear() + 1;

  // Lấy dữ liệu từ localStorage, nếu chưa có thì tạo dữ liệu mẫu với năm đúng
  const [plans, setPlans] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Lỗi khi parse dữ liệu từ localStorage:", e);
        return [];
      }
    }

    // DỮ LIỆU MẪU MẶC ĐỊNH - TỰ ĐỘNG DÙNG NĂM KẾ HOẠCH
    return [
      {
        id: 1,
        name: "Chuyển đổi số toàn diện",
        department: "Công nghệ Thông tin",
        company: "Lotus Group",
        year: planYear, // 2026
        start: "01/2026",
        end: "12/2026",
        progress: 45,
        status: "Đang triển khai",
      },
      {
        id: 2,
        name: "Mở rộng thị trường quốc tế",
        department: "Kinh doanh",
        company: "Lotus Group",
        year: planYear, // 2026
        start: "03/2026",
        end: "11/2026",
        progress: 20,
        status: "Đang triển khai",
      },
    ];
  });

  // Lưu vào localStorage mỗi khi plans thay đổi
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(plans));
  }, [plans]);

  const handleBack = () => {
    setMode("list");
    setSelectedPlan(null);
  };

  // Thêm kế hoạch mới - TỰ ĐỘNG GÁN NĂM KẾ HOẠCH
  const handleAddPlan = (newPlan) => {
    const plan = {
      id: Date.now(),
      progress: 0,
      status: "Đang triển khai",
      year: planYear, // ← Quan trọng: luôn là năm kế hoạch
      ...newPlan,
    };
    setPlans((prev) => [plan, ...prev]);
    handleBack();
  };

  const handleUpdatePlan = (updatedPlan) => {
    setPlans((prev) =>
      prev.map((p) => (p.id === updatedPlan.id ? updatedPlan : p))
    );
    handleBack();
  };

  // Xử lý xóa kế hoạch
  const handleDeletePlan = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa kế hoạch này không?")) {
      setPlans((prev) => prev.filter((p) => p.id !== id));
    }
  };

  // Lấy danh sách năm duy nhất để lọc
  const availableYears = [...new Set(plans.map((p) => p.year))].sort(
    (a, b) => b - a
  );

  // Lọc kế hoạch theo tìm kiếm và năm
  const filteredPlans = plans.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.company.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesYear =
      selectedYear === "all" || p.year === parseInt(selectedYear);

    return matchesSearch && matchesYear;
  });

  // Thống kê KPI
  const stats = {
    total: filteredPlans.length,
    inProgress: filteredPlans.filter((p) => p.status === "Đang triển khai").length,
    completed: filteredPlans.filter((p) => p.status === "Hoàn thành").length,
    avgProgress:
      filteredPlans.length > 0
        ? Math.round(
            filteredPlans.reduce((sum, p) => sum + p.progress, 0) /
              filteredPlans.length
          )
        : 0,
  };

  if (mode === "form") {
    return (
      <DevelopmentPlanForm
        plan={selectedPlan}
        onSubmit={selectedPlan ? handleUpdatePlan : handleAddPlan}
        onCancel={handleBack}
      />
    );
  }

  if (mode === "detail" && selectedPlan) {
    return (
      <DevelopmentPlanDetail plan={selectedPlan} onBack={handleBack} />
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
                  <Map className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Kế hoạch phát triển
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Quản lý kế hoạch chiến lược của công ty và phòng ban
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedPlan(null);
                setMode("form");
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm kế hoạch mới
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Map className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng kế hoạch</p>
              <p className="text-xs font-medium text-blue-600">Đang quản lý</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.inProgress}</div>
              <p className="text-sm font-medium text-slate-600">Đang triển khai</p>
              <p className="text-xs font-medium text-blue-600">Hoạt động tích cực</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.completed}</div>
              <p className="text-sm font-medium text-slate-600">Đã hoàn thành</p>
              <p className="text-xs font-medium text-emerald-600">Kế hoạch thành công</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-purple-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.avgProgress}%</div>
              <p className="text-sm font-medium text-slate-600">Tiến độ trung bình</p>
              <p className="text-xs font-medium text-purple-600">Toàn bộ kế hoạch</p>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm kế hoạch theo tên, phòng ban hoặc công ty..."
              className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="relative sm:w-48">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-all appearance-none cursor-pointer font-medium"
            >
              <option value="all">Tất cả năm</option>
              {availableYears.map((year) => (
                <option key={year} value={year}>
                  Năm {year}
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg
                className="w-5 h-5 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Tên kế hoạch
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Phòng ban
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Công ty
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Năm
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredPlans.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Map className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">
                        Không có kế hoạch nào
                      </p>
                      <p className="text-slate-500 text-sm mt-1">
                        Nhấn "Thêm kế hoạch mới" để bắt đầu
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredPlans.map((plan) => (
                    <tr
                      key={plan.id}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">
                          {plan.name}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {plan.start} → {plan.end}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">
                          {plan.department}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">
                          {plan.company}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                          {plan.year}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setSelectedPlan(plan);
                              setMode("detail");
                            }}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedPlan(plan);
                              setMode("form");
                            }}
                            className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePlan(plan.id)}
                            className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                            title="Xóa kế hoạch"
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