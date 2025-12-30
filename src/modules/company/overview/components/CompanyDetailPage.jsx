import { ArrowLeft, Building2, Users, Activity, Briefcase, Target, TrendingUp } from "lucide-react";

export default function CompanyDetailPage({ company, onBack }) {
  if (!company) return null;

  // Màu trạng thái
  const statusColor = {
    "Hoạt động": "bg-emerald-100 text-emerald-700",
    "Đang mở rộng": "bg-blue-100 text-blue-700",
    "Đang tái cấu trúc": "bg-amber-100 text-amber-700",
    "Tạm ngưng": "bg-slate-100 text-slate-700",
  }[company.status || "Hoạt động"] || "bg-slate-100 text-slate-700";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                {company.name}
              </h1>
              <p className="text-slate-600 mt-1">
                Thông tin chi tiết và hiệu suất hoạt động của công ty
              </p>
              <div className="flex items-center gap-4 mt-3">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold ${statusColor}`}>
                  <div className={`w-2 h-2 rounded-full ${statusColor.split(" ")[0].replace("text", "bg")}`} />
                  {company.status || "Hoạt động"}
                </span>
                <span className="text-sm text-slate-500">
                  {company.employees ? `${company.employees.toLocaleString()} nhân viên` : "Chưa cập nhật nhân sự"}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium rounded-xl shadow-sm hover:shadow transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Quay lại danh sách
          </button>
        </div>

        {/* Thông tin cơ bản */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Số lượng nhân viên</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {company.employees ? company.employees.toLocaleString() : "-"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-emerald-100 rounded-xl">
                <Briefcase className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Phòng ban</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {company.departments || 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-purple-100 rounded-xl">
                <Target className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Chiến lược & mục tiêu</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {company.strategies || 0} chiến lược • {company.goals || 0} mục tiêu
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tiến độ hoàn thành */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-3">
              <TrendingUp className="w-5 h-5 text-slate-600" />
              Tiến độ hoàn thành tổng thể
            </h2>
            <span className="text-3xl font-bold text-slate-900">
              {company.completion || 0}%
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${
                (company.completion || 0) >= 80
                  ? "bg-gradient-to-r from-emerald-500 to-emerald-600"
                  : (company.completion || 0) >= 60
                  ? "bg-gradient-to-r from-blue-500 to-blue-600"
                  : "bg-gradient-to-r from-amber-500 to-amber-600"
              }`}
              style={{ width: `${company.completion || 0}%` }}
            >
              <div className="h-full bg-white/20" />
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-3">
            {(company.completion || 0) >= 80
              ? "Hiệu suất xuất sắc"
              : (company.completion || 0) >= 60
              ? "Hiệu suất tốt"
              : "Cần cải thiện thêm"}
          </p>
        </div>

        {/* Danh sách phòng ban mẫu (có thể mở rộng sau) */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-5 flex items-center gap-3">
            <Activity className="w-5 h-5 text-slate-600" />
            Các phòng ban trực thuộc
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Phòng ban mẫu - bạn có thể thay bằng dữ liệu thực nếu có */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 hover:border-slate-200 transition-all">
              <h4 className="font-semibold text-slate-800 mb-1">Phòng Công nghệ</h4>
              <p className="text-sm text-slate-600">Trưởng phòng: Lê Minh Khoa</p>
              <p className="text-sm text-slate-500 mt-2">Nhân sự: 25 người</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 hover:border-slate-200 transition-all">
              <h4 className="font-semibold text-slate-800 mb-1">Phòng Kinh doanh</h4>
              <p className="text-sm text-slate-600">Trưởng phòng: Nguyễn Hoàng</p>
              <p className="text-sm text-slate-500 mt-2">Nhân sự: 18 người</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 hover:border-slate-200 transition-all">
              <h4 className="font-semibold text-slate-800 mb-1">Phòng Nhân sự</h4>
              <p className="text-sm text-slate-600">Trưởng phòng: Trần Mai Anh</p>
              <p className="text-sm text-slate-500 mt-2">Nhân sự: 12 người</p>
            </div>
            {/* Thêm các phòng ban khác nếu cần */}
          </div>

          {(!company.departments || company.departments === 0) && (
            <div className="text-center py-8">
              <div className="inline-flex p-4 bg-slate-100 rounded-2xl mb-4">
                <Briefcase className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-slate-500">Chưa có thông tin phòng ban</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}