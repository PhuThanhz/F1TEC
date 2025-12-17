import { useState } from "react";
import DepartmentSwotForm from "../components/DepartmentSwotForm";
import DepartmentSwotDetail from "../components/DepartmentSwotDetail";
import { 
  TrendingUp,
  Search,
  Eye,
  Edit2,
  FileText,
  CheckCircle2,
  AlertCircle,
  Target
} from "lucide-react";

export default function DepartmentSwotPage() {
  const [mode, setMode] = useState("list"); // "list" | "form" | "detail"
  const [selectedDept, setSelectedDept] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const [departments, setDepartments] = useState([
    { id: 1, name: "Nhân sự", company: "Công ty A", companyId: 1, analyzed: true },
    { id: 2, name: "Công nghệ", company: "Công ty A", companyId: 1, analyzed: false },
    { id: 3, name: "Kinh doanh", company: "Công ty B", companyId: 2, analyzed: true },
    { id: 4, name: "Tài chính", company: "Công ty B", companyId: 2, analyzed: false },
    { id: 5, name: "Marketing", company: "Công ty A", companyId: 1, analyzed: true },
    { id: 6, name: "Vận hành", company: "Công ty B", companyId: 2, analyzed: false },
  ]);

  const handleBack = () => {
    setMode("list");
    setSelectedDept(null);
  };

  const handleCreateNew = () => {
    // Mode để chọn department từ list có sẵn
    setMode("select");
  };

  // Filter departments
  const filteredDepartments = departments.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate stats
  const stats = {
    total: departments.length,
    analyzed: departments.filter(d => d.analyzed).length,
    pending: departments.filter(d => !d.analyzed).length,
    completionRate: Math.round((departments.filter(d => d.analyzed).length / departments.length) * 100)
  };

  if (mode === "form") {
    return (
      <DepartmentSwotForm
        department={selectedDept}
        onBack={handleBack}
        onSave={(deptId, newDept) => {
          if (newDept) {
            // Create new SWOT for existing department
            setDepartments((prev) =>
              prev.map((d) => (d.id === newDept.id ? { ...d, analyzed: true } : d))
            );
          } else if (deptId) {
            // Update existing SWOT
            setDepartments((prev) =>
              prev.map((d) => (d.id === deptId ? { ...d, analyzed: true } : d))
            );
          }
          handleBack();
        }}
      />
    );
  }

  if (mode === "detail" && selectedDept) {
    return (
      <DepartmentSwotDetail
        department={selectedDept}
        onBack={handleBack}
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
                  Phân tích SWOT Phòng ban
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Đánh giá điểm mạnh, điểm yếu, cơ hội và thách thức của từng phòng ban
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedDept(null);
                setMode("form");
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <FileText className="w-5 h-5" />
              Tạo SWOT mới
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <FileText className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng phòng ban</p>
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
              <div className="text-3xl font-bold text-slate-900">{stats.analyzed}</div>
              <p className="text-sm font-medium text-slate-600">Đã phân tích</p>
              <p className="text-xs font-medium text-emerald-600">Hoàn tất SWOT</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-amber-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <AlertCircle className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.pending}</div>
              <p className="text-sm font-medium text-slate-600">Chưa phân tích</p>
              <p className="text-xs font-medium text-amber-600">Cần hoàn thành</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.completionRate}%</div>
              <p className="text-sm font-medium text-slate-600">Tỷ lệ hoàn thành</p>
              <p className="text-xs font-medium text-blue-600">Mục tiêu: 100%</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm phòng ban theo tên hoặc công ty..."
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
                    Công ty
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
                {filteredDepartments.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Target className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Không tìm thấy phòng ban</p>
                      <p className="text-slate-500 text-sm mt-1">Thử tìm kiếm với từ khóa khác</p>
                    </td>
                  </tr>
                ) : (
                  filteredDepartments.map((dept) => (
                    <tr
                      key={dept.id}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{dept.name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">{dept.company}</div>
                      </td>
                      <td className="px-6 py-4">
                        {dept.analyzed ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Đã phân tích
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 text-amber-700 rounded-lg text-xs font-semibold">
                            <AlertCircle className="w-3.5 h-3.5" />
                            Chưa phân tích
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {dept.analyzed ? (
                            <>
                              <button
                                onClick={() => {
                                  setSelectedDept(dept);
                                  setMode("detail");
                                }}
                                className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors group/view"
                                title="Xem chi tiết"
                              >
                                <Eye className="w-4 h-4 group-hover/view:scale-110 transition-transform" />
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedDept(dept);
                                  setMode("form");
                                }}
                                className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors group/edit"
                                title="Chỉnh sửa"
                              >
                                <Edit2 className="w-4 h-4 group-hover/edit:scale-110 transition-transform" />
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => {
                                setSelectedDept(dept);
                                setMode("form");
                              }}
                              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all"
                            >
                              <FileText className="w-4 h-4" />
                              Phân tích SWOT
                            </button>
                          )}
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