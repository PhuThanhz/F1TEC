import React from "react";

const RevenueTab = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Doanh thu theo ngày/tuần/tháng/quý
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ đường doanh thu (Chart.js Line)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          Số đơn hàng & giá trị trung bình đơn
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ cột số đơn & đường giá trị TB (Chart.js Bar/Line)
            </span>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 className="text-md font-semibold text-gray-900 mb-4">
          So sánh tăng trưởng kỳ trước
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
          Top sản phẩm bán chạy
        </h3>
        <div className="h-64">
          <div className="flex items-center justify-center h-full bg-gray-50 rounded">
            <span className="text-gray-500">
              Biểu đồ cột top sản phẩm (Chart.js Bar)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueTab;
