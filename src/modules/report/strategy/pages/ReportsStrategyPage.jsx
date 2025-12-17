import { useState } from "react";

export default function ReportsStrategyPage() {
  const [strategies] = useState([
    {
      id: 1,
      goal: "Tăng trưởng doanh thu",
      kpi: "Tăng 20% năm 2025",
      progress: "On track",
      owner: "Phòng Kinh doanh",
    },
    {
      id: 2,
      goal: "Cải thiện năng suất vận hành",
      kpi: "Giảm chi phí 10%",
      progress: "Chậm tiến độ",
      owner: "Phòng Công nghệ",
    },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8 space-y-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-800">
          Báo cáo chiến lược
        </h1>
        <p className="text-slate-500 mt-1">
          Theo dõi tiến độ thực hiện các mục tiêu chiến lược của công ty
        </p>
      </header>

      <section className="rounded-xl border bg-white p-6 shadow-sm">
        <table className="w-full text-sm border-t">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="text-left py-2 px-3">Mục tiêu</th>
              <th className="text-left py-2 px-3">KPI / Target</th>
              <th className="text-left py-2 px-3">Tiến độ</th>
              <th className="text-left py-2 px-3">Phụ trách</th>
            </tr>
          </thead>
          <tbody>
            {strategies.map((s) => (
              <tr key={s.id} className="border-t hover:bg-slate-50">
                <td className="py-2 px-3 font-medium">{s.goal}</td>
                <td className="py-2 px-3">{s.kpi}</td>
                <td className="py-2 px-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      s.progress === "On track"
                        ? "bg-green-100 text-green-700"
                        : s.progress === "Chậm tiến độ"
                        ? "bg-red-100 text-red-700"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {s.progress}
                  </span>
                </td>
                <td className="py-2 px-3">{s.owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
