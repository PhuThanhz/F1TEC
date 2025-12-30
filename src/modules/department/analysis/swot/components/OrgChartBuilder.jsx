// src/components/OrgChartBuilder.jsx
import { useState } from "react";
import { Network, UserPlus, Trash2, Edit2, Plus, X } from "lucide-react";

// Component render từng node trong cây
const OrgChartNode = ({ node, onEdit, onDelete, onAddChild, disabled }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="group relative">
        <div className="bg-white border-2 border-blue-300 rounded-lg p-4 shadow-md hover:shadow-xl transition-all min-w-[200px]">
          <div className="text-center">
            <div className="font-bold text-slate-900 text-sm mb-1">{node.position}</div>
            <div className="text-slate-600 text-xs">{node.name}</div>
          </div>
          
          {!disabled && (
            <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
              <button
                onClick={() => onEdit(node)}
                className="p-1.5 bg-blue-500 text-white rounded-full hover:bg-blue-600 shadow-lg"
                title="Chỉnh sửa"
                type="button"
              >
                <Edit2 className="w-3 h-3" />
              </button>
              <button
                onClick={() => onAddChild(node)}
                className="p-1.5 bg-green-500 text-white rounded-full hover:bg-green-600 shadow-lg"
                title="Thêm cấp dưới"
                type="button"
              >
                <UserPlus className="w-3 h-3" />
              </button>
              <button
                onClick={() => onDelete(node)}
                className="p-1.5 bg-red-500 text-white rounded-full hover:bg-red-600 shadow-lg"
                title="Xóa"
                type="button"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {node.children && node.children.length > 0 && (
        <>
          <div className="w-0.5 h-8 bg-blue-300"></div>
          <div className="flex gap-8 relative">
            {node.children.length > 1 && (
              <div className="absolute top-0 h-0.5 bg-blue-300" style={{
                width: `calc(100% - 200px)`,
                left: '50%',
                transform: 'translateX(-50%)'
              }}></div>
            )}
            {node.children.map((child) => (
              <div key={child.id} className="relative">
                {node.children.length > 1 && (
                  <div className="absolute top-0 left-1/2 w-0.5 h-8 bg-blue-300 -translate-x-1/2 -translate-y-8"></div>
                )}
                <OrgChartNode 
                  node={child} 
                  onEdit={onEdit}
                  onDelete={onDelete}
                  onAddChild={onAddChild}
                  disabled={disabled}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

// Modal thêm/sửa node
const OrgChartModal = ({ isOpen, onClose, onSave, editingNode, parentNode }) => {
  const [position, setPosition] = useState(editingNode?.position || "");
  const [name, setName] = useState(editingNode?.name || "");

  const handleSave = () => {
    if (!position.trim() || !name.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }
    onSave({ position: position.trim(), name: name.trim() });
    setPosition("");
    setName("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center gap-3 p-6 border-b-2 border-slate-200 bg-gradient-to-r from-blue-500 to-blue-600">
          <Network className="w-6 h-6 text-white" />
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white">
              {editingNode ? "Chỉnh sửa vị trí" : parentNode ? "Thêm cấp dưới" : "Thêm vị trí mới"}
            </h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-lg transition-colors" type="button">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Chức vụ <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="VD: Trưởng phòng Hành chính Nhân sự"
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none"
              autoFocus
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Họ và tên <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="VD: Mr. Nguyễn Quốc Thanh"
              className="w-full px-4 py-3 border-2 border-slate-300 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 p-6 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-all"
            type="button"
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-br from-blue-500 to-blue-600 hover:shadow-lg shadow-md transition-all"
            type="button"
          >
            Lưu
          </button>
        </div>
      </div>
    </div>
  );
};

// Component chính - OrgChartBuilder
export default function OrgChartBuilder({ value, onChange, disabled }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNode, setEditingNode] = useState(null);
  const [parentNode, setParentNode] = useState(null);

  const generateId = () => `node_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  // Tìm và update node trong cây
  const findAndUpdateNode = (tree, nodeId, updater) => {
    if (tree.id === nodeId) {
      return updater(tree);
    }
    if (tree.children) {
      return {
        ...tree,
        children: tree.children.map(child => findAndUpdateNode(child, nodeId, updater))
      };
    }
    return tree;
  };

  // Tìm và xóa node trong cây
  const findAndDeleteNode = (tree, nodeId) => {
    if (tree.children) {
      return {
        ...tree,
        children: tree.children
          .filter(child => child.id !== nodeId)
          .map(child => findAndDeleteNode(child, nodeId))
      };
    }
    return tree;
  };

  // Xử lý thêm root node
  const handleAddRoot = () => {
    if (disabled) return;
    setEditingNode(null);
    setParentNode(null);
    setIsModalOpen(true);
  };

  // Xử lý sửa node
  const handleEditNode = (node) => {
    if (disabled) return;
    setEditingNode(node);
    setParentNode(null);
    setIsModalOpen(true);
  };

  // Xử lý thêm child node
  const handleAddChild = (parent) => {
    if (disabled) return;
    setEditingNode(null);
    setParentNode(parent);
    setIsModalOpen(true);
  };

  // Xử lý xóa node
  const handleDeleteNode = (node) => {
    if (disabled) return;
    if (!confirm(`Xóa "${node.position}" và tất cả cấp dưới?`)) return;

    if (value?.id === node.id) {
      // Xóa root
      onChange?.(null);
    } else {
      // Xóa node con
      const updatedTree = findAndDeleteNode(value, node.id);
      onChange?.(updatedTree);
    }
  };

  // Xử lý lưu node
  const handleSaveNode = ({ position, name }) => {
    let updatedTree;

    if (editingNode) {
      // Sửa node
      updatedTree = findAndUpdateNode(value, editingNode.id, (node) => ({
        ...node,
        position,
        name
      }));
    } else if (parentNode) {
      // Thêm child
      const newNode = {
        id: generateId(),
        position,
        name,
        children: []
      };
      updatedTree = findAndUpdateNode(value, parentNode.id, (node) => ({
        ...node,
        children: [...(node.children || []), newNode]
      }));
    } else {
      // Thêm root
      updatedTree = {
        id: generateId(),
        position,
        name,
        children: []
      };
    }

    onChange?.(updatedTree);
    setIsModalOpen(false);
    setEditingNode(null);
    setParentNode(null);
  };

  return (
    <>
      <OrgChartModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNode(null);
          setParentNode(null);
        }}
        onSave={handleSaveNode}
        editingNode={editingNode}
        parentNode={parentNode}
      />

      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md">
              <Network className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Sơ đồ tổ chức</h3>
              <p className="text-xs text-slate-500">
                {!value ? "Chưa có sơ đồ" : "Sơ đồ tổ chức phòng ban"}
              </p>
            </div>
          </div>

          {!value && (
            <button
              onClick={handleAddRoot}
              disabled={disabled}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                disabled
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                  : "bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:shadow-lg shadow-md"
              }`}
              type="button"
            >
              <Plus className="w-4 h-4" />
              Tạo sơ đồ
            </button>
          )}
        </div>

        {!value ? (
          <div className="text-center py-12 px-4">
            <div className="inline-flex p-4 bg-blue-50 rounded-2xl mb-4">
              <Network className="w-8 h-8 text-blue-400" />
            </div>
            <p className="text-base text-slate-600 font-medium mb-2">Chưa có sơ đồ tổ chức</p>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Nhấn nút "Tạo sơ đồ" để bắt đầu xây dựng sơ đồ tổ chức
            </p>
          </div>
        ) : (
          <div className="bg-slate-50 rounded-xl p-8 overflow-x-auto">
            <div className="inline-block min-w-full">
              <OrgChartNode
                node={value}
                onEdit={handleEditNode}
                onDelete={handleDeleteNode}
                onAddChild={handleAddChild}
                disabled={disabled}
              />
            </div>
          </div>
        )}
      </div>
    </>
  );
}