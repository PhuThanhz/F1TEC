// src/components/DepartmentSwotForm.jsx
// PHIÊN BẢN HOÀN CHỈNH CUỐI CÙNG: KHÔNG TRÙNG LẶP + GIAO DIỆN ITEM GỌN GÀNG ĐẸP MẮT + NĂM KẾ HOẠCH 2026

import { useState, useEffect } from "react";
import DepartmentReviewSection from "./DepartmentReviewSection";
import {
  ArrowLeft,
  Save,
  Plus,
  X,
  Building2,
  Briefcase,
  TrendingUp,
  TrendingDown,
  Target,
  AlertTriangle,
  DollarSign,
  Users,
  Settings,
  Cpu,
  CheckCircle,
} from "lucide-react";

export default function DepartmentSwotForm({ department, onBack, onSave }) {
  const isNew = !department;

  // Load companyData từ localStorage
  const [companyData, setCompanyData] = useState(() => {
    const saved = localStorage.getItem("swotCompanyData");
    return saved
      ? JSON.parse(saved)
      : {
          "Công ty A": ["Nhân sự", "Kinh doanh", "Công nghệ"],
          "Công ty B": ["Tài chính", "Marketing", "Vận hành"],
          "Công ty C": ["R&D", "Pháp chế"],
        };
  });

  // State cho SWOT và Review
  const [swotData, setSwotData] = useState({
    Strengths: {},
    Weaknesses: {},
    Opportunities: {},
    Threats: {},
  });

  const [reviewData, setReviewData] = useState({
    achievements: [],
    orgChart: [],
    departmentFeedback: [],
    limitations: [],
    others: [],
  });

  // FIX: Đảm bảo orgChart luôn là mảng khi load dữ liệu cũ
  useEffect(() => {
    if (!isNew && department?.id) {
      const saved = localStorage.getItem(`swotData_${department.id}`);
      if (saved) {
        try {
          const parsed = JSON.parse(saved);

          setSwotData(parsed.swotData || {
            Strengths: {},
            Weaknesses: {},
            Opportunities: {},
            Threats: {},
          });

          const loadedReviewData = parsed.reviewData || {
            achievements: [],
            orgChart: [],
            departmentFeedback: [],
            limitations: [],
            others: [],
          };

          const safeOrgChart = (() => {
            const raw = loadedReviewData.orgChart;
            if (Array.isArray(raw)) return raw;
            if (raw && typeof raw === "object") return [raw];
            return [];
          })();

          setReviewData({
            ...loadedReviewData,
            orgChart: safeOrgChart,
          });
        } catch (e) {
          console.error("Lỗi parse dữ liệu:", e);
        }
      }
    }
  }, [isNew, department?.id]);

  const [selectedCompany, setSelectedCompany] = useState(isNew ? "" : department?.company || "");
  const [selectedDept, setSelectedDept] = useState(isNew ? "" : department?.name || "");

  const [isAddingCompany, setIsAddingCompany] = useState(false);
  const [isAddingDept, setIsAddingDept] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState("");
  const [newDeptName, setNewDeptName] = useState("");

  // Modal SWOT
  const [isSwotModalOpen, setIsSwotModalOpen] = useState(false);
  const [swotModalData, setSwotModalData] = useState({
    type: "",
    category: "",
    value: "",
    index: null,
  });

  // Ngăn lưu nhiều lần gây trùng lặp
  const [isSavingSwot, setIsSavingSwot] = useState(false);

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Lưu companyData khi thay đổi
  useEffect(() => {
    localStorage.setItem("swotCompanyData", JSON.stringify(companyData));
  }, [companyData]);

  const blocks = [
    { key: "Strengths", subtitle: "Điểm mạnh", color: "from-emerald-500 to-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", icon: TrendingUp },
    { key: "Weaknesses", subtitle: "Điểm yếu", color: "from-red-500 to-red-600", bg: "bg-red-50", border: "border-red-200", icon: TrendingDown },
    { key: "Opportunities", subtitle: "Cơ hội", color: "from-blue-500 to-blue-600", bg: "bg-blue-50", border: "border-blue-200", icon: Target },
    { key: "Threats", subtitle: "Thách thức", color: "from-amber-500 to-amber-600", bg: "bg-amber-50", border: "border-amber-200", icon: AlertTriangle },
  ];

  const categories = [
    { name: "Tài chính", icon: DollarSign, desc: "Nguồn lực & hiệu quả tài chính" },
    { name: "Khách hàng", icon: Users, desc: "Thị trường & quan hệ khách hàng" },
    { name: "Quy trình", icon: Settings, desc: "Vận hành & quy trình nội bộ" },
    { name: "Con người", icon: Users, desc: "Năng lực & phát triển nhân sự" },
    { name: "Công nghệ", icon: Cpu, desc: "Hạ tầng & nền tảng số" },
  ];

  const handleAddSwot = (type, cat) => {
    const block = blocks.find(b => b.key === type);
    setSwotModalData({
      type,
      category: cat,
      value: "",
      index: null,
      blockColor: block.color,
      blockIcon: block.icon,
    });
    setIsSwotModalOpen(true);
  };

  const handleEditSwot = (type, cat, index) => {
    const block = blocks.find(b => b.key === type);
    const currentValue = swotData[type][cat][index];
    setSwotModalData({
      type,
      category: cat,
      value: currentValue,
      index,
      blockColor: block.color,
      blockIcon: block.icon,
    });
    setIsSwotModalOpen(true);
  };

  // FIX TRÙNG LẶP HOÀN TOÀN
const handleSaveSwotItem = () => {
  if (!swotModalData.value.trim()) return;

  setSwotData(prev => {
    const { type, category, value, index } = swotModalData;

    const prevType = prev[type] || {};
    const prevArr = prevType[category] || [];

    let newArr;

    if (index === null) {
      // Thêm mới
      newArr = [...prevArr, value.trim()];
    } else {
      // Chỉnh sửa
      newArr = prevArr.map((item, i) =>
        i === index ? value.trim() : item
      );
    }

    return {
      ...prev,
      [type]: {
        ...prevType,
        [category]: newArr,
      },
    };
  });

  setIsSwotModalOpen(false);
  setSwotModalData({
    type: "",
    category: "",
    value: "",
    index: null,
  });
};


  const handleRemoveSwot = (type, cat, i) => {
  setSwotData(prev => {
    const prevType = prev[type] || {};
    const prevArr = prevType[cat] || [];

    const newArr = prevArr.filter((_, index) => index !== i);

    const newType = { ...prevType };
    if (newArr.length > 0) {
      newType[cat] = newArr;
    } else {
      delete newType[cat];
    }

    return {
      ...prev,
      [type]: newType,
    };
  });
};


  const handleAddNewCompany = () => {
    if (!newCompanyName.trim()) return;
    const name = newCompanyName.trim();
    setCompanyData(prev => ({ ...prev, [name]: [] }));
    setSelectedCompany(name);
    setIsAddingCompany(false);
    setNewCompanyName("");
  };

  const handleAddNewDept = () => {
    if (!newDeptName.trim() || !selectedCompany) return;
    const name = newDeptName.trim();
    setCompanyData(prev => ({
      ...prev,
      [selectedCompany]: [...(prev[selectedCompany] || []), name],
    }));
    setSelectedDept(name);
    setIsAddingDept(false);
    setNewDeptName("");
  };

  const handleSave = () => {
    if (isNew) {
      if (!selectedCompany || !selectedDept) {
        alert("Vui lòng chọn công ty và phòng ban!");
        return;
      }

      const newDeptId = Date.now();
      const planYear = new Date().getFullYear() + 1;

      const newDept = {
        id: newDeptId,
        name: selectedDept,
        company: selectedCompany,
        analyzed: true,
        year: planYear,
      };

      const savedDepts = JSON.parse(localStorage.getItem("swotDepartments") || "[]");
      savedDepts.push(newDept);
      localStorage.setItem("swotDepartments", JSON.stringify(savedDepts));

      localStorage.setItem(`swotData_${newDeptId}`, JSON.stringify({
        swotData,
        reviewData,
      }));

      setSuccessMessage(`Đã tạo thành công SWOT cho "${selectedDept}" - ${selectedCompany} (Năm ${planYear})`);
    } else {
      localStorage.setItem(`swotData_${department.id}`, JSON.stringify({
        swotData,
        reviewData,
      }));
      setSuccessMessage(`Đã cập nhật SWOT cho "${department.name}"`);
    }

    setIsSuccessModalOpen(true);
    setTimeout(() => {
      onSave();
    }, 2000);
  };

  const ModalIcon = swotModalData.blockIcon || null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Modal thành công */}
      {isSuccessModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute w-32 h-32 bg-blue-400/30 rounded-full animate-ping"></div>
              <div className="absolute w-24 h-24 bg-emerald-400/40 rounded-full animate-pulse"></div>
            </div>
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500"></div>
              <div className="p-8 text-center">
                <div className="relative inline-flex mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full blur-xl opacity-60 animate-pulse"></div>
                  <div className="relative bg-gradient-to-br from-blue-500 to-emerald-500 p-4 rounded-full shadow-lg">
                    <CheckCircle className="w-16 h-16 text-white" strokeWidth={2.5} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Thành công!
                </h3>
                <p className="text-base text-slate-600 leading-relaxed px-4 mt-2">{successMessage}</p>
                <div className="flex justify-center gap-2 mt-6">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal thêm/sửa nội dung SWOT */}
      {isSwotModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <div className={`flex items-center gap-3 p-6 border-b-2 border-slate-200 bg-gradient-to-r ${swotModalData.blockColor}`}>
              <div className="p-2.5 bg-white/20 rounded-xl">
                {ModalIcon && <ModalIcon className="w-5 h-5 text-white" />}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white">
                  {swotModalData.index === null ? "Thêm nội dung mới" : "Chỉnh sửa nội dung"} - {swotModalData.category}
                </h3>
              </div>
              <button onClick={() => setIsSwotModalOpen(false)} className="p-2 hover:bg-white/20 rounded-lg transition-all">
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
            <div className="p-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Nội dung</label>
              <textarea
                value={swotModalData.value}
                onChange={(e) => setSwotModalData(prev => ({ ...prev, value: e.target.value }))}
                placeholder={`Nhập nội dung cho ${swotModalData.category}...`}
                className="w-full h-48 px-4 py-3 border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none resize-none text-sm text-slate-700 placeholder:text-slate-400 transition-all"
                autoFocus
              />
              <p className="text-xs text-slate-500 mt-2">{swotModalData.value.length} ký tự</p>
            </div>
            <div className="flex items-center justify-end gap-3 p-6 pt-0">
              <button onClick={() => setIsSwotModalOpen(false)} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-all">
                Hủy
              </button>
              <button
                onClick={handleSaveSwotItem}
                disabled={!swotModalData.value.trim() || isSavingSwot}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all ${
                  swotModalData.value.trim() && !isSavingSwot
                    ? `bg-gradient-to-br ${swotModalData.blockColor} hover:shadow-lg`
                    : 'bg-slate-300 cursor-not-allowed'
                }`}
              >
                {isSavingSwot ? "Đang lưu..." : (swotModalData.index === null ? "Lưu nội dung" : "Cập nhật")}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
                  <Target className="w-7 h-7 text-white" />
                </div>
                <h1 className="text-3xl font-bold text-slate-900">
                  {isNew ? "Tạo phân tích SWOT mới" : `Chỉnh sửa SWOT – ${department.name}`}
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                {isNew
                  ? "Chọn công ty và phòng ban trước khi phân tích SWOT"
                  : "Cập nhật điểm mạnh, điểm yếu, cơ hội, thách thức và phần nhìn lại"}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={onBack}
                className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Quay lại
              </button>
              <button
                onClick={handleSave}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all duration-200"
              >
                <Save className="w-5 h-5" />
                {isNew ? "Tạo SWOT" : "Lưu thay đổi"}
              </button>
            </div>
          </div>
        </div>

        {/* Phần chọn công ty/phòng ban (chỉ hiện khi tạo mới) */}
        {isNew && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-5">Thông tin phòng ban</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  Chọn công ty
                </label>
                {!isAddingCompany ? (
                  <select
                    value={selectedCompany}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === "new") {
                        setIsAddingCompany(true);
                        setSelectedCompany("");
                      } else {
                        setSelectedCompany(val);
                        setSelectedDept("");
                      }
                    }}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm hover:shadow-md transition-all"
                  >
                    <option value="">-- Chọn công ty --</option>
                    {Object.keys(companyData).map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                    <option value="new">+ Thêm công ty mới</option>
                  </select>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Nhập tên công ty mới..."
                      value={newCompanyName}
                      onChange={(e) => setNewCompanyName(e.target.value)}
                      className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                    />
                    <button onClick={handleAddNewCompany} className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors">
                      Thêm
                    </button>
                    <button onClick={() => { setIsAddingCompany(false); setNewCompanyName(""); }} className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
                      Hủy
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 mb-3">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  Chọn phòng ban
                </label>
                {!isAddingDept ? (
                  <select
                    value={selectedDept}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === "new") {
                        setIsAddingDept(true);
                        setSelectedDept("");
                      } else {
                        setSelectedDept(val);
                      }
                    }}
                    disabled={!selectedCompany}
                    className={`w-full border border-slate-200 rounded-xl px-4 py-3 text-sm shadow-sm transition-all ${
                      selectedCompany
                        ? "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent hover:shadow-md"
                        : "bg-slate-100 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <option value="">
                      {selectedCompany ? "-- Chọn phòng ban --" : "Chọn công ty trước"}
                    </option>
                    {selectedCompany &&
                      companyData[selectedCompany]?.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    {selectedCompany && <option value="new">+ Thêm phòng ban mới</option>}
                  </select>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Nhập tên phòng ban mới..."
                      value={newDeptName}
                      onChange={(e) => setNewDeptName(e.target.value)}
                      className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                    />
                    <button onClick={handleAddNewDept} className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors">
                      Thêm
                    </button>
                    <button onClick={() => { setIsAddingDept(false); setNewDeptName(""); }} className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Phần Nhìn lại */}
        <div className="mb-8">
          <DepartmentReviewSection
            disabled={isNew && (!selectedCompany || !selectedDept)}
            value={reviewData}
            onChange={setReviewData}
          />
        </div>

        {/* SWOT Matrix - HIỂN THỊ ITEM GỌN GÀNG, ĐẸP MẮT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {blocks.map((block) => {
            const Icon = block.icon;
            return (
              <div key={block.key} className={`bg-white rounded-2xl border-2 ${block.border} p-6 shadow-sm hover:shadow-lg transition-all`}>
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">
                  <div className={`p-2.5 bg-gradient-to-br ${block.color} rounded-xl shadow-md`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{block.subtitle}</h2>
                  </div>
                </div>

                <div className="space-y-4">
                  {categories.map((cat) => {
                    const CategoryIcon = cat.icon;
                    const items = swotData[block.key]?.[cat.name] || [];
                    return (
                      <div key={cat.name} className="bg-white rounded-xl p-4 border border-slate-200 hover:border-slate-300 transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <div className={`p-1.5 bg-gradient-to-br ${block.color} rounded-lg`}>
                                <CategoryIcon className="w-3.5 h-3.5 text-white" />
                              </div>
                              <h3 className="text-sm font-bold text-slate-800">{cat.name}</h3>
                              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold">
                                {items.length}
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 ml-7">{cat.desc}</p>
                          </div>
                          <button
                            onClick={() => handleAddSwot(block.key, cat.name)}
                            disabled={isNew && (!selectedCompany || !selectedDept)}
                            className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                              isNew && (!selectedCompany || !selectedDept)
                                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                : `${block.bg} text-slate-700 hover:shadow-md border ${block.border}`
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Thêm
                          </button>
                        </div>

                        <ul className="space-y-2 pl-7">
                          {items.length === 0 ? (
                            <li className="text-xs text-slate-400 italic py-2">Chưa có dữ liệu - nhấn "Thêm" để bắt đầu</li>
                          ) : (
                            items.map((item, i) => (
                              <li
                                key={i}
                                className="group flex items-center gap-3 bg-slate-50 rounded-lg px-4 py-2.5 border border-slate-200 hover:bg-white hover:border-slate-300 hover:shadow-sm transition-all cursor-pointer"
                                onClick={() => handleEditSwot(block.key, cat.name, i)}
                              >
                                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center">
                                  {i + 1}
                                </span>
                                <span className="flex-1 text-sm text-slate-700 leading-snug line-clamp-2 group-hover:line-clamp-none transition-all">
                                  {item}
                                </span>
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleRemoveSwot(block.key, cat.name, i);
                                  }}
                                  className="opacity-0 group-hover:opacity-100 flex-shrink-0 p-1.5 hover:bg-red-100 text-red-600 rounded-lg transition-all"
                                  title="Xóa"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </li>
                            ))
                          )}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}