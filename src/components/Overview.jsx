// src/components/Overview.js
import React from "react";

const Overview = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Trang Tổng Quan</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-semibold text-gray-700">
            Tổng Doanh Thu
          </h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            100.000.000 VNĐ
          </p>
          <p className="text-sm text-gray-500">+5% so với tháng trước</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-semibold text-gray-700">Số Đơn Hàng</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">150</p>
          <p className="text-sm text-gray-500">+10 đơn hôm nay</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-semibold text-gray-700">
            Người Dùng Mới
          </h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">25</p>
          <p className="text-sm text-gray-500">+3 người trong tuần</p>
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-700">
          Biểu Đồ Doanh Thu
        </h3>
        <p className="text-gray-600 text-sm mt-2">
          (Thêm chart ở đây nếu cần! Hiện tại là placeholder.)
        </p>
      </div>
    </div>
  );
};

export default Overview;
