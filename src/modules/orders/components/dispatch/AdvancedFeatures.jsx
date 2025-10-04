import React from "react";
import {
  MapPinIcon,
  BellIcon,
  ChartBarIcon
} from "@heroicons/react/24/outline";

const AdvancedFeatures = () => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <h2 className="text-lg font-semibold text-gray-900 mb-4">
      Tính năng nâng cao
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="text-center p-4 border border-gray-200 rounded-md">
        <MapPinIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <h3 className="font-medium text-gray-900 mb-2 text-sm">
          Tích hợp bản đồ
        </h3>
        <p className="text-sm text-gray-600 mb-3">Theo dõi vị trí realtime.</p>
        <div className="h-20 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-500">
          Placeholder
        </div>
      </div>
      <div className="text-center p-4 border border-gray-200 rounded-md">
        <BellIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <h3 className="font-medium text-gray-900 mb-2 text-sm">Thông báo</h3>
        <p className="text-sm text-gray-600 mb-3">SMS/Email tự động.</p>
        <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Cấu hình
        </button>
      </div>
      <div className="text-center p-4 border border-gray-200 rounded-md">
        <ChartBarIcon className="h-8 w-8 text-gray-400 mx-auto mb-2" />
        <h3 className="font-medium text-gray-900 mb-2 text-sm">Biểu đồ</h3>
        <p className="text-sm text-gray-600 mb-3">Phân tích dữ liệu.</p>
        <div className="h-20 bg-gray-100 rounded flex items-center justify-center text-xs text-gray-500">
          Placeholder
        </div>
      </div>
    </div>
  </div>
);

export default AdvancedFeatures;
