import React from "react";

const CustomersTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Khách hàng mới vs quay lại
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ cột so sánh (Chart.js Bar)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Thống kê theo độ tuổi/giới tính/khu vực
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ tròn hoặc radar (Chart.js Pie/Radar)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Giá trị vòng đời khách hàng (CLV)
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ đường CLV (Chart.js Line)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ giữ chân (retention)
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ heatmap hoặc đường (Chart.js Line)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomersTab;
