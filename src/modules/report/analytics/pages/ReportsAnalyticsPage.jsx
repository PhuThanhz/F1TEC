import { useState } from "react";

export default function ReportsAnalyticsPage() {
  const [analytics] = useState([
    { id: 1, metric: "Hiệu suất trung bình", value: "92%", trend: "Tăng", department: "Công nghệ" },
    { id: 2, metric: "Mức độ hoàn thành mục tiêu", value: "85%", trend: "Ổn định", department: "Kinh doanh" },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-800">Phân tích báo cáo</h1>
        <p className="text-slate-500 mt-1">Các chỉ số phân tích hiệu suất, KPI và xu hướng chiến lược</p>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <table className="w-full text-sm border-t">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left py-2 px-3">Chỉ số</th>
              <th className="text-left py-2 px-3">Giá trị</th>
              <th className="text-left py-2 px-3">Xu hướng</th>
              <th className="text-left py-2 px-3">Phòng ban</th>
            </tr>
          </thead>
          <tbody>
            {analytics.map((a) => (
              <tr key={a.id} className="border-t hover:bg-slate-50">
                <td className="py-2 px-3 font-medium">{a.metric}</td>
                <td className="py-2 px-3">{a.value}</td>
                <td className="py-2 px-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    a.trend === "Tăng"
                      ? "bg-green-100 text-green-700"
                      : a.trend === "Giảm"
                      ? "bg-red-100 text-red-700"
                      : "bg-blue-100 text-blue-700"
                  }`}>
                    {a.trend}
                  </span>
                </td>
                <td className="py-2 px-3">{a.department}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
