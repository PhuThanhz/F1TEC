// src/pages/DepartmentSwotPage.jsx
import { useState, useEffect } from "react";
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
  Target,
  Trash2,
} from "lucide-react";

export default function DepartmentSwotPage() {
  const [mode, setMode] = useState("list"); // "list" | "form" | "detail"
  const [selectedDept, setSelectedDept] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState("all");

  // Modal xác nhận xóa
  const [deleteTarget, setDeleteTarget] = useState(null);

  // Load danh sách phòng ban từ localStorage
  const [departments, setDepartments] = useState(() => {
    const saved = localStorage.getItem("swotDepartments");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Lỗi parse dữ liệu phòng ban:", e);
        return [];
      }
    }

    // DỮ LIỆU MẶC ĐỊNH CHỈ CÓ DUY NHẤT 1 PHÒNG BAN
    return [
      {
        id: 1,
        name: "Hành chính Nhân sự",
        company: "Lotus Group",
        analyzed: true,     // Đã phân tích hoàn tất
        year: 2026,
      },
    ];
  });

  // Lưu vào localStorage mỗi khi danh sách thay đổi
  useEffect(() => {
    localStorage.setItem("swotDepartments", JSON.stringify(departments));
  }, [departments]);

  const handleBack = () => {
    setMode("list");
    setSelectedDept(null);
  };

  const handleSaveSuccess = () => {
    handleBack();
  };

  // XÓA HOÀN TOÀN phòng ban + dữ liệu SWOT
  const handleDeleteDepartment = (dept) => {
    if (!dept?.id) return;

    // Xóa dữ liệu SWOT liên quan (nếu có)
    localStorage.removeItem(`swotData_${dept.id}`);

    // Xóa phòng ban khỏi danh sách
    setDepartments((prev) => prev.filter((d) => d.id !== dept.id));

    // Đóng modal
    setDeleteTarget(null);
  };

  // Lấy các năm duy nhất để lọc
  const availableYears = [...new Set(departments.map((d) => d.year))].sort((a, b) => b - a);

  // Lọc theo tìm kiếm và năm
  const filteredDepartments = departments.filter((d) => {
    const matchesSearch =
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = selectedYear === "all" || d.year === parseInt(selectedYear);
    return matchesSearch && matchesYear;
  });

  // Tính toán KPI
  const stats = {
    total: filteredDepartments.length,
    analyzed: filteredDepartments.filter((d) => d.analyzed).length,
    pending: filteredDepartments.filter((d) => !d.analyzed).length,
    completionRate:
      filteredDepartments.length > 0
        ? Math.round(
            (filteredDepartments.filter((d) => d.analyzed).length / filteredDepartments.length) * 100
          )
        : 0,
  };

  // Render Form hoặc Detail
  if (mode === "form") {
    return (
      <DepartmentSwotForm
        department={selectedDept}
        onBack={handleBack}
        onSave={handleSaveSuccess}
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

  // Trang danh sách chính
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Modal xác nhận xóa */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-red-100 rounded-xl">
                <Trash2 className="w-8 h-8 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Xóa phòng ban khỏi danh sách?
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Phòng ban: <strong>{deleteTarget.name}</strong> - {deleteTarget.company} ({deleteTarget.year})
                </p>
              </div>
            </div>
            <p className="text-sm text-red-600 font-medium mb-6">
              ⚠️ Hành động này sẽ xóa vĩnh viễn phòng ban và toàn bộ dữ liệu SWOT (nếu có). Không thể khôi phục!
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-all"
              >
                Hủy
              </button>
              <button
                onClick={() => handleDeleteDepartment(deleteTarget)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-red-600 hover:bg-red-700 transition-all shadow-md hover:shadow-lg"
              >
                Xóa vĩnh viễn
              </button>
            </div>
          </div>
        </div>
      )}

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

        {/* Tìm kiếm & lọc năm */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm phòng ban theo tên hoặc công ty..."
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
                <option key={year} value={year}>Năm {year}</option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Bảng danh sách */}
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
                    Năm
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
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Target className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Không tìm thấy phòng ban</p>
                      <p className="text-slate-500 text-sm mt-1">
                        Thử tìm kiếm với từ khóa khác hoặc chọn năm khác
                      </p>
                    </td>
                  </tr>
                ) : (
                  filteredDepartments.map((dept) => (
                    <tr key={dept.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{dept.name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-slate-700">{dept.company}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium">
                          {dept.year}
                        </span>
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
                        <div className="flex items-center justify-end gap-3">
                          <button
                            onClick={() => setDeleteTarget(dept)}
                            className="p-2.5 hover:bg-red-50 text-red-600 rounded-xl transition-all"
                            title="Xóa phòng ban"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>

                          {dept.analyzed ? (
                            <>
                              <button
                                onClick={() => {
                                  setSelectedDept(dept);
                                  setMode("detail");
                                }}
                                className="p-2.5 hover:bg-blue-50 text-blue-600 rounded-xl transition-all"
                                title="Xem chi tiết"
                              >
                                <Eye className="w-5 h-5" />
                              </button>

                              <button
                                onClick={() => {
                                  setSelectedDept(dept);
                                  setMode("form");
                                }}
                                className="p-2.5 hover:bg-amber-50 text-amber-600 rounded-xl transition-all"
                                title="Chỉnh sửa"
                              >
                                <Edit2 className="w-5 h-5" />
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => {
                                setSelectedDept(dept);
                                setMode("form");
                              }}
                              className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all"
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