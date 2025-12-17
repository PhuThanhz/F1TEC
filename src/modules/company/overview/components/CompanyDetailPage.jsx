export default function CompanyDetailPage({ company, onBack }) {
  if (!company) return null;

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50 space-y-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Chi tiết công ty – {company.name}
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Thông tin tổng quan, phòng ban và hiệu suất hoạt động
          </p>
        </div>
        <button
          onClick={onBack}
          className="border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-100"
        >
          ← Quay lại
        </button>
      </header>

      {/* Thông tin công ty */}
      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-semibold text-slate-700 mb-2">
          🏢 Thông tin cơ bản
        </h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <strong>Tên công ty:</strong> {company.name}
          </div>
          <div>
            <strong>Người quản lý:</strong> {company.manager}
          </div>
          <div>
            <strong>Số nhân sự:</strong> {company.employees}
          </div>
          <div>
            <strong>Trạng thái:</strong>{" "}
            <span
              className={`px-2 py-1 rounded-full text-xs font-medium ${
                company.status === "Hoạt động"
                  ? "bg-green-100 text-green-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {company.status}
            </span>
          </div>
          <div>
            <strong>Lĩnh vực:</strong> Công nghệ thông tin
          </div>
          <div>
            <strong>Năm thành lập:</strong> 2018
          </div>
          <div className="col-span-2">
            <strong>Địa chỉ:</strong> 123 Nguyễn Văn Cừ, Q.5, TP.HCM
          </div>
        </div>
      </section>

      {/* Hiệu suất & chiến lược */}
      <section className="rounded-xl border bg-white p-6 shadow-sm space-y-2">
        <h2 className="text-base font-semibold text-slate-700 mb-3">
          📊 Hiệu suất & chiến lược
        </h2>
        <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
          <li>4 chiến lược đang triển khai</li>
          <li>12 mục tiêu công ty đang theo dõi</li>
          <li>8 phòng ban hoạt động</li>
          <li>Tỷ lệ hoàn thành tổng: 72%</li>
        </ul>
      </section>

      {/* Danh sách phòng ban */}
      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-base font-semibold text-slate-700 mb-4">
          👥 Phòng ban trực thuộc
        </h2>
        <table className="w-full text-sm border-t">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left py-2 px-3">Tên phòng ban</th>
              <th className="text-left py-2 px-3">Trưởng phòng</th>
              <th className="text-left py-2 px-3">Nhân sự</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t hover:bg-slate-50">
              <td className="py-2 px-3">Phòng Công nghệ</td>
              <td className="py-2 px-3">Lê Minh Khoa</td>
              <td className="py-2 px-3">25</td>
            </tr>
            <tr className="border-t hover:bg-slate-50">
              <td className="py-2 px-3">Phòng Kinh doanh</td>
              <td className="py-2 px-3">Nguyễn Hoàng</td>
              <td className="py-2 px-3">18</td>
            </tr>
            <tr className="border-t hover:bg-slate-50">
              <td className="py-2 px-3">Phòng Nhân sự</td>
              <td className="py-2 px-3">Trần Mai Anh</td>
              <td className="py-2 px-3">12</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
