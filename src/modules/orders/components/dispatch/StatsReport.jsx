import React from "react";
import {
  CheckCircleIcon,
  ClockIcon,
  TruckIcon
} from "@heroicons/react/24/outline";

const StatsReport = ({ stats, carriers, drivers }) => (
  <>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Tỷ lệ thành công
        </h3>
        <CheckCircleIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
        <p className="text-2xl font-bold text-gray-900">{stats.successRate}%</p>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Thời gian trung bình
        </h3>
        <ClockIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
        <p className="text-2xl font-bold text-gray-900">{stats.avgTime} giờ</p>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 text-center">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Chi phí trung bình
        </h3>
        <TruckIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
        <p className="text-2xl font-bold text-gray-900">
          {stats.avgCost.toLocaleString()}đ
        </p>
      </div>
    </div>
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        Báo cáo hiệu suất
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-medium text-gray-900 mb-2 text-sm">
            Đơn vị vận chuyển
          </h4>
          {carriers.slice(0, 3).map((c) => (
            <div
              key={c.id}
              className="flex justify-between py-2 border-b border-gray-100 last:border-b-0 text-sm"
            >
              <span className="text-gray-600">{c.name}</span>
              <span className="font-medium text-green-600">
                {Math.floor(Math.random() * 20 + 80)}%
              </span>
            </div>
          ))}
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-2 text-sm">
            Tài xế nội bộ
          </h4>
          {drivers.slice(0, 3).map((d) => (
            <div
              key={d.id}
              className="flex justify-between py-2 border-b border-gray-100 last:border-b-0 text-sm"
            >
              <span className="text-gray-600">{d.name}</span>
              <span className="font-medium text-green-600">
                {Math.floor(Math.random() * 20 + 85)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </>
);

export default StatsReport;
