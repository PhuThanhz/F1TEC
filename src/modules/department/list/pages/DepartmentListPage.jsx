import { useState, useEffect } from "react";
import DepartmentForm from "../components/DepartmentForm";
import DepartmentDetail from "../components/DepartmentDetail";
import { 
  Building2, 
  Plus, 
  Search, 
  Eye, 
  Edit2, 
  Trash2,
  Briefcase,
  Building,
  AlertTriangle
} from "lucide-react";

const LOCAL_STORAGE_KEY_COMPANIES = "department_companies";
const LOCAL_STORAGE_KEY_DEPARTMENTS = "department_departments";

// Dữ liệu mẫu tối giản: 2 công ty + 2 phòng ban (Nhân sự & Tài chính)
const DEFAULT_COMPANIES = [
  { id: 1, name: "Công ty Cổ phần chế biến thực phẩm Hoa Sen Việt" },
  { id: 2, name: "Lê Mây" },
];

const DEFAULT_DEPARTMENTS = [
  { id: 1, code: "HR", name: "Hành Chính Nhân Sự", companyId: 1 },
  { id: 2, code: "FIN", name: "Tài chính", companyId: 2 },
];

export default function DepartmentListPage() {
  const [mode, setMode] = useState("list");
  const [selectedDept, setSelectedDept] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showClearAllModal, setShowClearAllModal] = useState(false);
  const [longPressTimer, setLongPressTimer] = useState(null);

  const [companies, setCompanies] = useState([]);
  const [departments, setDepartments] = useState([]);

  // Load từ localStorage, nếu trống thì dùng dữ liệu mẫu
  useEffect(() => {
    const savedCompanies = localStorage.getItem(LOCAL_STORAGE_KEY_COMPANIES);
    const savedDepartments = localStorage.getItem(LOCAL_STORAGE_KEY_DEPARTMENTS);

    if (savedCompanies && JSON.parse(savedCompanies).length > 0) {
      setCompanies(JSON.parse(savedCompanies));
    } else {
      setCompanies(DEFAULT_COMPANIES);
      localStorage.setItem(LOCAL_STORAGE_KEY_COMPANIES, JSON.stringify(DEFAULT_COMPANIES));
    }

    if (savedDepartments && JSON.parse(savedDepartments).length > 0) {
      setDepartments(JSON.parse(savedDepartments));
    } else {
      setDepartments(DEFAULT_DEPARTMENTS);
      localStorage.setItem(LOCAL_STORAGE_KEY_DEPARTMENTS, JSON.stringify(DEFAULT_DEPARTMENTS));
    }
  }, []);

  // Đồng bộ tự động khi thay đổi
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_COMPANIES, JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY_DEPARTMENTS, JSON.stringify(departments));
  }, [departments]);

  const handleAdd = (newDept) => {
    const dept = { id: Date.now(), ...newDept };
    setDepartments((prev) => [dept, ...prev]);
    setMode("list");
  };

  const handleUpdate = (updatedDept) => {
    setDepartments((prev) =>
      prev.map((d) => (d.id === updatedDept.id ? updatedDept : d))
    );
    setMode("list");
    setSelectedDept(null);
  };

  const handleDelete = (id) => {
    setDepartments((prev) => prev.filter((d) => d.id !== id));
    setShowDeleteModal(null);
  };

  // Khôi phục dữ liệu mẫu (bền vững sau refresh)
  const handleClearAllData = () => {
    localStorage.setItem(LOCAL_STORAGE_KEY_COMPANIES, JSON.stringify(DEFAULT_COMPANIES));
    localStorage.setItem(LOCAL_STORAGE_KEY_DEPARTMENTS, JSON.stringify(DEFAULT_DEPARTMENTS));

    setCompanies(DEFAULT_COMPANIES);
    setDepartments(DEFAULT_DEPARTMENTS);

    setShowClearAllModal(false);
    alert("Đã khôi phục dữ liệu mẫu (Nhân sự & Tài chính) thành công! 🎉");
  };

  const getCompanyName = (companyId) => {
    return companies.find(c => c.id === companyId)?.name || "N/A";
  };

  const filteredDepartments = departments.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const summary = {
    total: departments.length,
    companies: [...new Set(departments.map(d => d.companyId))].length
  };

  const handleMouseDown = () => {
    const timer = setTimeout(() => setShowClearAllModal(true), 3000);
    setLongPressTimer(timer);
  };

  const handleMouseUp = () => {
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  if (mode === "form") {
    return (
      <DepartmentForm
        companies={companies}
        department={selectedDept}
        onSubmit={selectedDept ? handleUpdate : handleAdd}
        onCancel={() => {
          setMode("list");
          setSelectedDept(null);
        }}
      />
    );
  }

  if (mode === "detail" && selectedDept) {
    return (
      <DepartmentDetail
        department={selectedDept}
        companyName={getCompanyName(selectedDept.companyId)}
        onBack={() => {
          setMode("list");
          setSelectedDept(null);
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
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Quản lý Phòng ban
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Quản lý thông tin và cơ cấu tổ chức phòng ban (dữ liệu lưu localStorage)
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setSelectedDept(null);
                  setMode("form");
                }}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleMouseDown}
                onTouchEnd={handleMouseUp}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
              >
                <Plus className="w-5 h-5" />
                Thêm phòng ban
              </button>
              {showClearAllModal && (
                <button
                  onClick={handleClearAllData}
                  className="px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl shadow-lg shadow-red-500/30 transition-all flex items-center gap-2"
                >
                  <AlertTriangle className="w-5 h-5" />
                  Khôi phục dữ liệu mẫu
                </button>
              )}
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-purple-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{summary.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng phòng ban</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Building2 className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{summary.companies}</div>
              <p className="text-sm font-medium text-slate-600">Công ty liên kết</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm phòng ban theo tên hoặc mã..."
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
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">Mã</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">Tên phòng ban</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">Thuộc công ty</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDepartments.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Briefcase className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Không tìm thấy phòng ban</p>
                      <p className="text-slate-500 text-sm mt-1">Thử tìm kiếm với từ khóa khác hoặc thêm mới</p>
                    </td>
                  </tr>
                ) : (
                  filteredDepartments.map((dept) => (
                    <tr key={dept.id} className="hover:bg-slate-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="inline-flex px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-bold">
                          {dept.code}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-900">{dept.name}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-700">
                          <Building className="w-4 h-4 text-slate-400" />
                          <span className="text-sm">{getCompanyName(dept.companyId)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => { setSelectedDept(dept); setMode("detail"); }}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => { setSelectedDept(dept); setMode("form"); }}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors"
                            title="Chỉnh sửa"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShowDeleteModal(dept.id)}
                            className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                            title="Xóa"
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

        {/* Modal xóa */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Trash2 className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">
                Xác nhận xóa phòng ban
              </h3>
              <p className="text-slate-600 text-center mb-8">
                Bạn có chắc chắn muốn xóa phòng ban này không? Hành động này không thể hoàn tác.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="flex-1 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={() => handleDelete(showDeleteModal)}
                  className="flex-1 px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl shadow-lg shadow-red-500/30 transition-all"
                >
                  Xóa phòng ban
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}