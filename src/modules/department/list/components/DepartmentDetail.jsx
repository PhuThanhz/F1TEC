// components/DepartmentDetail.jsx
import { ArrowLeft, Building2, Users, User, Hash } from "lucide-react";

export default function DepartmentDetail({ department, onBack }) {
  if (!department) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Quay lại danh sách
          </button>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-4 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-lg shadow-blue-500/30">
                <Building2 className="w-10 h-10 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">
                  {department.name}
                </h1>
                <p className="text-slate-600 mt-1">
                  Chi tiết thông tin phòng ban
                </p>
              </div>
            </div>

            {/* Badge công ty */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-xl font-semibold">
              <Building2 className="w-4 h-4" />
              {department.company}
            </div>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-8 space-y-8">
            {/* Thông tin cơ bản - Grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <Hash className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Mã phòng ban</p>
                    <p className="text-xl font-semibold text-slate-900">
                      {department.code || "Chưa có"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <User className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">Trưởng phòng</p>
                    <p className="text-xl font-semibold text-slate-900">
                      {department.head || "Chưa chỉ định"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-100 rounded-xl">
                    <Users className="w-6 h-6 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      Số lượng nhân sự
                    </p>
                    <p className="text-3xl font-bold text-slate-900">
                      {department.members || 0}
                    </p>
                    <p className="text-sm text-slate-500 mt-1">
                      Thành viên đang hoạt động
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Phần mở rộng (nếu sau này muốn thêm) */}
            {/* Ví dụ: Avatar trưởng phòng hoặc biểu đồ nhân sự */}
            {department.head && (
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
                  {department.head.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm text-slate-500">Trưởng phòng hiện tại</p>
                  <p className="text-lg font-semibold text-slate-900">
                    {department.head}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer actions (nếu cần thêm nút chỉnh sửa, xóa, v.v.) */}
        <div className="mt-8 flex justify-end">
          <button className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all duration-200">
            <User className="w-5 h-5" />
            Chỉnh sửa thông tin
          </button>
        </div>
      </div>
    </div>
  );
}