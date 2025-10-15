import React, { useState } from "react";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";

const FailureManagement = ({ orders, onHandleFailure }) => {
  const [reason, setReason] = useState("");

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Quản lý đơn thất bại
      </h2>
      <div className="space-y-3">
        {orders.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-4">
            Không có đơn giao thất bại.
          </p>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="p-4 bg-red-50 border border-red-200 rounded-md"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-medium text-gray-900 text-sm">
                    {order.id} - {order.customerName}
                  </div>
                  <div className="text-sm text-gray-600">{order.address}</div>
                  {order.failureReason && (
                    <div className="text-xs text-red-700 mt-1">
                      Lý do trước: {order.failureReason}
                    </div>
                  )}
                </div>
                <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
              </div>
              <div className="flex gap-2">
                <input
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Nhập lý do thất bại (ví dụ: Khách không nhận)"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
                />
                <button
                  onClick={() => {
                    onHandleFailure(order.id, reason);
                    setReason("");
                  }}
                  className="px-4 py-2 text-sm bg-red-600 text-white rounded-md hover:bg-red-700"
                >
                  Ghi nhận & Thông báo
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FailureManagement;
