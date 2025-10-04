// src/components/OrdersList.js
import React from "react";

const OrdersList = () => {
  // Dữ liệu mẫu (có thể thay bằng API sau)
  const orders = [
    {
      id: 1,
      customer: "Nguyễn Văn A",
      total: "2.500.000 VNĐ",
      status: "Đang xử lý"
    },
    {
      id: 2,
      customer: "Trần Thị B",
      total: "1.800.000 VNĐ",
      status: "Hoàn thành"
    },
    {
      id: 3,
      customer: "Lê Văn C",
      total: "3.000.000 VNĐ",
      status: "Đang vận chuyển"
    }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Danh Sách Đơn Hàng</h1>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-700">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2">ID</th>
                <th className="px-4 py-2">Khách Hàng</th>
                <th className="px-4 py-2">Tổng Tiền</th>
                <th className="px-4 py-2">Trạng Thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b hover:bg-gray-50 transition-colors"
                >
                  <td className="px-4 py-2">{order.id}</td>
                  <td className="px-4 py-2">{order.customer}</td>
                  <td className="px-4 py-2">{order.total}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        order.status === "Hoàn thành"
                          ? "bg-green-100 text-green-800"
                          : order.status === "Đang vận chuyển"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-gray-600 text-sm mt-4">
          Tổng cộng: {orders.length} đơn hàng.
        </p>
      </div>
    </div>
  );
};

export default OrdersList;
