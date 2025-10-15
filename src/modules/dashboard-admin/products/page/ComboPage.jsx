import React, { useState, useEffect } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  DocumentPlusIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  ChartBarIcon,
  FireIcon,
  ExclamationTriangleIcon,
  ChevronUpDownIcon,
  PencilIcon,
  TrashIcon,
  UserGroupIcon,
  UsersIcon,
  ArrowLeftOnRectangleIcon,
  DocumentTextIcon,
  CogIcon,
  CalendarIcon,
  CheckIcon,
  XMarkIcon,
  FunnelIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";

const ComboPage = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <DocumentPlusIcon className="w-6 h-6 text-gray-600" />
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                  Quản lý Combo
                </h1>
                <p className="text-gray-600 text-sm">
                  Tạo và quản lý các combo sản phẩm
                </p>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              <PlusIcon className="w-4 h-4" />
              Tạo Combo Mới
            </button>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row items-center gap-4">
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm kiếm combo..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <FunnelIcon className="w-4 h-4" />
              Bộ lọc
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <ArrowDownTrayIcon className="w-4 h-4" />
              Xuất Excel
            </button>
          </div>
        </div>

        {/* Empty State */}
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <div className="mx-auto w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center mb-4">
            <DocumentPlusIcon className="w-8 h-8 text-gray-500" />
          </div>
          <h2 className="text-xl font-medium text-gray-900 mb-2">
            Chưa có combo nào
          </h2>
          <p className="text-gray-600 mb-6">
            Hãy tạo combo đầu tiên để bắt đầu.
          </p>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mx-auto">
            <PlusIcon className="w-4 h-4" />
            Tạo Combo Đầu Tiên
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComboPage;
