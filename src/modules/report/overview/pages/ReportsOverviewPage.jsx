import { useState } from "react";

export default function ReportsOverviewPage() {
  const [reports] = useState([
    { id: 1, title: "Báo cáo tổng quan chiến lược 2025", type: "Chiến lược", company: "Công ty A", status: "Hoàn thành" },
    { id: 2, title: "Tổng hợp hiệu suất quý 3", type: "Hiệu suất", company: "Công ty B", status: "Đang cập nhật" },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">Tổng quan báo cáo</h1>
          <p className="text-slate-500 mt-1">Tổng hợp các báo cáo chiến lược, hiệu suất và phân tích của công ty</p>
        </div>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <table className="w-full text-sm border-t">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left py-2 px-3">Tiêu đề</th>
              <th className="text-left py-2 px-3">Loại báo cáo</th>
              <th className="text-left py-2 px-3">Công ty</th>
              <th className="text-left py-2 px-3">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-t hover:bg-slate-50">
                <td className="py-2 px-3 font-medium">{r.title}</td>
                <td className="py-2 px-3">{r.type}</td>
                <td className="py-2 px-3">{r.company}</td>
                <td className="py-2 px-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    r.status === "Hoàn thành"
                      ? "bg-green-100 text-green-700"
                      : "bg-amber-100 text-amber-700"
                  }`}>
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
