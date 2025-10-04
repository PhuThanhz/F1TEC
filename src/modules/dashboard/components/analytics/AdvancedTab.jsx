import React from "react";

const AdvancedTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Dự đoán xu hướng bằng AI
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ dự đoán (Chart.js Line with forecast)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Phân tích giỏ hàng bỏ rơi
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ funnel bỏ rơi (Chart.js Funnel or Bar)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Báo cáo tùy chỉnh (chọn tiêu chí)
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ tùy chỉnh (Dynamic Chart.js)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Xuất dữ liệu (Excel, PDF) / API BI
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Nút xuất dữ liệu & bảng dữ liệu (Table + Export buttons)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdvancedTab;
