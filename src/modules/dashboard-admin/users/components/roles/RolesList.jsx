// src/modules/users/components/roles/RolesList.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserGroupIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  ArrowUturnLeftIcon,
  XMarkIcon,
  PencilIcon,
  TrashIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

// Mock data cho danh sách vai trò - Cập nhật ngày tạo gần với hiện tại (2025)
const mockRoles = [
  {
    id: 1,
    name: "Nhân viên trực chat",
    code: "HaraSocialUser",
    creator: "Lotusjapanmall",
    createdAt: "06/10/2025 10:30"
  },
  {
    id: 2,
    name: "Nhân viên cửa hàng",
    code: "StaffUser",
    creator: "Lotusjapanmall",
    createdAt: "05/10/2025 14:15"
  },
  {
    id: 3,
    name: "Cửa hàng trưởng",
    code: "StoreManager",
    creator: "Lotusjapanmall",
    createdAt: "04/10/2025 09:45"
  },
  {
    id: 4,
    name: "Quản trị viên",
    code: "ADMIN",
    creator: "Lotusjapanmall",
    createdAt: "03/10/2025 16:20"
  }
];

// Constants cho styling nhất quán, tối giản nhưng xịn sò hơn với gradient nhẹ và shadow tinh tế
const CONTAINER_BASE =
  "bg-white rounded-xl shadow-sm border border-gray-200 p-6"; // Thêm border mỏng cho edge sắc nét
const INPUT_BASE =
  "w-full px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-sm border border-gray-300 transition-all duration-200"; // Thêm ring rộng hơn và duration mượt
const TABLE_HEADER = "bg-gradient-to-r from-gray-50 to-gray-100"; // Gradient nhẹ cho header
const BUTTON_PRIMARY =
  "flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-sm hover:shadow-md"; // Gradient + shadow hover
const BUTTON_SECONDARY =
  "px-3 py-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-all duration-200 flex items-center gap-2"; // Rounded-lg cho nhất quán
const BUTTON_DANGER =
  "flex items-center gap-2 px-3 py-2 text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-all duration-200"; // Nút xóa xịn

const RolesList = ({ onBack }) => {
  const navigate = useNavigate();
  const [roles, setRoles] = useState(mockRoles);
  const [filteredRoles, setFilteredRoles] = useState(roles);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load roles from localStorage
    const savedRoles = localStorage.getItem("roles");
    if (savedRoles) {
      const parsedRoles = JSON.parse(savedRoles);
      setRoles(parsedRoles);
      setFilteredRoles(parsedRoles);
    } else {
      setRoles(mockRoles);
      setFilteredRoles(mockRoles);
      localStorage.setItem("roles", JSON.stringify(mockRoles));
    }
  }, []);

  useEffect(() => {
    const filtered = roles.filter((role) => {
      const matchesSearch =
        role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        role.creator.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    });
    setFilteredRoles(filtered);
  }, [searchTerm, roles]);

  const handleCreateNew = () => {
    navigate("/users/roles/create");
  };

  const handleEdit = (id) => {
    navigate(`/users/roles/edit/${id}`);
  };

  const handleDelete = (id) => {
    if (
      window.confirm(
        `Bạn có chắc chắn muốn xóa vai trò này? Hành động này không thể hoàn tác.`
      )
    ) {
      const updatedRoles = roles.filter((role) => role.id !== id);
      setRoles(updatedRoles);
      setFilteredRoles(updatedRoles);
      localStorage.setItem("roles", JSON.stringify(updatedRoles));
    }
  };

  const handleBackToOverview = () => {
    if (onBack) {
      onBack();
    } else {
      navigate("/users/overview");
    }
  };

  const resetSearch = () => {
    setSearchTerm("");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px] bg-gray-50 rounded-xl border border-gray-200">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
      {/* Header - Xịn hơn với gradient bg nhẹ */}
      <div className={CONTAINER_BASE}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div className="flex items-center gap-4">
            <button onClick={handleBackToOverview} className={BUTTON_SECONDARY}>
              <ArrowUturnLeftIcon className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Danh sách Vai trò
              </h1>
              <p className="text-gray-600 text-sm mt-1">
                Quản lý vai trò người dùng Lotus Group
              </p>
            </div>
          </div>
          <button onClick={handleCreateNew} className={BUTTON_PRIMARY}>
            <PlusIcon className="w-4 h-4" />
            Tạo vai trò mới
          </button>
        </div>

        {/* Search - Thêm shadow nhẹ cho input */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm theo tên, mã vai trò hoặc người tạo..."
              className={`${INPUT_BASE} pl-10 shadow-sm`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {searchTerm && (
            <button onClick={resetSearch} className={BUTTON_SECONDARY}>
              <XMarkIcon className="w-4 h-4" />
              Xóa
            </button>
          )}
        </div>
      </div>

      {/* Table Container - Xịn với shadow và overflow mượt */}
      <div className={`${CONTAINER_BASE} overflow-hidden shadow-md`}>
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">
            Danh sách vai trò ({filteredRoles.length})
          </h3>
          {filteredRoles.length > 0 && (
            <span className="text-sm text-gray-500">
              Cập nhật: {new Date().toLocaleDateString("vi-VN")}
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className={TABLE_HEADER}>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Vai trò
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Mã vai trò
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Người tạo
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Ngày tạo
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRoles.map((role) => (
                <tr
                  key={role.id}
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {role.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                      {role.code}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {role.creator}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {role.createdAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(role.id)}
                        className={BUTTON_SECONDARY}
                        title="Chỉnh sửa"
                      >
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(role.id)}
                        className={BUTTON_DANGER}
                        title="Xóa"
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredRoles.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-b-xl">
            <UserGroupIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Không tìm thấy vai trò nào
            </h3>
            <p className="text-gray-500 mb-4">
              Hãy thử thay đổi từ khóa tìm kiếm hoặc tạo vai trò mới.
            </p>
            <button onClick={handleCreateNew} className={BUTTON_PRIMARY}>
              <PlusIcon className="w-4 h-4" />
              Tạo ngay
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RolesList;
