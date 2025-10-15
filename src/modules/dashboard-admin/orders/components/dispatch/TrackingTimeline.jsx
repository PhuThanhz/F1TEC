import React from "react";
import {
  ClockIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon
} from "@heroicons/react/24/outline";

const TrackingTimeline = ({
  orders,
  selectedOrder,
  setSelectedOrder,
  onUpdateStatus
}) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
    <h2 className="text-lg font-semibold text-gray-900 mb-4">
      Theo dõi vận chuyển
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
      {orders.map((order) => (
        <button
          key={order.id}
          onClick={() => setSelectedOrder(order)}
          className={`p-3 border rounded-md hover:bg-gray-50 transition-colors ${
            selectedOrder?.id === order.id
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200"
          }`}
        >
          <div className="font-medium text-gray-900 text-sm">{order.id}</div>
          <div className="text-xs text-gray-500 capitalize">{order.status}</div>
          <div className="text-sm text-gray-600 mt-1">{order.customerName}</div>
        </button>
      ))}
    </div>
    {selectedOrder && (
      <div className="border-t border-gray-200 pt-4">
        <h3 className="font-semibold text-gray-900 mb-3">
          Lịch sử trạng thái - Đơn {selectedOrder.id}
        </h3>
        <div className="space-y-3 mb-4">
          {[
            {
              status: "pending",
              text: "Tiếp nhận",
              date: selectedOrder.createdAt,
              icon: ClockIcon
            },
            {
              status: "in-progress",
              text: "Đang giao",
              date: selectedOrder.assignedAt,
              icon: TruckIcon
            },
            {
              status: "completed",
              text: "Thành công",
              date: selectedOrder.deliveredAt,
              icon: CheckCircleIcon
            },
            {
              status: "failed",
              text: "Thất bại",
              date: selectedOrder.failedAt,
              icon: XCircleIcon
            }
          ]
            .filter((step) => step.date)
            .map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={idx} className="flex items-start space-x-3">
                  <Icon className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-gray-900 text-sm">
                      {step.text}
                    </div>
                    <div className="text-xs text-gray-500">
                      {new Date(step.date).toLocaleString("vi-VN")}
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
        <div className="flex gap-2 mb-3">
          <button
            onClick={() => onUpdateStatus(selectedOrder.id, "in-progress")}
            disabled={selectedOrder.status !== "pending"}
            title={
              selectedOrder.status !== "pending" ? "Chỉ cho đơn chờ giao" : ""
            }
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
          >
            Cập nhật đang giao
          </button>
          <button
            onClick={() => onUpdateStatus(selectedOrder.id, "completed")}
            disabled={selectedOrder.status !== "in-progress"}
            title={
              selectedOrder.status !== "in-progress"
                ? "Chỉ cho đơn đang giao"
                : ""
            }
            className="px-3 py-1 text-sm bg-green-600 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-700"
          >
            Đánh dấu thành công
          </button>
        </div>
        <div className="text-sm text-gray-600">
          <div>Dự kiến giao: {selectedOrder.expectedDelivery}</div>
          <div className="mt-1">Địa chỉ: {selectedOrder.address}</div>
        </div>
      </div>
    )}
    {!selectedOrder && (
      <p className="text-gray-500 text-sm text-center py-8">
        Chọn một đơn hàng để xem lịch sử trạng thái.
      </p>
    )}
  </div>
);

export default TrackingTimeline;
