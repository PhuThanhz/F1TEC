// src/modules/department/analysis/development-plan/components/DevelopmentPlanForm.jsx
import { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  Save, 
  Target, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle,
  Plus,
  X,
  Eye,
  ChevronDown
} from "lucide-react";

// TipTap imports
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Underline } from "@tiptap/extension-underline";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import { Highlight } from "@tiptap/extension-highlight";
import { TextAlign } from "@tiptap/extension-text-align";
import { Link } from "@tiptap/extension-link";

const LOCAL_STORAGE_KEY = "developmentPlanDraft";

// Danh sách công ty và phòng ban tương ứng
const COMPANIES = [
  {
    name: "Công ty Cổ phần chế biến thực phẩm Hoa Sen Việt",
    departments: [

      "Phòng Kinh doanh",
      "Phòng Marketing",

      "Phòng Tài chính - Kế toán",

         "Phòng Hành Chính Nhân Sự",
    ],
  },
  {
    name: "Công ty Cổ phần chế biến thực phẩm Hoa Sen Việt",
    departments: [

      "Phòng Hành Chính Nhân Sự",

    ],
  },
  {
    name: "Công ty Cổ phần chế biến thực phẩm Hoa Sen Việt",
    departments: [
      
      "Phòng Hành Chính Nhân Sự",
    ],
  },
  // Có thể thêm nhiều công ty khác nếu cần
];

export default function DevelopmentPlanForm({ onSubmit, onCancel, plan }) {
  const defaultCompany = COMPANIES[0].name;
  const defaultDepartment = COMPANIES[0].departments[0];

  const initialData = plan || {
    name: "",
    company: defaultCompany,
    department: defaultDepartment,
    strengthObjectives: [],
    weaknessObjectives: [],
    opportunityObjectives: [],
    threatObjectives: [],
    status: "Đang triển khai",
    year: new Date().getFullYear() + 1,
  };

  const [formData, setFormData] = useState(initialData);
  const [activeTab, setActiveTab] = useState("strength");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Color,
      TextStyle,
      Highlight.configure({ multicolor: true }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Link.configure({ openOnClick: false, autolink: true }),
    ],
    content: "",
    editorProps: {
      attributes: {
        class: "prose prose-sm max-w-none focus:outline-none min-h-48 p-4",
      },
    },
  });

  // Load draft khi thêm mới
  useEffect(() => {
    if (!plan) {
      const draft = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (draft) {
        try {
          const parsed = JSON.parse(draft);
          setFormData({ ...initialData, ...parsed });
        } catch (e) {
          console.warn("Không load được draft");
        }
      }
    }
  }, [plan]);

  // Lưu draft tự động khi đang thêm mới
  useEffect(() => {
    if (!plan) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(formData));
    }
  }, [formData, plan]);

  // Lấy danh sách phòng ban theo công ty hiện tại
  const currentCompanyObj = COMPANIES.find(c => c.name === formData.company) || COMPANIES[0];
  const availableDepartments = currentCompanyObj.departments;

  // Khi thay đổi công ty → tự động chọn phòng ban đầu tiên nếu phòng hiện tại không hợp lệ
  useEffect(() => {
    if (!availableDepartments.includes(formData.department)) {
      setFormData(prev => ({ ...prev, department: availableDepartments[0] }));
    }
  }, [formData.company, availableDepartments, formData.department]);

  const tabs = [
    { key: "strength", label: "Phát triển điểm mạnh", icon: TrendingUp, color: "emerald", gradient: "from-emerald-500 to-emerald-600", field: "strengthObjectives" },
    { key: "weakness", label: "Khắc phục điểm yếu", icon: TrendingDown, color: "rose", gradient: "from-rose-500 to-pink-600", field: "weaknessObjectives" },
    { key: "opportunity", label: "Tận dụng cơ hội", icon: Target, color: "blue", gradient: "from-blue-500 to-indigo-600", field: "opportunityObjectives" },
    { key: "threat", label: "Loại bỏ thách thức", icon: AlertTriangle, color: "amber", gradient: "from-amber-500 to-orange-600", field: "threatObjectives" },
  ];

  const currentTab = tabs.find(t => t.key === activeTab);
  const currentObjectives = formData[currentTab?.field] || [];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const openModalAdd = () => {
    setModalTitle("");
    editor?.commands.setContent("");
    setEditingIndex(null);
    setIsModalOpen(true);
  };

  const openModalEdit = (index) => {
    const obj = currentObjectives[index];
    setModalTitle(obj.title || "");
    editor?.commands.setContent(obj.content || "");
    setEditingIndex(index);
    setIsModalOpen(true);
  };

  const saveObjective = () => {
    const trimmedTitle = modalTitle.trim();
    if (!trimmedTitle) {
      alert("Vui lòng nhập tiêu đề mục tiêu");
      return;
    }

    const newObj = {
      title: trimmedTitle,
      content: editor?.getHTML() || ""
    };

    let updatedObjs;
    if (editingIndex === null) {
      updatedObjs = [...currentObjectives, newObj];
    } else {
      updatedObjs = currentObjectives.map((obj, i) => 
        i === editingIndex ? newObj : obj
      );
    }

    setFormData(prev => ({ ...prev, [currentTab.field]: updatedObjs }));
    setIsModalOpen(false);
    setModalTitle("");
    editor?.commands.setContent("");
    setEditingIndex(null);
  };

  const removeObjective = (index) => {
    const updatedObjs = currentObjectives.filter((_, i) => i !== index);
    setFormData(prev => ({ ...prev, [currentTab.field]: updatedObjs }));
  };

  const getTotalObjectives = () => {
    return tabs.reduce((sum, tab) => sum + (formData[tab.field]?.length || 0), 0);
  };

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Vui lòng nhập tên kế hoạch!");
      return;
    }
    if (getTotalObjectives() === 0) {
      alert("Vui lòng thêm ít nhất một mục tiêu!");
      return;
    }

    if (!plan) localStorage.removeItem(LOCAL_STORAGE_KEY);
    onSubmit(formData);
  };

  const MenuBar = () => {
    if (!editor) return null;
    return (
      <div className="flex flex-wrap gap-1 p-3 bg-slate-50 border-b border-slate-200">
        <button onClick={() => editor.chain().focus().toggleBold().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("bold") ? "bg-slate-300" : ""}`}><strong>B</strong></button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("italic") ? "bg-slate-300" : ""}`}><em>I</em></button>
        <button onClick={() => editor.chain().focus().toggleUnderline().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("underline") ? "bg-slate-300" : ""}`}><u>U</u></button>
        <div className="w-px bg-slate-300 mx-1" />
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("bulletList") ? "bg-slate-300" : ""}`}>• List</button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("orderedList") ? "bg-slate-300" : ""}`}>1. List</button>
        <div className="w-px bg-slate-300 mx-1" />
        <button onClick={() => editor.chain().focus().toggleHighlight().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("highlight") ? "bg-yellow-200" : ""}`}>Highlight</button>
        <input type="color" onChange={(e) => editor.chain().focus().setColor(e.target.value).run()} value={editor.getAttributes("textStyle").color || "#000000"} className="w-8 h-8 rounded cursor-pointer" />
      </div>
    );
  };

  const Icon = currentTab?.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* THÔNG TIN CƠ BẢN - CÔNG TY + PHÒNG BAN */}
        <div className="bg-white rounded-2xl border-2 border-blue-200 shadow-lg overflow-hidden">
          <div className="flex items-center gap-4 p-6 border-b-2 border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="p-3.5 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl shadow-lg shadow-indigo-500/30">
              <Target className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900">
                {plan ? "Chỉnh sửa kế hoạch phát triển" : "Thêm kế hoạch phát triển mới"}
              </h2>
              <p className="text-sm text-slate-600 mt-1">Dựa trên phân tích SWOT của phòng ban</p>
            </div>
            <button onClick={onCancel} className="inline-flex items-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-all">
              <ArrowLeft className="w-5 h-5" />
              Quay lại
            </button>
          </div>

          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Tên kế hoạch <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Ví dụ: Nâng cao năng lực đội ngũ kỹ thuật"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  className="w-full px-5 py-4 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none"
                />
              </div>

              {/* CÔNG TY - DROPDOWN */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Công ty <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={formData.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    className="w-full px-5 py-4 pr-12 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none appearance-none bg-white cursor-pointer text-base"
                  >
                    {COMPANIES.map((comp) => (
                      <option key={comp.name} value={comp.name}>
                        {comp.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* PHÒNG BAN - DROPDOWN, PHỤ THUỘC CÔNG TY */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Phòng ban thực hiện <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  value={formData.department}
                  onChange={(e) => handleChange("department", e.target.value)}
                  className="w-full px-5 py-4 pr-12 border-2 border-slate-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none appearance-none bg-white cursor-pointer text-base"
                >
                  {availableDepartments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* PHẦN SWOT - GIỮ NGUYÊN */}
        <div className="bg-white rounded-2xl border-2 border-blue-200 shadow-lg overflow-hidden">
          <div className="flex items-center gap-3 p-6 pb-5 border-b-2 border-slate-200 bg-gradient-to-r from-blue-50 to-slate-50">
            <div className="p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-slate-900">Kế hoạch phát triển</h2>
              <p className="text-sm text-slate-600 font-medium">
                Thêm các mục tiêu cụ thể cho từng hướng phát triển
              </p>
            </div>
            <div className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md">
              {getTotalObjectives()} mục
            </div>
          </div>

          <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isActive = activeTab === tab.key;
              const itemCount = formData[tab.field]?.length || 0;

              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2 px-5 py-4 font-medium text-sm whitespace-nowrap transition-all relative ${
                    isActive
                      ? `text-${tab.color}-700 bg-white border-b-3 border-${tab.color}-600`
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  <div className={`p-1.5 rounded-lg ${isActive ? `bg-gradient-to-br ${tab.gradient} shadow-md` : "bg-slate-200"}`}>
                    <TabIcon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-600"}`} />
                  </div>
                  <span>{tab.label}</span>
                  {itemCount > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${isActive ? `bg-${tab.color}-100 text-${tab.color}-700` : 'bg-slate-200 text-slate-600'}`}>
                      {itemCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div className={`p-2 bg-gradient-to-br ${currentTab?.gradient} rounded-lg shadow-md`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900">{currentTab?.label}</h3>
                  <p className="text-xs text-slate-500">
                    {currentObjectives.length === 0 ? "Chưa có nội dung" : `${currentObjectives.length} mục`}
                  </p>
                </div>
              </div>

              <button
                onClick={openModalAdd}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-br ${currentTab?.gradient} text-white hover:shadow-lg shadow-md transition-all`}
              >
                <Plus className="w-4 h-4" />
                Thêm nội dung
              </button>
            </div>

            {currentObjectives.length === 0 ? (
              <div className="text-center py-12 px-4">
                <div className={`inline-flex p-4 bg-${currentTab?.color}-50 rounded-2xl mb-4`}>
                  <Icon className={`w-8 h-8 text-${currentTab?.color}-400`} />
                </div>
                <p className="text-base text-slate-600 font-medium mb-2">Chưa có nội dung</p>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Nhấn nút "Thêm nội dung" để bắt đầu
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {currentObjectives.map((obj, index) => (
                  <div
                    key={index}
                    onClick={() => openModalEdit(index)}
                    className="group flex items-start gap-4 bg-slate-50 rounded-xl p-5 border-2 border-slate-200 hover:bg-white hover:border-slate-300 hover:shadow-md transition-all cursor-pointer"
                  >
                    <span
                      className={`flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${currentTab?.gradient} text-white text-sm font-bold flex items-center justify-center shadow-md`}
                    >
                      {index + 1}
                    </span>

                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 text-base mb-2">
                        {obj.title}
                      </h4>
                      {obj.content && (
                        <div
                          className="prose prose-sm max-w-none text-slate-600"
                          dangerouslySetInnerHTML={{ __html: obj.content }}
                        />
                      )}
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeObjective(index);
                      }}
                      className="opacity-0 group-hover:opacity-100 flex-shrink-0 p-2 hover:bg-red-100 text-red-600 rounded-lg transition-all"
                      title="Xóa mục này"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Nút lưu */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-br from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-2xl transition-all"
          >
            <Save className="w-6 h-6" />
            {plan ? "Cập nhật kế hoạch" : "Lưu kế hoạch phát triển"}
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && currentTab && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className={`flex items-center gap-3 p-6 border-b-2 border-slate-200 bg-gradient-to-r ${currentTab.gradient}`}>
              <div className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">
                  {editingIndex === null ? "Thêm nội dung mới" : "Chỉnh sửa nội dung"}
                </h3>
                <p className="text-sm text-white/90">{currentTab.label}</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-white/20 rounded-lg">
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Tiêu đề chính <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={modalTitle}
                  onChange={(e) => setModalTitle(e.target.value)}
                  placeholder="VD: Tăng cường đào tạo kỹ năng chuyên môn"
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none text-base"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Nội dung chi tiết
                </label>
                <div className="border-2 border-slate-300 rounded-xl overflow-hidden shadow-sm">
                  <MenuBar />
                  <EditorContent editor={editor} />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-slate-100">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-all">
                Hủy
              </button>
              <button
                onClick={saveObjective}
                disabled={!modalTitle.trim()}
                className={`px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all ${
                  modalTitle.trim()
                    ? `bg-gradient-to-br ${currentTab.gradient} hover:shadow-lg shadow-md`
                    : "bg-slate-300 cursor-not-allowed"
                }`}
              >
                {editingIndex === null ? "Lưu nội dung" : "Cập nhật"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}