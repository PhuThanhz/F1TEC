// src/modules/department/analysis/swot/components/OrgChartEditor.jsx
// ĐÃ FIX: BỎ OVERFLOW-X-AUTO ĐỂ KHÔNG CÓ SCROLL THỪA

import { useState } from "react";
import { Tree, TreeNode } from "react-organizational-chart";
import { Plus, Edit2, Trash2, User, Network } from "lucide-react";

const OrgNode = ({ node, onAdd, onEdit, onDelete, readOnly }) => {
  return (
    <div className="bg-white border-2 border-slate-300 rounded-2xl shadow-lg p-6 min-w-72 text-center">
      <div className="flex justify-center -mt-12 mb-4">
        <div className="p-5 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full shadow-2xl">
          <User className="w-8 h-8 text-white" />
        </div>
      </div>

      <h4 className="font-bold text-lg text-slate-900">
        {node.name || "Chưa đặt tên"}
      </h4>
      <p className="text-sm text-slate-600 mt-1">
        {node.title || "Chức vụ"}
      </p>

      {!readOnly && (
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={() => onEdit(node)}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-lg transition-all"
            title="Sửa"
          >
            <Edit2 className="w-4 h-4 text-slate-600" />
          </button>
          <button
            onClick={() => onAdd(node.id)}
            className="p-2.5 bg-blue-100 hover:bg-blue-200 rounded-lg transition-all"
            title="Thêm cấp dưới"
          >
            <Plus className="w-4 h-4 text-blue-600" />
          </button>
          <button
            onClick={() => onDelete(node.id)}
            className="p-2.5 bg-red-100 hover:bg-red-200 rounded-lg transition-all"
            title="Xóa"
          >
            <Trash2 className="w-4 h-4 text-red-600" />
          </button>
        </div>
      )}
    </div>
  );
};

const renderTree = (node, handlers, readOnly) => (
  <TreeNode
    key={node.id}
    label={<OrgNode node={node} {...handlers} readOnly={readOnly} />}
  >
    {node.children?.map((child) => renderTree(child, handlers, readOnly))}
  </TreeNode>
);

export default function OrgChartEditor({ data = [], onChange, readOnly = false }) {
  const safeData = Array.isArray(data) ? data : (data ? [data] : []);

  const [editingNode, setEditingNode] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({ name: "", title: "" });

  const generateId = () => crypto.randomUUID();

  const addNode = (parentId = null) => {
    if (readOnly) return;

    const newNode = {
      id: generateId(),
      name: "Nhân viên mới",
      title: "Chức vụ",
      children: [],
    };

    if (!parentId) {
      onChange([...safeData, newNode]);
      return;
    }

    const addChild = (nodes) =>
      nodes.map((n) =>
        n.id === parentId
          ? { ...n, children: [...(n.children || []), newNode] }
          : { ...n, children: n.children ? addChild(n.children) : n.children }
      );

    onChange(addChild(safeData));
  };

  const updateNode = () => {
    if (readOnly) {
      setEditingNode(null);
      return;
    }

    const update = (nodes) =>
      nodes.map((n) =>
        n.id === editingNode.id
          ? { ...n, name: form.name.trim() || "Chưa đặt tên", title: form.title }
          : { ...n, children: n.children ? update(n.children) : n.children }
      );

    onChange(update(safeData));
    setEditingNode(null);
    setForm({ name: "", title: "" });
  };

  const deleteNode = (id) => {
    if (readOnly) {
      setConfirmDelete(null);
      return;
    }

    const remove = (nodes) =>
      nodes
        .filter((n) => n.id !== id)
        .map((n) => ({ ...n, children: n.children ? remove(n.children) : [] }));

    onChange(remove(safeData));
    setConfirmDelete(null);
  };

  return (
    <div className="min-h-[70vh] bg-gradient-to-b from-slate-50 to-white rounded-2xl p-8">
      {!readOnly && (
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
            <Network className="w-8 h-8 text-blue-600" />
            Sơ đồ tổ chức phòng ban
          </h3>
          <button
            onClick={() => addNode()}
            className="flex items-center gap-3 px-6 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-6 h-6" />
            Thêm thành viên gốc
          </button>
        </div>
      )}

      {readOnly && (
        <div className="mb-10 text-center">
          <h3 className="text-2xl font-bold text-slate-900 flex items-center justify-center gap-3">
            <Network className="w-8 h-8 text-blue-600" />
            Sơ đồ tổ chức phòng ban
          </h3>
        </div>
      )}

      {safeData.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-slate-500 text-lg">Chưa có sơ đồ tổ chức</p>
        </div>
      ) : (
        // ĐÃ BỎ overflow-x-auto → KHÔNG CÒN SCROLL THỪA
        <div className="py-12 flex justify-center">
          <Tree
            lineWidth={"2px"}
            lineColor={"#CBD5E1"}
            lineBorderRadius={"12px"}
            label={<div />}
          >
            {safeData.map((root) =>
              renderTree(
                root,
                {
                  onAdd: addNode,
                  onEdit: (n) => !readOnly && setEditingNode(n) && setForm({ name: n.name || "", title: n.title || "" }),
                  onDelete: readOnly ? () => {} : setConfirmDelete,
                },
                readOnly
              )
            )}
          </Tree>
        </div>
      )}

      {/* Modal edit và delete giữ nguyên như cũ */}
      {!readOnly && editingNode && (
        // ... (giữ nguyên modal edit)
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl">
            <h3 className="text-xl font-bold mb-6">Chỉnh sửa thông tin</h3>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Họ và tên" className="w-full mb-4 px-4 py-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none" autoFocus />
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Chức vụ" className="w-full mb-6 px-4 py-3 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none" />
            <div className="flex justify-end gap-4">
              <button onClick={() => setEditingNode(null)} className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium">Hủy</button>
              <button onClick={updateNode} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">Lưu</button>
            </div>
          </div>
        </div>
      )}

      {!readOnly && confirmDelete && (
        // ... (giữ nguyên modal delete)
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-red-600 mb-4">Xác nhận xóa</h3>
            <p className="mb-6 text-slate-700">Xóa thành viên này sẽ xóa toàn bộ cấp dưới. Bạn chắc chắn?</p>
            <div className="flex justify-end gap-4">
              <button onClick={() => setConfirmDelete(null)} className="px-6 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium">Hủy</button>
              <button onClick={() => deleteNode(confirmDelete)} className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium">Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}