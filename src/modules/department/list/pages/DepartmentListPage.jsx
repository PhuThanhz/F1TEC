import { useState } from "react";
import DepartmentForm from "../components/DepartmentForm";
import DepartmentDetail from "../components/DepartmentDetail";
import { 
  Building2, 
  Users, 
  Plus, 
  Search, 
  Eye, 
  Edit2, 
  Trash2,
  Briefcase,
  UserCircle,
  Building
} from "lucide-react";

export default function DepartmentListPage() {
  const [mode, setMode] = useState("list"); // "list" | "form" | "detail"
  const [selectedDept, setSelectedDept] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  const [companies] = useState([
    { id: 1, name: "Công ty A" },
    { id: 2, name: "Công ty B" },
  ]);

  const [departments, setDepartments] = useState([
    {
      id: 1,
      code: "HR",
      name: "Nhân sự",
      head: "Nguyễn Văn A",
      members: 12,
      companyId: 1,
    },
    {
      id: 2,
      code: "IT",
      name: "Công nghệ",
      head: "Trần Văn B",
      members: 18,
      companyId: 2,
    },
    {
      id: 3,
      code: "SALE",
      name: "Kinh doanh",
      head: "Lê Văn C",
      members: 25,
      companyId: 1,
    },
    {
      id: 4,
      code: "MKT",
      name: "Marketing",
      head: "Phạm Thị D",
      members: 15,
      companyId: 1,
    },
  ]);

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

  // Get company name by ID
  const getCompanyName = (companyId) => {
    return companies.find(c => c.id === companyId)?.name || "N/A";
  };

  // Filter departments
  const filteredDepartments = departments.filter((d) =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.head.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate summary stats
  const summary = {
    total: departments.length,
    totalMembers: departments.reduce((sum, d) => sum + d.members, 0),
    companies: [...new Set(departments.map(d => d.companyId))].length
  };

  // Hiển thị form thêm hoặc sửa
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

  // Hiển thị chi tiết
  if (mode === "detail" && selectedDept) {
    return (
      <DepartmentDetail
        department={selectedDept}
        onBack={() => {
          setMode("list");
          setSelectedDept(null);
        }}
      />
    );
  }

  // === Hiển thị danh sách ===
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
                Quản lý thông tin và cơ cấu tổ chức phòng ban
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedDept(null);
                setMode("form");
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm phòng ban
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{summary.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng phòng ban</p>
              <p className="text-xs font-medium text-blue-600">Đang hoạt động</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{summary.totalMembers}</div>
              <p className="text-sm font-medium text-slate-600">Tổng nhân sự</p>
              <p className="text-xs font-medium text-blue-600">Trên toàn bộ phòng ban</p>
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
              <p className="text-xs font-medium text-blue-600">Đang quản lý</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm phòng ban theo tên, mã, hoặc trưởng phòng..."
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
                    Mã
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Tên phòng ban
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Thuộc công ty
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Trưởng phòng
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Nhân sự
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredDepartments.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Briefcase className="w-8 h-8 text-slate-400" />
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
                        <div className="inline-flex px-2.5 py-1 bg-blue-100 text-blue-700 rounded-lg text-sm font-bold">
                          {dept.code}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900">{dept.name}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-700">
                          <Building className="w-4 h-4 text-slate-400" />
                          <span className="text-sm">{getCompanyName(dept.companyId)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-700">
                          <UserCircle className="w-4 h-4 text-slate-400" />
                          <span className="text-sm">{dept.head}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-slate-400" />
                          <span className="text-sm font-semibold text-slate-900">{dept.members}</span>
                          <span className="text-xs text-slate-500">người</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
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
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors group/edit"
                            title="Chỉnh sửa"
                          >
                            <Edit2 className="w-4 h-4 group-hover/edit:scale-110 transition-transform" />
                          </button>
                          <button
                            onClick={() => setShowDeleteModal(dept.id)}
                            className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors group/delete"
                            title="Xóa"
                          >
                            <Trash2 className="w-4 h-4 group-hover/delete:scale-110 transition-transform" />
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

        {/* Delete Modal */}
        {showDeleteModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
              <div className="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Trash2 className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 text-center mb-3">
                Xác nhận xóa phòng ban
              </h3>
              <p className="text-slate-600 text-center mb-8 leading-relaxed">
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