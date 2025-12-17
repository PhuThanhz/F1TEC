import { useState } from "react";
import DepartmentMemberForm from "../components/DepartmentMemberForm";
import DepartmentMemberDetail from "../components/DepartmentMemberDetail";
import { 
  Users,
  Search,
  Eye,
  Edit2,
  Trash2,
  Plus,
  UserCircle,
  Building2,
  Briefcase,
  Shield
} from "lucide-react";

export default function DepartmentMembersPage() {
  const [mode, setMode] = useState("list");
  const [selectedMember, setSelectedMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showDeleteModal, setShowDeleteModal] = useState(null);

  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Nguyễn Văn A",
      role: "Manager",
      dept: "Nhân sự",
      company: "Công ty A",
      email: "nguyenvana@company.com"
    },
    {
      id: 2,
      name: "Trần Văn B",
      role: "Developer",
      dept: "Công nghệ",
      company: "Công ty A",
      email: "tranvanb@company.com"
    },
    {
      id: 3,
      name: "Lê Thị C",
      role: "Team Lead",
      dept: "Kinh doanh",
      company: "Công ty B",
      email: "lethic@company.com"
    },
    {
      id: 4,
      name: "Phạm Văn D",
      role: "Specialist",
      dept: "Marketing",
      company: "Công ty A",
      email: "phamvand@company.com"
    },
  ]);

  const handleAddMember = (newMember) => {
    const member = { id: Date.now(), ...newMember };
    setMembers((prev) => [member, ...prev]);
    setMode("list");
  };

  const handleUpdateMember = (updatedMember) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === updatedMember.id ? updatedMember : m))
    );
    setMode("list");
    setSelectedMember(null);
  };

  const handleDelete = (id) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
    setShowDeleteModal(null);
  };

  // Filter members
  const filteredMembers = members.filter((m) =>
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.dept.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate stats
  const stats = {
    total: members.length,
    companies: [...new Set(members.map(m => m.company))].length,
    departments: [...new Set(members.map(m => m.dept))].length,
    managers: members.filter(m => m.role.toLowerCase().includes('manager') || m.role.toLowerCase().includes('lead')).length
  };

  if (mode === "form") {
    return (
      <DepartmentMemberForm
        member={selectedMember}
        onSubmit={selectedMember ? handleUpdateMember : handleAddMember}
        onCancel={() => {
          setMode("list");
          setSelectedMember(null);
        }}
      />
    );
  }

  if (mode === "detail" && selectedMember) {
    return (
      <DepartmentMemberDetail
        member={selectedMember}
        onBack={() => {
          setMode("list");
          setSelectedMember(null);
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
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  Nhân sự Phòng ban
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                Quản lý danh sách nhân viên và vai trò theo từng phòng ban
              </p>
            </div>
            <button
              onClick={() => {
                setSelectedMember(null);
                setMode("form");
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
              Thêm nhân sự
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-5 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
              <p className="text-sm font-medium text-slate-600">Tổng nhân sự</p>
              <p className="text-xs font-medium text-blue-600">Đang hoạt động</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Building2 className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.companies}</div>
              <p className="text-sm font-medium text-slate-600">Công ty</p>
              <p className="text-xs font-medium text-emerald-600">Đang quản lý</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-violet-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.departments}</div>
              <p className="text-sm font-medium text-slate-600">Phòng ban</p>
              <p className="text-xs font-medium text-violet-600">Đa dạng vị trí</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-amber-200 transition-all duration-300 group">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2.5 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-md text-white group-hover:scale-110 transition-transform duration-200">
                <Shield className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-slate-900">{stats.managers}</div>
              <p className="text-sm font-medium text-slate-600">Quản lý</p>
              <p className="text-xs font-medium text-amber-600">Manager & Lead</p>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Tìm kiếm nhân sự theo tên, phòng ban, công ty hoặc vai trò..."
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
                    Tên nhân sự
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Công ty
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Phòng ban
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Vai trò
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMembers.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-12 text-center">
                      <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-3">
                        <Users className="w-8 h-8 text-slate-400" />
                      </div>
                      <p className="text-slate-600 font-medium">Không tìm thấy nhân sự</p>
                      <p className="text-slate-500 text-sm mt-1">Thử tìm kiếm với từ khóa khác</p>
                    </td>
                  </tr>
                ) : (
                  filteredMembers.map((member) => (
                    <tr
                      key={member.id}
                      className="hover:bg-slate-50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-md">
                            {member.name.charAt(0)}
                          </div>
                          <div>
                            <div className="font-semibold text-slate-900">{member.name}</div>
                            {member.email && (
                              <div className="text-xs text-slate-500">{member.email}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg">
                          <Building2 className="w-3.5 h-3.5 text-slate-500" />
                          <span className="text-sm font-medium text-slate-700">{member.company}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-violet-50 rounded-lg">
                          <Briefcase className="w-3.5 h-3.5 text-violet-600" />
                          <span className="text-sm font-medium text-violet-700">{member.dept}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-50 rounded-lg">
                          <Shield className="w-3.5 h-3.5 text-blue-600" />
                          <span className="text-sm font-medium text-blue-700">{member.role}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setSelectedMember(member);
                              setMode("detail");
                            }}
                            className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors group/view"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4 group-hover/view:scale-110 transition-transform" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedMember(member);
                              setMode("form");
                            }}
                            className="p-2 hover:bg-amber-50 text-amber-600 rounded-lg transition-colors group/edit"
                            title="Chỉnh sửa"
                          >
                            <Edit2 className="w-4 h-4 group-hover/edit:scale-110 transition-transform" />
                          </button>
                          <button
                            onClick={() => setShowDeleteModal(member.id)}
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
                Xác nhận xóa nhân sự
              </h3>
              <p className="text-slate-600 text-center mb-8 leading-relaxed">
                Bạn có chắc chắn muốn xóa nhân sự này không? Hành động này không thể hoàn tác.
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
                  Xóa nhân sự
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}