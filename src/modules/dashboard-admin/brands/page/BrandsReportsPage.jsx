import React from "react";
import {
  ArrowLeftIcon,
  ChartBarIcon,
  BuildingOfficeIcon
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";

export default function BrandsReportsPage() {
  const navigate = useNavigate();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate("/brands/list")}
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <BuildingOfficeIcon className="h-8 w-8 text-gray-600" />
        <ChartBarIcon className="h-8 w-8 text-gray-600" />
        <h1 className="text-2xl font-bold text-gray-900">
          Báo cáo thương hiệu
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Doanh thu tổng</h3>
          <p className="text-3xl font-bold text-blue-600">500M VND</p>
          <p className="text-sm text-gray-500">+12% so với tháng trước</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Số thương hiệu active</h3>
          <p className="text-3xl font-bold text-green-600">25</p>
          <p className="text-sm text-gray-500">Tăng 3 so với tuần trước</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Top thương hiệu</h3>
          <p className="text-3xl font-bold text-purple-600">Nike</p>
          <p className="text-sm text-gray-500">Doanh thu cao nhất</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold mb-4">
          Biểu đồ doanh thu theo thương hiệu
        </h3>
        {/* Thay bằng Chart.js nếu cần */}
        <div className="h-64 bg-gray-100 rounded flex items-center justify-center">
          <p className="text-gray-500">
            Biểu đồ cột: Nike (200M), Adidas (150M), Puma (100M)
          </p>
        </div>
      </div>
    </div>
  );
}
