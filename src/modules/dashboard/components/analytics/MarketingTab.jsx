import React from "react";

const MarketingTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Hiệu quả khuyến mãi/mã giảm giá
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ cột hiệu quả (Chart.js Bar)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Nguồn traffic (Ads, SEO, MXH, App)
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ tròn nguồn traffic (Chart.js Pie)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Tỷ lệ chuyển đổi theo kênh
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ cột chuyển đổi (Chart.js Bar)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingTab;
