// src/components/DepartmentSwotDetail.jsx
import { useState, useEffect } from 'react';
import { 
  ArrowLeft, TrendingUp, TrendingDown, Target, AlertTriangle, BarChart3, 
  DollarSign, Users, Cpu, Download, Printer, Share2, FileText, Mail,
  ChevronDown, ChevronUp
} from 'lucide-react';
import DepartmentReviewDisplay from './DepartmentReviewDisplay';

export default function DepartmentSwotDetail({ department, onBack }) {
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [isSwotCollapsed, setIsSwotCollapsed] = useState(false);
  const [swotData, setSwotData] = useState(null); // Chứa cả swotData + reviewData
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!department?.id) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const saved = localStorage.getItem(`swotData_${department.id}`);
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setSwotData(parsed); // parsed có thể có swotData và reviewData
      } catch (error) {
        console.error('Lỗi parse dữ liệu SWOT:', error);
        setSwotData({});
      }
    } else {
      setSwotData({});
    }
    setIsLoading(false);
  }, [department?.id]);

  const getCategoryIcon = (category) => {
    const iconMap = {
      "Tài chính": DollarSign,
      "Khách hàng": Users,
      "Con người": Users,
      "Quy trình": BarChart3,
      "Công nghệ": Cpu,
    };
    return iconMap[category] || BarChart3;
  };

  const blocks = [
    { key: "Strengths", title: "Điểm Mạnh", titleEn: "Strengths", bgColor: "bg-gradient-to-br from-emerald-500 to-teal-600", lightBg: "bg-emerald-50", borderColor: "border-emerald-200", textColor: "text-emerald-700", icon: TrendingUp, accentColor: "bg-emerald-500" },
    { key: "Weaknesses", title: "Điểm Yếu", titleEn: "Weaknesses", bgColor: "bg-gradient-to-br from-rose-500 to-pink-600", lightBg: "bg-rose-50", borderColor: "border-rose-200", textColor: "text-rose-700", icon: TrendingDown, accentColor: "bg-rose-500" },
    { key: "Opportunities", title: "Cơ Hội", titleEn: "Opportunities", bgColor: "bg-gradient-to-br from-blue-500 to-indigo-600", lightBg: "bg-blue-50", borderColor: "border-blue-200", textColor: "text-blue-700", icon: Target, accentColor: "bg-blue-500" },
    { key: "Threats", title: "Thách Thức", titleEn: "Threats", bgColor: "bg-gradient-to-br from-amber-500 to-orange-600", lightBg: "bg-amber-50", borderColor: "border-amber-200", textColor: "text-amber-700", icon: AlertTriangle, accentColor: "bg-amber-500" },
  ];

  // Export functions (giữ nguyên, chỉ dùng swotData.swotData)
  const exportToExcel = () => {
    let csv = 'Phân Loại,Danh Mục,Nội Dung\n';
    blocks.forEach(block => {
      const data = swotData?.swotData?.[block.key] || {};
      Object.entries(data).forEach(([category, items]) => {
        (items || []).forEach(item => {
          csv += `"${block.title}","${category}","${item.replace(/"/g, '""')}"\n`;
        });
      });
    });
    
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SWOT_${department?.name || 'PhongBan'}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const exportToWord = () => {
    // Tương tự, dùng swotData.swotData
    let html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>SWOT - ${department?.name}</title><style>body{font-family:Arial,sans-serif;margin:40px;line-height:1.6;}h1{color:#1e40af;border-bottom:3px solid #1e40af;padding-bottom:10px;}h2{margin-top:30px;color:#059669;}h3{color:#dc2626;}ul{margin:10px 0;}li{margin:8px 0;}.info{background:#f1f5f9;padding:15px;border-radius:8px;margin-bottom:20px;}</style></head><body>`;
    html += `<h1>PHÂN TÍCH SWOT - ${(department?.name || 'PHÒNG BAN').toUpperCase()}</h1>`;
    html += `<div class="info"><p><strong>Công ty:</strong> ${department?.company || 'N/A'}</p><p><strong>Năm:</strong> ${department?.year || 'N/A'}</p><p><strong>Ngày xuất:</strong> ${new Date().toLocaleDateString('vi-VN')}</p></div>`;

    blocks.forEach(block => {
      html += `<h2>${block.title} (${block.titleEn})</h2>`;
      const data = swotData?.swotData?.[block.key] || {};
      Object.entries(data).forEach(([category, items]) => {
        if (items && items.length > 0) {
          html += `<h3>${category}</h3><ul>`;
          items.forEach(item => html += `<li>${item}</li>`);
          html += `</ul>`;
        }
      });
    });
    html += `</body></html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SWOT_${department?.name || 'PhongBan'}_${new Date().toISOString().split('T')[0]}.html`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const exportToPDF = () => {
    let content = `=== PHÂN TÍCH SWOT - ${(department?.name || 'PHÒNG BAN').toUpperCase()} ===\n\n`;
    content += `Công ty: ${department?.company || 'N/A'}\nNăm: ${department?.year || 'N/A'}\nNgày xuất: ${new Date().toLocaleDateString('vi-VN')}\n\n`;
    blocks.forEach(block => {
      content += `${block.title.toUpperCase()} (${block.titleEn})\n${'='.repeat(50)}\n`;
      const data = swotData?.swotData?.[block.key] || {};
      Object.entries(data).forEach(([category, items]) => {
        if (items && items.length > 0) {
          content += `\n${category}:\n`;
          items.forEach((item, i) => content += `  ${i + 1}. ${item}\n`);
        }
      });
      content += '\n';
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SWOT_${department?.name || 'PhongBan'}_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const handlePrint = () => window.print();
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `SWOT - ${department?.name}`,
        text: `Phân tích SWOT phòng ${department?.name}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      alert('Trình duyệt không hỗ trợ chia sẻ');
    }
  };

  const handleEmail = () => {
    const subject = `SWOT - ${department?.name || 'Phòng ban'}`;
    let body = `PHÂN TÍCH SWOT - ${department?.name || 'Phòng ban'}\n\n`;
    body += `Công ty: ${department?.company || 'N/A'}\nNăm: ${department?.year || 'N/A'}\n\n`;
    blocks.forEach(block => {
      body += `${block.title}:\n`;
      const data = swotData?.swotData?.[block.key] || {};
      Object.entries(data).forEach(([cat, items]) => {
        if (items && items.length > 0) {
          body += `- ${cat}:\n`;
          items.forEach(item => body += `  • ${item}\n`);
        }
      });
      body += '\n';
    });
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-slate-600 font-medium">Đang tải dữ liệu SWOT...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header giữ nguyên đẹp lung linh */}
      <div className="bg-white border-b border-slate-200 shadow-sm print:shadow-none">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">
                  SWOT Phòng Ban 
                </h1>
                <p className="text-base text-slate-600 font-medium">
                  {department?.name || "Phòng ban"}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-slate-500">{department?.company || 'N/A'}</span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-500">Năm {department?.year || 'N/A'}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3 print:hidden">
              <button onClick={handleShare} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-sm font-medium transition-all duration-200" title="Chia sẻ">
                <Share2 className="w-4 h-4" />
              </button>
              <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-sm font-medium transition-all duration-200" title="In trang">
                <Printer className="w-4 h-4" />
              </button>
              <button onClick={handleEmail} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-sm font-medium transition-all duration-200" title="Gửi email">
                <Mail className="w-4 h-4" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <Download className="w-4 h-4" />
                  <span>Xuất dữ liệu</span>
                </button>

                {showExportMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50">
                    <button onClick={exportToExcel} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left">
                      <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Excel / CSV</div>
                        <div className="text-xs text-slate-500">Xuất dạng bảng tính</div>
                      </div>
                    </button>
                    <button onClick={exportToWord} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Word / HTML</div>
                        <div className="text-xs text-slate-500">Xuất dạng văn bản</div>
                      </div>
                    </button>
                    <button onClick={exportToPDF} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left">
                      <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-red-600" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">Text File</div>
                        <div className="text-xs text-slate-500">Xuất dạng văn bản thuần</div>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={onBack}
                className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-sm font-semibold transition-all duration-200"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Quay lại</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* TRUYỀN ĐÚNG reviewData TỪ swotData */}
        <DepartmentReviewDisplay reviewData={swotData?.reviewData} />

        {/* Phần còn lại giữ nguyên đẹp lung linh */}
        <div className="relative my-12">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t-2 border-slate-200"></div>
          </div>
          <div className="relative flex justify-center">
            <div className="bg-slate-50 px-6 py-2">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-600"></div>
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600"></div>
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Tiêu đề SWOT collapsible giữ nguyên */}
        <button onClick={() => setIsSwotCollapsed(!isSwotCollapsed)} className="w-full mb-8 group">
          <div className="flex items-center justify-center gap-3">
            <div className="h-0.5 bg-gradient-to-r from-transparent via-purple-300 to-purple-400 flex-1 max-w-xs"></div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl blur-md opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-purple-500 via-purple-600 to-pink-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center shadow-inner">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <div className="flex flex-col">
                  <h2 className="text-2xl font-extrabold text-white tracking-wider drop-shadow-md" style={{ letterSpacing: '0.1em' }}>
                    PHÂN TÍCH SWOT
                  </h2>
                  <div className="h-0.5 w-full bg-gradient-to-r from-white/40 via-white/60 to-white/40 rounded-full mt-1"></div>
                </div>
                {isSwotCollapsed ? <ChevronDown className="w-5 h-5 text-white/90" /> : <ChevronUp className="w-5 h-5 text-white/90" />}
              </div>
            </div>
            <div className="h-0.5 bg-gradient-to-l from-transparent via-pink-300 to-pink-400 flex-1 max-w-xs"></div>
          </div>
        </button>

        {/* Ma trận SWOT - dùng swotData.swotData */}
        {!isSwotCollapsed && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-700">
            {blocks.map((block) => {
              const Icon = block.icon;
              const data = swotData?.swotData?.[block.key] || {};
              const hasData = Object.keys(data).length > 0 && Object.values(data).some(items => items && items.length > 0);

              return (
                <div key={block.key} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group print:break-inside-avoid">
                  <div className={`${block.bgColor} p-5 relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12" />
                    <div className="relative flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-white">{block.title}</h2>
                        <p className="text-xs text-white/80 font-medium">{block.titleEn}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5">
                    {hasData ? (
                      <div className="space-y-4">
                        {Object.entries(data).map(([category, items], catIdx) => {
                          if (!items || items.length === 0) return null;
                          const CategoryIcon = getCategoryIcon(category);
                          return (
                            <div key={category}>
                              {catIdx > 0 && <div className={`h-px ${block.lightBg} my-4`} />}
                              <div className="flex items-center gap-2 mb-3">
                                <div className={`w-8 h-8 rounded-lg ${block.lightBg} flex items-center justify-center`}>
                                  <CategoryIcon className={`w-4 h-4 ${block.textColor}`} />
                                </div>
                                <span className={`text-sm font-bold ${block.textColor} uppercase tracking-wide`}>
                                  {category}
                                </span>
                              </div>
                              <div className="space-y-2">
                                {items.map((item, idx) => (
                                  <div key={idx} className={`flex items-start gap-3 p-3 rounded-xl border ${block.borderColor} bg-white hover:${block.lightBg} transition-all duration-200`}>
                                    <div className={`w-1.5 h-1.5 rounded-full ${block.accentColor} mt-2 flex-shrink-0`} />
                                    <p className="text-slate-700 text-sm leading-relaxed flex-1">{item}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3">
                          <Icon className="w-8 h-8 text-slate-400" />
                        </div>
                        <p className="text-slate-400 text-sm">Chưa có dữ liệu</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showExportMenu && <div className="fixed inset-0 z-40" onClick={() => setShowExportMenu(false)} />}
    </div>
  );
}