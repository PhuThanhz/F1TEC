// components/DevelopmentPlanDetail.jsx
import { useState } from 'react';
import { 
  ArrowLeft, 
  Target, 
  Building2,
  Users,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Download,
  Printer,
  Share2,
  Mail,
  FileText
} from "lucide-react";

export default function DevelopmentPlanDetail({ plan, onBack }) {
  const [showExportMenu, setShowExportMenu] = useState(false);

  if (!plan) return null;

  const swotConfig = {
    strength: { label: "Phát triển điểm mạnh", icon: TrendingUp, gradient: "from-emerald-500 to-emerald-600", lightBg: "bg-emerald-50", borderColor: "border-emerald-200", accentColor: "bg-emerald-500", titleGradient: "from-emerald-500 to-teal-600" },
    weakness: { label: "Khắc phục điểm yếu", icon: TrendingDown, gradient: "from-rose-500 to-pink-600", lightBg: "bg-rose-50", borderColor: "border-rose-200", accentColor: "bg-rose-500", titleGradient: "from-rose-500 to-pink-600" },
    opportunity: { label: "Tận dụng cơ hội", icon: Target, gradient: "from-blue-500 to-indigo-600", lightBg: "bg-blue-50", borderColor: "border-blue-200", accentColor: "bg-blue-500", titleGradient: "from-blue-500 to-indigo-600" },
    threat: { label: "Loại bỏ thách thức", icon: AlertTriangle, gradient: "from-amber-500 to-orange-600", lightBg: "bg-amber-50", borderColor: "border-amber-200", accentColor: "bg-amber-500", titleGradient: "from-amber-500 to-orange-600" },
  };

  const swotSections = [
    { key: "strengthObjectives", config: swotConfig.strength },
    { key: "weaknessObjectives", config: swotConfig.weakness },
    { key: "opportunityObjectives", config: swotConfig.opportunity },
    { key: "threatObjectives", config: swotConfig.threat },
  ];

  const getTotalObjectives = () => {
    return swotSections.reduce((sum, section) => {
      return sum + (plan[section.key]?.length || 0);
    }, 0);
  };

  // Export functions - ĐÃ BỎ THỜI GIAN
  const exportToExcel = () => {
    let csv = 'Loại SWOT,Số TT,Tiêu đề,Nội dung\n';
    swotSections.forEach(section => {
      const objectives = plan[section.key] || [];
      objectives.forEach((obj, idx) => {
        const content = obj.content ? obj.content.replace(/<[^>]*>/g, '').replace(/"/g, '""') : '';
        csv += `"${section.config.label}","${idx + 1}","${obj.title.replace(/"/g, '""')}","${content}"\n`;
      });
    });
    
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KeHoach_${plan.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const exportToWord = () => {
    let html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${plan.name}</title><style>body{font-family:Arial,sans-serif;margin:40px;line-height:1.6;}h1{color:#1e40af;border-bottom:3px solid #1e40af;padding-bottom:10px;}h2{margin-top:30px;color:#059669;}h3{color:#dc2626;margin-top:20px;}ul{margin:10px 0;}li{margin:8px 0;}.info{background:#f1f5f9;padding:15px;border-radius:8px;margin-bottom:20px;}</style></head><body>`;
    html += `<h1>KẾ HOẠCH PHÁT TRIỂN - ${plan.name.toUpperCase()}</h1>`;
    html += `<div class="info"><p><strong>Phòng ban:</strong> ${plan.department}</p><p><strong>Công ty:</strong> ${plan.company}</p><p><strong>Ngày xuất:</strong> ${new Date().toLocaleDateString('vi-VN')}</p></div>`;

    swotSections.forEach(section => {
      const objectives = plan[section.key] || [];
      if (objectives.length > 0) {
        html += `<h2>${section.config.label}</h2>`;
        objectives.forEach((obj, idx) => {
          html += `<h3>${idx + 1}. ${obj.title}</h3>`;
          if (obj.content) {
            html += `<div>${obj.content}</div>`;
          }
        });
      }
    });
    html += `</body></html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KeHoach_${plan.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.html`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const exportToPDF = () => {
    let content = `=== KẾ HOẠCH PHÁT TRIỂN - ${plan.name.toUpperCase()} ===\n\n`;
    content += `Phòng ban: ${plan.department}\nCông ty: ${plan.company}\nNgày xuất: ${new Date().toLocaleDateString('vi-VN')}\n\n`;
    
    swotSections.forEach(section => {
      const objectives = plan[section.key] || [];
      if (objectives.length > 0) {
        content += `${section.config.label.toUpperCase()}\n${'='.repeat(50)}\n`;
        objectives.forEach((obj, idx) => {
          content += `\n${idx + 1}. ${obj.title}\n`;
          if (obj.content) {
            const text = obj.content.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ');
            content += `   ${text}\n`;
          }
        });
        content += '\n';
      }
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `KeHoach_${plan.name.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setShowExportMenu(false);
  };

  const handlePrint = () => window.print();
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Kế hoạch: ${plan.name}`,
        text: `Kế hoạch phát triển phòng ${plan.department}`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      alert('Trình duyệt không hỗ trợ chia sẻ');
    }
  };

  const handleEmail = () => {
    const subject = `Kế hoạch phát triển - ${plan.name}`;
    let body = `KẾ HOẠCH PHÁT TRIỂN\n\nTên: ${plan.name}\nPhòng ban: ${plan.department}\nCông ty: ${plan.company}\n\n`;
    
    swotSections.forEach(section => {
      const objectives = plan[section.key] || [];
      if (objectives.length > 0) {
        body += `${section.config.label}:\n`;
        objectives.forEach((obj, idx) => {
          body += `${idx + 1}. ${obj.title}\n`;
        });
        body += '\n';
      }
    });
    
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm print:shadow-none">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center shadow-lg">
                <Target className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-1" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
                  Kế Hoạch Phát Triển
                </h1>
                <p className="text-base text-slate-600 font-medium" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
                  {plan.name}
                </p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-xs text-slate-500">{plan.department}</span>
                  <span className="text-xs text-slate-400">•</span>
                  <span className="text-xs text-slate-500">{plan.company}</span>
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

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* THÔNG TIN CƠ BẢN - CHỈ CÒN PHÒNG BAN VÀ CÔNG TY */}
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-900" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
              Thông tin kế hoạch
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-500 mb-1" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>Phòng ban</p>
                  <p className="text-base font-semibold text-slate-900 break-words" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>{plan.department}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-500 mb-1" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>Công ty</p>
                  <p className="text-base font-semibold text-slate-900 break-words" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>{plan.company}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CÁC MỤC TIÊU THEO SWOT */}
        <div className="space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 mb-2" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
              Các mục tiêu cụ thể
            </h2>
            <p className="text-sm text-slate-600" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
              Tổng cộng {getTotalObjectives()} mục tiêu
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {swotSections.map((section) => {
              const objectives = plan[section.key] || [];
              const SectionIcon = section.config.icon;
              const hasData = objectives.length > 0;

              return (
                <div key={section.key} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200">
                  <div className={`bg-gradient-to-br ${section.config.gradient} px-6 py-4`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <SectionIcon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
                            {section.config.label}
                          </h3>
                        </div>
                      </div>
                      <div className="px-3 py-1 rounded-lg bg-white/20 backdrop-blur-sm">
                        <span className="text-sm font-bold text-white">{objectives.length}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    {hasData ? (
                      <div className="space-y-4">
                        {objectives.map((obj, idx) => (
                          <div key={idx}>
                            {/* Tiêu đề nổi bật với gradient */}
                            <div className="relative group mb-3">
                              <div className={`absolute inset-0 bg-gradient-to-r ${section.config.titleGradient} rounded-lg blur opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                              <div className={`relative flex items-center gap-3 p-3 rounded-lg bg-gradient-to-r ${section.config.titleGradient} shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]`}>
                                <div className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-sm text-white font-bold text-sm flex items-center justify-center flex-shrink-0 shadow-inner">
                                  {idx + 1}
                                </div>
                                <h4 className="text-sm font-bold text-white leading-snug drop-shadow-sm" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
                                  {obj.title}
                                </h4>
                              </div>
                            </div>

                            {/* Nội dung */}
                            {obj.content && (
                              <div
                                className="ml-10 prose prose-sm max-w-none text-slate-600 pl-4 border-l-2 border-slate-200"
                                style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}
                                dangerouslySetInnerHTML={{ __html: obj.content }}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-2">
                          <SectionIcon className="w-6 h-6 text-slate-400" />
                        </div>
                        <p className="text-slate-400 text-sm" style={{ fontFamily: 'Inter, system-ui, -apple-system, sans-serif' }}>
                          Chưa có mục tiêu
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {showExportMenu && <div className="fixed inset-0 z-40" onClick={() => setShowExportMenu(false)} />}
    </div>
  );
}