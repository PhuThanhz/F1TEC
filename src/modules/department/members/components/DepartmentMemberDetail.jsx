// components/DepartmentMemberDetail.jsx
import { ArrowLeft, User, Building2, Briefcase, Building } from "lucide-react";

export default function DepartmentMemberDetail({ member, onBack }) {
  if (!member) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header - Nút quay lại */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Quay lại danh sách nhân sự
        </button>

        {/* Tiêu đề chính + Avatar */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-10">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-xl">
            {member.name.charAt(0).toUpperCase()}
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold text-slate-900">{member.name}</h1>
            <p className="text-lg text-slate-600 mt-1">{member.role || "Nhân viên"}</p>

            {/* Badge công ty & phòng ban */}
            <div className="flex flex-wrap gap-3 mt-4">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-medium">
                <Building2 className="w-4 h-4" />
                {member.company}
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-xl font-medium">
                <Building className="w-4 h-4" />
                {member.dept}
              </span>
            </div>
          </div>
        </div>

        {/* Card thông tin chi tiết */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Cột trái */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <User className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Họ và tên</p>
                    <p className="text-xl font-semibold text-slate-900">{member.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <Briefcase className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Vai trò / Chức vụ</p>
                    <p className="text-xl font-semibold text-slate-900">
                      {member.role || "Chưa xác định"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Cột phải */}
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <Building2 className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Công ty</p>
                    <p className="text-xl font-semibold text-slate-900">{member.company}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <Building className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Phòng ban</p>
                    <p className="text-xl font-semibold text-slate-900">{member.dept}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Phần mở rộng sau này (ví dụ: email, ngày vào, đánh giá, v.v.) */}
            {/* <div className="pt-6 border-t border-slate-100">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Thông tin bổ sung</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <p><strong>Email:</strong> {member.email || "Chưa cập nhật"}</p>
                <p><strong>Ngày vào công ty:</strong> {member.joinDate || "Chưa cập nhật"}</p>
              </div>
            </div> */}
          </div>
        </div>

        {/* Nút hành động (nếu cần) */}
        <div className="mt-8 flex justify-end gap-4">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all duration-200">
            <User className="w-5 h-5" />
            Chỉnh sửa thông tin
          </button>
        </div>
      </div>
    </div>
  );
}