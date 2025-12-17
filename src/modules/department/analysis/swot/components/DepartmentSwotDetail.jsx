export default function DepartmentSwotDetail({ department, onBack }) {
  const sampleData = {
    Strengths: {
      "Tài chính": ["Dòng tiền ổn định", "Chi phí vận hành thấp"],
      "Khách hàng": ["Quan hệ tốt với đối tác lớn"],
    },
    Weaknesses: {
      "Quy trình": ["Chậm trong phê duyệt nội bộ"],
      "Nền tảng công nghệ": ["Thiếu hệ thống tự động hóa"],
    },
    Opportunities: {
      "Khách hàng": ["Thị trường mở rộng khu vực Đông Nam Á"],
    },
    Threats: {
      "Tài chính": ["Biến động tỷ giá USD"],
      "Khách hàng": ["Cạnh tranh tăng cao"],
    },
  };

  const blocks = [
    { key: "Strengths", title: "Điểm mạnh (Strengths)", color: "bg-blue-50" },
    { key: "Weaknesses", title: "Điểm yếu (Weaknesses)", color: "bg-rose-50" },
    { key: "Opportunities", title: "Cơ hội (Opportunities)", color: "bg-cyan-50" },
    { key: "Threats", title: "Thách thức (Threats)", color: "bg-amber-50" },
  ];

  return (
    <div className="min-h-screen px-8 py-8 bg-slate-50 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-slate-800">
            Chi tiết SWOT – {department.name}
          </h1>
          <p className="text-slate-500 mt-1">
            Xem lại nội dung SWOT đã được phân tích
          </p>
        </div>
        <button
          onClick={onBack}
          className="border border-slate-300 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-100"
        >
          ← Quay lại
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blocks.map((b) => (
          <div key={b.key} className={`rounded-xl border p-5 ${b.color}`}>
            <h2 className="font-semibold text-slate-800 mb-3">{b.title}</h2>

            {Object.keys(sampleData[b.key] || {}).length === 0 ? (
              <p className="text-slate-400 italic text-sm">Chưa có dữ liệu</p>
            ) : (
              Object.entries(sampleData[b.key]).map(([cat, items]) => (
                <div key={cat} className="mb-3">
                  <h3 className="text-sm font-medium text-slate-700 mb-1">{cat}</h3>
                  <ul className="list-disc pl-5 text-sm text-slate-600 space-y-1">
                    {items.map((i, index) => (
                      <li key={index}>{i}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
