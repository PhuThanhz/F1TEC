// src/modules/department/analysis/swot/components/DepartmentReviewDisplay.jsx
// PHIÊN BẢN HOÀN HẢO: ZOOM + PAN + KHÔNG SCROLL THỪA + TỰ ĐỘNG CENTER

import { useState, useRef, useEffect } from "react";
import {
  CheckCircle2,
  Network,
  Users,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Maximize2,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import OrgChartEditor from "./OrgChartEditor";

export default function DepartmentReviewDisplay({ reviewData }) {
  const [expandedSections, setExpandedSections] = useState({
    orgChart: false,
  });
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Zoom & Pan
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const chartContainerRef = useRef(null);

  const resetZoomAndCenter = () => {
    setScale(1);
    setTranslate({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (expandedSections.orgChart) {
      const timer = setTimeout(resetZoomAndCenter, 300);
      return () => clearTimeout(timer);
    }
  }, [expandedSections.orgChart]);

  const handleWheel = (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale((prev) => Math.max(0.3, Math.min(prev * delta, 3)));
  };

  const handleMouseDown = (e) => {
    if (e.button === 0) {
      isDragging.current = true;
      lastPos.current = { x: e.clientX - translate.x, y: e.clientY - translate.y };
      chartContainerRef.current.style.cursor = "grabbing";
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    setTranslate({
      x: e.clientX - lastPos.current.x,
      y: e.clientY - lastPos.current.y,
    });
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (chartContainerRef.current) chartContainerRef.current.style.cursor = "move";
  };

  const handleDoubleClick = () => {
    resetZoomAndCenter();
  };

  const hasAnyData = reviewData && Object.values(reviewData).some(arr => Array.isArray(arr) && arr.length > 0);

  if (!hasAnyData) return null;

  const sections = [
    { key: "achievements", title: "Kết quả thực hiện", titleEn: "Achievements", icon: CheckCircle2, bgColor: "bg-gradient-to-br from-emerald-500 to-teal-600" },
    { key: "orgChart", title: "Sơ đồ tổ chức", titleEn: "Organization Chart", icon: Network, bgColor: "bg-gradient-to-br from-blue-500 to-indigo-600" },
    { key: "departmentFeedback", title: "Đánh giá từ phòng ban", titleEn: "Department Feedback", icon: Users, bgColor: "bg-gradient-to-br from-purple-500 to-pink-600" },
    { key: "limitations", title: "Hạn chế / Chưa làm được", titleEn: "Limitations", icon: AlertCircle, bgColor: "bg-gradient-to-br from-amber-500 to-orange-600" },
    { key: "others", title: "Khác", titleEn: "Others", icon: CheckCircle2, bgColor: "bg-gradient-to-br from-indigo-500 to-purple-600" },
  ];

  const toggleSection = (key) => {
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="mb-8">
      {/* Header NHÌN LẠI đẹp lung linh */}
      <button onClick={() => setIsCollapsed(!isCollapsed)} className="w-full mb-6 group">
        <div className="flex items-center justify-center gap-3">
          <div className="h-0.5 bg-gradient-to-r from-transparent via-blue-300 to-blue-400 flex-1 max-w-xs"></div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur-md opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white/30 rounded-tl-2xl"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white/30 rounded-br-2xl"></div>
              <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center shadow-inner">
                <span className="text-2xl">📊</span>
              </div>
              <div className="flex flex-col">
                <h2 className="text-2xl font-extrabold text-white tracking-wider drop-shadow-md" style={{ letterSpacing: '0.1em' }}>
                  NHÌN LẠI
                </h2>
                <div className="h-0.5 w-full bg-gradient-to-r from-white/40 via-white/60 to-white/40 rounded-full mt-1"></div>
              </div>
              <div className="ml-2">
                {isCollapsed ? <ChevronDown className="w-5 h-5 text-white/90 group-hover:translate-y-0.5 transition-transform" /> : <ChevronUp className="w-5 h-5 text-white/90 group-hover:-translate-y-0.5 transition-transform" />}
              </div>
            </div>
          </div>
          <div className="h-0.5 bg-gradient-to-l from-transparent via-indigo-300 to-indigo-400 flex-1 max-w-xs"></div>
        </div>
      </button>

      {!isCollapsed && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
          {sections.map((section) => {
            const Icon = section.icon;
            const rawItems = reviewData[section.key] || [];
            const items = Array.isArray(rawItems) ? rawItems : [];
            const isExpanded = expandedSections[section.key] ?? false;

            if (items.length === 0) return null;

            if (section.key === "orgChart") {
              let orgData = [];
              if (items.length > 0) {
                if (items[0]?.chartData !== undefined) {
                  const chartData = items[0].chartData;
                  orgData = Array.isArray(chartData) ? chartData : (chartData ? [chartData] : []);
                } else {
                  orgData = items;
                }
              }

              const cardClass = isExpanded
                ? "md:col-span-2 bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-500"
                : "bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden";

              return (
                <div key={section.key} className={cardClass}>
                  <div
                    className={`${section.bgColor} p-5 relative overflow-hidden cursor-pointer select-none`}
                    onClick={() => toggleSection(section.key)}
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12" />
                    <div className="relative flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{section.title}</h3>
                          <p className="text-xs text-white/80 font-medium">{section.titleEn}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Maximize2 className="w-5 h-5 text-white/80" />
                        <span className="text-sm font-medium text-white/90">
                          {isExpanded ? "Đã mở full" : "Nhấn để xem full + zoom"}
                        </span>
                        {isExpanded ? <ChevronUp className="w-5 h-5 text-white" /> : <ChevronDown className="w-5 h-5 text-white" />}
                      </div>
                    </div>
                  </div>

                  <div className="transition-all duration-500 ease-in-out">
                    {isExpanded ? (
                      <div className="p-6 pb-20 bg-gradient-to-b from-slate-50 to-white h-[800px] md:h-[900px] relative">
                        <div
                          ref={chartContainerRef}
                          className="h-full rounded-xl shadow-inner border border-slate-200 overflow-hidden cursor-move select-none"
                          onWheel={handleWheel}
                          onMouseDown={handleMouseDown}
                          onMouseMove={handleMouseMove}
                          onMouseUp={handleMouseUp}
                          onMouseLeave={handleMouseUp}
                          onDoubleClick={handleDoubleClick}
                        >
                          <div
                            style={{
                              transform: `translate(${translate.x}px, ${translate.y}px) scale(${scale})`,
                              transformOrigin: "center center",
                              transition: isDragging.current ? "none" : "transform 0.2s ease-out",
                            }}
                          >
                            <OrgChartEditor data={orgData} onChange={() => {}} readOnly={true} />
                          </div>
                        </div>

                        {/* Nút điều khiển */}
                        <div className="absolute bottom-8 right-8 z-10 flex flex-col gap-3">
                          <button onClick={resetZoomAndCenter} className="w-12 h-12 bg-blue-600 text-white rounded-xl shadow-xl hover:bg-blue-700 flex items-center justify-center" title="Reset & Center">
                            <Maximize2 className="w-6 h-6" />
                          </button>
                          <button onClick={() => setScale(prev => Math.min(prev * 1.2, 3))} className="w-12 h-12 bg-white border-2 border-slate-300 text-slate-700 rounded-xl shadow-lg hover:bg-slate-50 flex items-center justify-center" title="Zoom In">
                            <ZoomIn className="w-5 h-5" />
                          </button>
                          <button onClick={() => setScale(prev => Math.max(prev * 0.8, 0.3))} className="w-12 h-12 bg-white border-2 border-slate-300 text-slate-700 rounded-xl shadow-lg hover:bg-slate-50 flex items-center justify-center" title="Zoom Out">
                            <ZoomOut className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="absolute bottom-8 left-8 z-10 text-xs text-slate-500 bg-white/80 backdrop-blur px-4 py-2 rounded-lg">
                          Cuộn chuột: Zoom | Kéo chuột trái: Di chuyển | Double click: Reset
                        </div>
                      </div>
                    ) : (
                      <div className="p-8 bg-gradient-to-b from-slate-50 to-white flex flex-col items-center justify-center h-48 text-center">
                        <Network className="w-16 h-16 mb-4 text-blue-500 opacity-70" />
                        <p className="text-lg font-semibold text-slate-700">Sơ đồ tổ chức phòng ban</p>
                        <p className="text-sm text-slate-500 mt-2">Nhấn để xem full + thu phóng mượt mà</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            }

            // Các section khác giữ nguyên 100%
            const displayItems = isExpanded ? items : items.slice(0, 3);
            const hasMore = items.length > 3;

            return (
              <div key={section.key} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                <div className={`${section.bgColor} p-5 relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full -ml-12 -mb-12" />
                  <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-white">{section.title}</h3>
                        <p className="text-xs text-white/80 font-medium">{section.titleEn}</p>
                      </div>
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-white/20 backdrop-blur-md">
                      <span className="text-sm font-bold text-white">{items.length}</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-4">
                  <div className="space-y-6">
                    {displayItems.map((item, index) => (
                      <div key={index}>
                        <div className="flex items-center gap-4 p-4 rounded-xl bg-white border-l-4 border-emerald-500 shadow-lg hover:shadow-xl transition-all duration-300">
                          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold text-lg flex items-center justify-center shadow-lg flex-shrink-0">
                            {index + 1}
                          </div>
                          <h4 className="text-lg font-bold text-emerald-800 leading-snug tracking-wide">
                            {item.title}
                          </h4>
                        </div>
                        {item.content ? (
                          <div className="mt-4 ml-14 pl-5 border-l-2 border-emerald-200 text-slate-700 leading-relaxed text-[15px] space-y-3"
                            dangerouslySetInnerHTML={{ __html: item.content }}
                          />
                        ) : (
                          <p className="mt-4 ml-14 text-sm text-slate-500 italic">Không có nội dung chi tiết</p>
                        )}
                      </div>
                    ))}
                  </div>

                  {hasMore && (
                    <button
                      onClick={() => toggleSection(section.key)}
                      className="w-full mt-6 py-3 rounded-xl border-2 border-dashed border-emerald-300 text-emerald-700 hover:bg-emerald-50 text-base font-semibold transition-all duration-300 flex items-center justify-center gap-3 hover:shadow-md"
                    >
                      {isExpanded ? (
                        <> <ChevronUp className="w-5 h-5" /> <span>Thu gọn</span> </>
                      ) : (
                        <> <ChevronDown className="w-5 h-5" /> <span>Xem thêm {items.length - 3} mục</span> </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}