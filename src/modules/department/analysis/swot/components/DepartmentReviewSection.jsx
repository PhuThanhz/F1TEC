// src/components/DepartmentReviewSection.jsx
// PHIÊN BẢN ĐÃ FIX HOÀN TOÀN - SƠ ĐỒ TỔ CHỨC HIỂN THỊ ĐÚNG Ở PHẦN XEM LẠI

import { useState } from "react";
import {
  Eye,
  Plus,
  X,
  CheckCircle2,
  Network,
  Users,
  AlertCircle,
  FileText,
} from "lucide-react";

// TipTap
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Underline } from "@tiptap/extension-underline";
import { Color } from "@tiptap/extension-color";
import { TextStyle } from "@tiptap/extension-text-style";
import { Highlight } from "@tiptap/extension-highlight";
import { TextAlign } from "@tiptap/extension-text-align";
import { Link } from "@tiptap/extension-link";

// Component OrgChart
import OrgChartEditor from "./OrgChartEditor";

export default function DepartmentReviewSection({
  disabled = false,
  value = {},
  onChange,
}) {
  const [activeTab, setActiveTab] = useState("achievements");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  // TipTap Editor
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

  // Đảm bảo tất cả đều là mảng, đặc biệt orgChart
  const reviewData = {
    achievements: Array.isArray(value.achievements) ? value.achievements : [],
    orgChart: Array.isArray(value.orgChart) ? value.orgChart : [],
    departmentFeedback: Array.isArray(value.departmentFeedback) ? value.departmentFeedback : [],
    limitations: Array.isArray(value.limitations) ? value.limitations : [],
    others: Array.isArray(value.others) ? value.others : [],
  };

  const tabs = [
    { key: "achievements", title: "Kết quả thực hiện", icon: CheckCircle2, color: "emerald", gradient: "from-emerald-500 to-emerald-600" },
    { key: "orgChart", title: "Sơ đồ tổ chức", icon: Network, color: "blue", gradient: "from-blue-500 to-blue-600" },
    { key: "departmentFeedback", title: "Đánh giá từ phòng ban", icon: Users, color: "purple", gradient: "from-purple-500 to-purple-600" },
    { key: "limitations", title: "Hạn chế / Chưa làm được", icon: AlertCircle, color: "amber", gradient: "from-amber-500 to-amber-600" },
    { key: "others", title: "Ghi chú khác", icon: FileText, color: "slate", gradient: "from-slate-500 to-slate-600" },
  ];

  const currentTab = tabs.find((t) => t.key === activeTab);
  const currentItems = reviewData[activeTab] || [];
  const Icon = currentTab?.icon;

  // Hàm mở modal thêm/sửa
  const handleAddItem = () => {
    if (activeTab === "orgChart") {
      setIsModalOpen(true);
    } else {
      setModalTitle("");
      editor?.commands.setContent("");
      setEditingIndex(null);
      setIsModalOpen(true);
    }
  };

  const handleEditItem = (index) => {
    if (disabled || activeTab === "orgChart") return;
    const item = currentItems[index];
    setModalTitle(item.title || "");
    editor?.commands.setContent(item.content || "");
    setEditingIndex(index);
    setIsModalOpen(true);
  };

  const handleSaveItem = () => {
    const trimmedTitle = modalTitle.trim();
    if (!trimmedTitle) {
      alert("Vui lòng nhập tiêu đề chính");
      return;
    }

    const newItem = { title: trimmedTitle, content: editor?.getHTML() || "" };

    let updatedItems;
    if (editingIndex === null) {
      updatedItems = [...currentItems, newItem];
    } else {
      updatedItems = currentItems.map((item, i) => (i === editingIndex ? newItem : item));
    }

    onChange?.({ ...value, [activeTab]: updatedItems });

    setIsModalOpen(false);
    setModalTitle("");
    editor?.commands.setContent("");
  };

  const handleRemoveItem = (index) => {
    if (disabled) return;
    const updatedItems = currentItems.filter((_, i) => i !== index);
    onChange?.({ ...value, [activeTab]: updatedItems });
  };

  const getTotalItems = () => {
    return Object.values(reviewData).reduce((sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0), 0);
  };

  const countOrgMembers = () => {
    if (reviewData.orgChart.length === 0) return 0;
    const countNodes = (nodes) => nodes.reduce((sum, node) => sum + 1 + countNodes(node.children || []), 0);
    return reviewData.orgChart.reduce((sum, root) => sum + countNodes([root]), 0);
  };

  const MenuBar = () => {
    if (!editor) return null;
    return (
      <div className="flex flex-wrap gap-1 p-3 bg-slate-50 border-b border-slate-200">
        <button onClick={() => editor.chain().focus().toggleBold().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("bold") ? "bg-slate-300" : ""}`} title="Đậm"><strong>B</strong></button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("italic") ? "bg-slate-300" : ""}`} title="Nghiêng"><em>I</em></button>
        <button onClick={() => editor.chain().focus().toggleUnderline().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("underline") ? "bg-slate-300" : ""}`} title="Gạch chân"><u>U</u></button>
        <div className="w-px bg-slate-300 mx-1" />
        <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("bulletList") ? "bg-slate-300" : ""}`}>• List</button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("orderedList") ? "bg-slate-300" : ""}`}>1. List</button>
        <div className="w-px bg-slate-300 mx-1" />
        <button onClick={() => editor.chain().focus().toggleHighlight().run()} className={`p-2 rounded hover:bg-slate-200 ${editor.isActive("highlight") ? "bg-yellow-200" : ""}`}>Highlight</button>
        <input type="color" onChange={(e) => editor.chain().focus().setColor(e.target.value).run()} value={editor.getAttributes("textStyle").color || "#000000"} className="w-8 h-8 rounded cursor-pointer" title="Màu chữ" />
      </div>
    );
  };

  return (
    <>
      {/* Modal chỉnh sửa SƠ ĐỒ TỔ CHỨC - ĐÃ SỬA ĐÚNG CẤU TRÚC */}
      {isModalOpen && activeTab === "orgChart" && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-7xl max-h-[95vh] overflow-hidden flex flex-col">
            <div className="flex items-center gap-4 p-8 border-b-2 border-slate-200 bg-gradient-to-r from-blue-500 to-blue-600">
              <div className="p-3 bg-white/20 rounded-2xl">
                <Network className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white">Chỉnh sửa sơ đồ tổ chức</h3>
                <p className="text-white/90">Thêm, sửa, xóa thành viên và sắp xếp cấu trúc phòng ban</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-white/20 rounded-xl transition-colors">
                <X className="w-7 h-7 text-white" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-gradient-to-b from-slate-50 to-white">
              <OrgChartEditor
                data={reviewData.orgChart}  // Truyền trực tiếp mảng root nodes
                onChange={(newOrgData) => {
                  onChange?.({
                    ...value,
                    orgChart: newOrgData,  // Lưu trực tiếp mảng nodes, KHÔNG bọc thêm gì cả
                  });
                }}
                readOnly={false}
              />
            </div>
            <div className="p-8 border-t bg-slate-50 text-right">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-10 py-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white text-lg font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all"
              >
                Đóng & Lưu
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal TipTap cho các tab khác - giữ nguyên */}
      {isModalOpen && activeTab !== "orgChart" && currentTab && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
            <div className={`flex items-center gap-3 p-6 border-b-2 border-slate-200 bg-gradient-to-r ${currentTab.gradient}`}>
              <div className="p-2.5 bg-white/20 rounded-xl">
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white">
                  {editingIndex === null ? "Thêm nội dung mới" : "Chỉnh sửa nội dung"}
                </h3>
                <p className="text-sm text-white/90">{currentTab.title}</p>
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
                  placeholder="VD: Tăng trưởng doanh thu vượt 25% kế hoạch"
                  className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none text-base"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Nội dung chi tiết</label>
                <div className="border-2 border-slate-300 rounded-xl overflow-hidden shadow-sm">
                  <MenuBar />
                  <EditorContent editor={editor} />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3 p-6 border-t border-slate-100">
              <button onClick={() => setIsModalOpen(false)} className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100">
                Hủy
              </button>
              <button
                onClick={handleSaveItem}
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

      {/* Main UI */}
      <div className="bg-white rounded-2xl border-2 border-blue-200 shadow-sm hover:shadow-lg transition-all overflow-hidden">
        <div className="flex items-center gap-3 p-6 pb-5 border-b-2 border-slate-200 bg-gradient-to-r from-blue-50 to-slate-50">
          <div className="p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg shadow-blue-500/30">
            <Eye className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-slate-900">Nhìn lại</h2>
            <p className="text-sm text-slate-600 font-medium">Tổng hợp đánh giá và phản hồi về hoạt động phòng ban</p>
          </div>
          <div className="px-4 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md">
            {getTotalItems()} mục
          </div>
        </div>

        <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto">
          {tabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.key;
            const itemCount = tab.key === "orgChart" ? (reviewData.orgChart.length > 0 ? 1 : 0) : (reviewData[tab.key]?.length || 0);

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
                <span>{tab.title}</span>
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
                <h3 className="text-base font-bold text-slate-900">{currentTab?.title}</h3>
                <p className="text-xs text-slate-500">
                  {currentItems.length === 0 ? "Chưa có nội dung" : activeTab === "orgChart" ? `${countOrgMembers()} thành viên` : `${currentItems.length} mục`}
                </p>
              </div>
            </div>

            <button
              onClick={handleAddItem}
              disabled={disabled}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                disabled
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                  : `bg-gradient-to-br ${currentTab?.gradient} text-white hover:shadow-lg shadow-md`
              }`}
            >
              <Plus className="w-4 h-4" />
              {activeTab === "orgChart" ? "Chỉnh sửa sơ đồ" : "Thêm nội dung"}
            </button>
          </div>

          {currentItems.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className={`inline-flex p-4 bg-${currentTab?.color}-50 rounded-2xl mb-4`}>
                <Icon className={`w-8 h-8 text-${currentTab?.color}-400`} />
              </div>
              <p className="text-base text-slate-600 font-medium mb-2">Chưa có nội dung</p>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Nhấn nút {activeTab === "orgChart" ? '"Chỉnh sửa sơ đồ"' : '"Thêm nội dung"'} để bắt đầu
              </p>
            </div>
          ) : activeTab === "orgChart" ? (
            <div
              onClick={!disabled ? handleAddItem : undefined}
              className={`border-4 border-dashed rounded-3xl p-16 text-center transition-all ${!disabled ? "border-blue-300 cursor-pointer hover:border-blue-500 hover:bg-blue-50" : "border-slate-200"}`}
            >
              <Network className="w-20 h-20 text-blue-500 mx-auto mb-6" />
              <p className="text-xl font-bold text-slate-800">Nhấn để chỉnh sửa sơ đồ tổ chức</p>
              <p className="text-slate-600 mt-2">Hiện có {countOrgMembers()} thành viên</p>
            </div>
          ) : (
            <div className="space-y-4">
              {currentItems.map((item, index) => (
                <div
                  key={index}
                  onClick={() => handleEditItem(index)}
                  className="group flex items-start gap-4 bg-slate-50 rounded-xl p-5 border-2 border-slate-200 hover:bg-white hover:border-slate-300 hover:shadow-md transition-all cursor-pointer"
                >
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${currentTab?.gradient} text-white text-sm font-bold flex items-center justify-center shadow-md`}>
                    {index + 1}
                  </span>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-base mb-2">{item.title}</h4>
                    {item.content && (
                      <div className="prose prose-sm max-w-none text-slate-600" dangerouslySetInnerHTML={{ __html: item.content }} />
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveItem(index);
                    }}
                    disabled={disabled}
                    className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-100 text-red-600 rounded-lg transition-all"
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
    </>
  );
}