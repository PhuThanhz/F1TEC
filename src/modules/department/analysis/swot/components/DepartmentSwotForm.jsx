import { useState } from "react";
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
  UserCircle,
  Cpu,
  Edit3,
  Check
} from "lucide-react";

export default function DepartmentSwotForm({ department, onBack, onSave }) {
  const isNew = !department;

  const companyData = {
    "Công ty A": ["Nhân sự", "Kinh doanh", "Công nghệ"],
    "Công ty B": ["Tài chính", "Marketing", "Vận hành"],
    "Công ty C": ["R&D", "Pháp chế"],
  };

  const [selectedCompany, setSelectedCompany] = useState(
    isNew ? "" : department.company
  );
  const [selectedDept, setSelectedDept] = useState(
    isNew ? "" : department.name
  );

  const [isAddingCompany, setIsAddingCompany] = useState(false);
  const [isAddingDept, setIsAddingDept] = useState(false);
  const [newCompanyName, setNewCompanyName] = useState("");
  const [newDeptName, setNewDeptName] = useState("");

  const [swotData, setSwotData] = useState({
    Strengths: {},
    Weaknesses: {},
    Opportunities: {},
    Threats: {},
  });

  // Inline editing states
  const [editingItem, setEditingItem] = useState(null); // {type, cat, index, value}
  const [newItemInput, setNewItemInput] = useState({}); // {type_cat: value}

  const blocks = [
    { 
      key: "Strengths", 
      title: "Strengths", 
      subtitle: "Điểm mạnh",
      color: "from-emerald-500 to-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      textColor: "text-emerald-700",
      icon: TrendingUp
    },
    { 
      key: "Weaknesses", 
      title: "Weaknesses", 
      subtitle: "Điểm yếu",
      color: "from-red-500 to-red-600",
      bg: "bg-red-50",
      border: "border-red-200",
      textColor: "text-red-700",
      icon: TrendingDown
    },
    { 
      key: "Opportunities", 
      title: "Opportunities", 
      subtitle: "Cơ hội",
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      textColor: "text-blue-700",
      icon: Target
    },
    { 
      key: "Threats", 
      title: "Threats", 
      subtitle: "Thách thức",
      color: "from-amber-500 to-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-200",
      textColor: "text-amber-700",
      icon: AlertTriangle
    },
  ];

  const categories = [
    { name: "Tài chính", icon: DollarSign },
    { name: "Khách hàng", icon: Users },
    { name: "Quy trình", icon: Settings },
    { name: "Con người", icon: UserCircle },
    { name: "Công nghệ", icon: Cpu },
  ];

  const handleAddItem = (type, cat) => {
    const key = `${type}_${cat}`;
    const value = newItemInput[key]?.trim();
    if (!value) return;
    
    setSwotData((prev) => {
      const updated = { ...prev };
      if (!updated[type][cat]) updated[type][cat] = [];
      updated[type][cat].push(value);
      return updated;
    });
    setNewItemInput({ ...newItemInput, [key]: "" });
  };

  const handleUpdateItem = () => {
    if (!editingItem || !editingItem.value.trim()) return;
    
    setSwotData((prev) => {
      const updated = { ...prev };
      updated[editingItem.type][editingItem.cat][editingItem.index] = editingItem.value;
      return { ...updated };
    });
    setEditingItem(null);
  };

  const handleRemove = (type, cat, i) => {
    setSwotData((prev) => {
      const updated = { ...prev };
      updated[type][cat].splice(i, 1);
      return { ...updated };
    });
  };

  const handleSave = () => {
    if (isNew) {
      if (!selectedCompany || !selectedDept) {
        alert("Vui lòng chọn công ty và phòng ban!");
        return;
      }

      const newDept = {
        id: Date.now(),
        name: selectedDept,
        company: selectedCompany,
        analyzed: true,
      };

      onSave(null, newDept);
    } else {
      onSave(department.id);
    }
  };

  const handleAddNewCompany = () => {
    if (!newCompanyName.trim()) return;
    companyData[newCompanyName.trim()] = [];
    setSelectedCompany(newCompanyName.trim());
    setIsAddingCompany(false);
    setNewCompanyName("");
  };

  const handleAddNewDept = () => {
    if (!newDeptName.trim()) return;
    if (!companyData[selectedCompany]) companyData[selectedCompany] = [];
    companyData[selectedCompany].push(newDeptName.trim());
    setSelectedDept(newDeptName.trim());
    setIsAddingDept(false);
    setNewDeptName("");
  };

  // Calculate stats
  const getTotalCount = (type) => {
    return Object.values(swotData[type]).reduce((sum, arr) => sum + arr.length, 0);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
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
                  {isNew ? "Tạo phân tích SWOT mới" : `Phân tích SWOT – ${department.name}`}
                </h1>
              </div>
              <p className="text-slate-600 ml-12">
                {isNew
                  ? "Chọn công ty và phòng ban, sau đó điền thông tin phân tích"
                  : "Cập nhật thông tin điểm mạnh, yếu, cơ hội và thách thức"}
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

        {/* Selection Section - Only for new */}
        {isNew && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm mb-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-5">Thông tin phòng ban</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Company Selection */}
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
                      <option key={c} value={c}>
                        {c}
                      </option>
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
                      onKeyPress={(e) => e.key === 'Enter' && handleAddNewCompany()}
                      className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                      autoFocus
                    />
                    <button
                      onClick={handleAddNewCompany}
                      className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
                    >
                      Thêm
                    </button>
                    <button
                      onClick={() => setIsAddingCompany(false)}
                      className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>

              {/* Department Selection */}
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
                        <option key={d} value={d}>
                          {d}
                        </option>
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
                      onKeyPress={(e) => e.key === 'Enter' && handleAddNewDept()}
                      className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                      autoFocus
                    />
                    <button
                      onClick={handleAddNewDept}
                      className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
                    >
                      Thêm
                    </button>
                    <button
                      onClick={() => setIsAddingDept(false)}
                      className="px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SWOT Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {blocks.map((block) => {
            const Icon = block.icon;
            const count = getTotalCount(block.key);
            return (
              <div key={block.key} className={`bg-white rounded-2xl border-2 ${block.border} p-5 shadow-sm hover:shadow-lg transition-all`}>
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 bg-gradient-to-br ${block.color} rounded-xl shadow-md`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className={`text-3xl font-bold ${block.textColor}`}>{count}</div>
                </div>
                <div className="mt-3">
                  <h3 className="text-sm font-bold text-slate-900">{block.title}</h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">{block.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* SWOT Matrix - Compact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {blocks.map((block) => {
            const Icon = block.icon;
            return (
              <div
                key={block.key}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all"
              >
                {/* Block Header */}
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-200">
                  <div className={`p-2 bg-gradient-to-br ${block.color} rounded-lg shadow-md`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-base font-bold text-slate-900">{block.title}</h2>
                    <p className="text-xs text-slate-500">{block.subtitle}</p>
                  </div>
                  <div className={`px-3 py-1 ${block.bg} ${block.textColor} rounded-lg text-sm font-bold`}>
                    {getTotalCount(block.key)} items
                  </div>
                </div>

                {/* Categories */}
                <div className="space-y-4">
                  {categories.map((cat) => {
                    const CategoryIcon = cat.icon;
                    const items = swotData[block.key][cat.name] || [];
                    const inputKey = `${block.key}_${cat.name}`;
                    
                    return (
                      <div key={cat.name} className="border border-slate-200 rounded-xl p-4 hover:border-slate-300 transition-colors">
                        <div className="flex items-center gap-2 mb-3">
                          <CategoryIcon className="w-4 h-4 text-slate-600" />
                          <h3 className="text-sm font-bold text-slate-800">{cat.name}</h3>
                          <span className="text-xs text-slate-500">({items.length})</span>
                        </div>

                        {/* Items List */}
                        {items.length > 0 && (
                          <ul className="space-y-2 mb-3">
                            {items.map((item, i) => (
                              <li key={i}>
                                {editingItem?.type === block.key && editingItem?.cat === cat.name && editingItem?.index === i ? (
                                  <div className="flex items-center gap-2">
                                    <input
                                      type="text"
                                      value={editingItem.value}
                                      onChange={(e) => setEditingItem({ ...editingItem, value: e.target.value })}
                                      onKeyPress={(e) => e.key === 'Enter' && handleUpdateItem()}
                                      className="flex-1 border border-blue-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                      autoFocus
                                    />
                                    <button
                                      onClick={handleUpdateItem}
                                      className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                    <button
                                      onClick={() => setEditingItem(null)}
                                      className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  </div>
                                ) : (
                                  <div className="group flex items-start gap-2 bg-slate-50 rounded-lg p-2.5 hover:bg-slate-100 transition-colors">
                                    <span className="flex-1 text-sm text-slate-700">{item}</span>
                                    <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                                      <button
                                        onClick={() => setEditingItem({ type: block.key, cat: cat.name, index: i, value: item })}
                                        className="p-1 hover:bg-blue-100 text-blue-600 rounded transition-colors"
                                        title="Sửa"
                                      >
                                        <Edit3 className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => handleRemove(block.key, cat.name, i)}
                                        className="p-1 hover:bg-red-100 text-red-600 rounded transition-colors"
                                        title="Xóa"
                                      >
                                        <X className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Add New Item */}
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Nhập nội dung mới..."
                            value={newItemInput[inputKey] || ""}
                            onChange={(e) => setNewItemInput({ ...newItemInput, [inputKey]: e.target.value })}
                            onKeyPress={(e) => e.key === 'Enter' && handleAddItem(block.key, cat.name)}
                            disabled={isNew && (!selectedCompany || !selectedDept)}
                            className={`flex-1 border rounded-lg px-3 py-2 text-sm transition-all ${
                              isNew && (!selectedCompany || !selectedDept)
                                ? "bg-slate-100 text-slate-400 cursor-not-allowed border-slate-200"
                                : "border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 hover:border-slate-300"
                            }`}
                          />
                          <button
                            onClick={() => handleAddItem(block.key, cat.name)}
                            disabled={isNew && (!selectedCompany || !selectedDept)}
                            className={`p-2 rounded-lg transition-colors ${
                              isNew && (!selectedCompany || !selectedDept)
                                ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                                : `${block.bg} ${block.textColor} hover:opacity-80`
                            }`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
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