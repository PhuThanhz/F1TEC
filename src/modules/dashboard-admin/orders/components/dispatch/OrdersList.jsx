import React from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const OrdersList = ({
  orders,
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  onUpdateStatus
}) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    <div className="p-6 border-b border-gray-200">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        Danh sách đơn hàng
      </h2>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Tìm kiếm mã đơn, khách hàng, địa chỉ"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="pending">Chờ giao</option>
          <option value="in-progress">Đang giao</option>
          <option value="completed">Giao thành công</option>
          <option value="failed">Giao thất bại</option>
        </select>
      </div>
    </div>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Mã đơn
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Khách hàng
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Địa chỉ
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Trạng thái
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Dự kiến giao
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Hành động
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                {order.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {order.customerName}
              </td>
              <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                {order.address}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span
                  className={`inline-flex px-2 py-1 rounded-md text-xs font-medium ${
                    order.status === "pending"
                      ? "bg-yellow-100 text-yellow-800"
                      : order.status === "in-progress"
                      ? "bg-blue-100 text-blue-800"
                      : order.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {order.status === "pending"
                    ? "Chờ giao"
                    : order.status === "in-progress"
                    ? "Đang giao"
                    : order.status === "completed"
                    ? "Thành công"
                    : "Thất bại"}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {order.expectedDelivery}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <div className="flex gap-2">
                  <button
                    onClick={() => onUpdateStatus(order.id, "in-progress")}
                    disabled={order.status !== "pending"}
                    title={
                      order.status !== "pending"
                        ? "Chỉ áp dụng cho đơn chờ giao"
                        : ""
                    }
                    className="px-2 py-1 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Bắt đầu
                  </button>
                  <button
                    onClick={() => onUpdateStatus(order.id, "completed")}
                    disabled={order.status !== "in-progress"}
                    title={
                      order.status !== "in-progress"
                        ? "Chỉ áp dụng cho đơn đang giao"
                        : ""
                    }
                    className="px-2 py-1 text-xs bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Hoàn thành
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && (
        <div className="text-center py-8 text-gray-500 text-sm">
          Không tìm thấy đơn hàng phù hợp. Thử thay đổi bộ lọc hoặc tìm kiếm.
        </div>
      )}
    </div>
  </div>
);

export default OrdersList;
