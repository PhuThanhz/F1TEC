import React from "react";

const SellersTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Top shop doanh thu cao
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ cột top shop (Chart.js Bar)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          So sánh hiệu suất giữa các shop
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ đường so sánh (Chart.js Line)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Điểm đánh giá, phản hồi khách hàng
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ tròn đánh giá (Chart.js Doughnut)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellersTab;
