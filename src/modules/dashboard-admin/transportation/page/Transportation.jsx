import React, { useState } from "react";

// Mock data for shipping orders
const mockOrders = [
  {
    id: "ORD001",
    customer: "Nguyễn Văn A",
    address: "123 Đường Láng, Hoàn Kiếm, Hà Nội",
    carrier: "GHN",
    status: "Đang giao",
    expectedDate: "2025-10-05",
    timeline: [
      { step: "Tiếp nhận", time: "2025-10-02 09:00", icon: "📥" },
      { step: "Đang giao", time: "2025-10-03 14:30", icon: "🚚" }
    ]
  },
  {
    id: "ORD002",
    customer: "Trần Thị B",
    address: "456 Nguyễn Huệ, Quận 1, TP.HCM",
    carrier: "GHTK",
    status: "Giao thành công",
    expectedDate: "2025-10-04",
    timeline: [
      { step: "Tiếp nhận", time: "2025-10-01 10:00", icon: "📥" },
      { step: "Đang giao", time: "2025-10-02 11:00", icon: "🚚" },
      { step: "Thành công", time: "2025-10-04 16:00", icon: "✅" }
    ]
  },
  {
    id: "ORD003",
    customer: "Lê Văn C",
    address: "789 Lê Lợi, Đà Nẵng",
    carrier: "Viettel Post",
    status: "Chờ giao",
    expectedDate: "2025-10-06",
    timeline: [{ step: "Tiếp nhận", time: "2025-10-02 12:00", icon: "📥" }]
  },
  {
    id: "ORD004",
    customer: "Phạm Thị D",
    address: "321 Hùng Vương, Cần Thơ",
    carrier: "J&T",
    status: "Giao thất bại",
    expectedDate: "2025-10-03",
    timeline: [
      { step: "Tiếp nhận", time: "2025-10-01 13:00", icon: "📥" },
      {
        step: "Thất bại",
        time: "2025-10-03 17:00",
        icon: "❌",
        reason: "Sai địa chỉ"
      }
    ]
  },
  {
    id: "ORD005",
    customer: "Hoàng Văn E",
    address: "654 Trần Phú, Nha Trang",
    carrier: "GHN",
    status: "Đang giao",
    expectedDate: "2025-10-05",
    timeline: [
      { step: "Tiếp nhận", time: "2025-10-02 08:00", icon: "📥" },
      { step: "Đang giao", time: "2025-10-04 15:00", icon: "🚚" }
    ]
  }
];

// Mock carriers
const mockCarriers = ["GHN", "GHTK", "Viettel Post", "J&T"];
const mockMethods = ["Nhanh", "Tiết kiệm", "Hẹn giờ"];

const Transportation = () => {
  const [orders, setOrders] = useState(mockOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [filterCarrier, setFilterCarrier] = useState("Tất cả");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [assignModal, setAssignModal] = useState(false);
  const [selectedAssignOrder, setSelectedAssignOrder] = useState(null);
  const [failureReason, setFailureReason] = useState("");

  // Filter orders
  const filteredOrders = orders.filter(
    (order) =>
      (order.id.includes(searchTerm) ||
        order.customer.includes(searchTerm) ||
        order.address.includes(searchTerm)) &&
      (filterStatus === "Tất cả" || order.status === filterStatus) &&
      (filterCarrier === "Tất cả" || order.carrier === filterCarrier)
  );

  // Mini KPIs
  const pendingCount = filteredOrders.filter(
    (o) => o.status === "Chờ giao"
  ).length;
  const deliveringCount = filteredOrders.filter(
    (o) => o.status === "Đang giao"
  ).length;
  const successCount = filteredOrders.filter(
    (o) => o.status === "Giao thành công"
  ).length;
  const failedCount = filteredOrders.filter(
    (o) => o.status === "Giao thất bại"
  ).length;
  const onTimeRate =
    filteredOrders.length > 0
      ? Math.round((successCount / filteredOrders.length) * 100)
      : 0;

  // Update status
  const updateStatus = (id, newStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  };

  // Assign carrier
  const assignCarrier = (orderId, carrier, method) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, carrier, method } : order
      )
    );
    setAssignModal(false);
  };

  // Handle failure
  const handleFailure = (orderId) => {
    if (failureReason) {
      setOrders(
        orders.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: "Giao thất bại",
                timeline: [
                  ...order.timeline,
                  {
                    step: "Thất bại",
                    time: new Date().toISOString(),
                    icon: "❌",
                    reason: failureReason
                  }
                ]
              }
            : order
        )
      );
      // Mock notify CSKH
      alert(
        `Thông báo CSKH: Đơn ${orderId} thất bại - Lý do: ${failureReason}`
      );
      setFailureReason("");
    }
  };

  // Reassign
  const reassign = (orderId) => {
    setSelectedAssignOrder(orderId);
    setAssignModal(true);
  };

  // Detail modal
  const DetailModal = ({ order, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Chi tiết đơn {order.id}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-xl"
          >
            &times;
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Khách hàng</p>
            <p className="font-medium">{order.customer}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Địa chỉ</p>
            <p className="font-medium">{order.address}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Đơn vị vận chuyển</p>
            <p className="font-medium text-blue-600">{order.carrier}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Trạng thái</p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                order.status === "Giao thành công"
                  ? "bg-green-100 text-green-800"
                  : order.status === "Đang giao"
                  ? "bg-blue-100 text-blue-800"
                  : order.status === "Chờ giao"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {order.status}
            </span>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Dự kiến giao</p>
            <p className="font-medium">{order.expectedDate}</p>
          </div>
          <div className="pt-4 border-t">
            <h4 className="font-semibold mb-3">Timeline</h4>
            <div className="space-y-3">
              {order.timeline.map((step, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-medium text-blue-600">
                    {step.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {step.step}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(step.time).toLocaleString()}
                    </p>
                    {step.reason && (
                      <p className="text-xs text-red-500 mt-1">
                        Lý do: {step.reason}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Assign modal
  const AssignModal = ({ orderId, onClose }) => {
    const [carrier, setCarrier] = useState("");
    const [method, setMethod] = useState("");
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Phân công vận chuyển
            </h3>
            <p className="text-sm text-gray-500">Đơn hàng: {orderId}</p>
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl"
            >
              &times;
            </button>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Đơn vị vận chuyển
              </label>
              <select
                value={carrier}
                onChange={(e) => setCarrier(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Chọn đơn vị</option>
                {mockCarriers.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            {carrier && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phương thức giao
                </label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Chọn phương thức</option>
                  {mockMethods.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => assignCarrier(orderId, carrier, method)}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50"
                disabled={!carrier || !method}
              >
                Phân công
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-300"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Mini KPIs */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Chờ giao</p>
              <p className="text-2xl font-bold text-yellow-600">
                {pendingCount}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Đang giao</p>
              <p className="text-2xl font-bold text-blue-600">
                {deliveringCount}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Thành công</p>
              <p className="text-2xl font-bold text-green-600">
                {successCount}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-1">Thất bại</p>
              <p className="text-2xl font-bold text-red-600">{failedCount}</p>
            </div>
          </div>
          <div className="text-center mt-4 pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Tỷ lệ đúng hạn:{" "}
              <span className="font-semibold text-green-600">
                {onTimeRate}%
              </span>
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="relative flex-1 min-w-[250px]">
              <input
                placeholder="🔍 Tìm theo mã đơn, khách hàng, địa chỉ..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 min-w-[120px]"
            >
              <option>Tất cả</option>
              <option>Chờ giao</option>
              <option>Đang giao</option>
              <option>Giao thành công</option>
              <option>Giao thất bại</option>
            </select>
            <select
              value={filterCarrier}
              onChange={(e) => setFilterCarrier(e.target.value)}
              className="p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 min-w-[120px]"
            >
              <option>Tất cả</option>
              {mockCarriers.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-bold text-gray-900">
              Danh sách đơn hàng cần giao
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">
                    Mã đơn
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">
                    Khách hàng
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">
                    Địa chỉ
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">
                    Đơn vị vận chuyển
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">
                    Trạng thái
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">
                    Ngày dự kiến
                  </th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-700">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="p-4 font-medium text-gray-900">
                      {order.id}
                    </td>
                    <td className="p-4 text-gray-700">{order.customer}</td>
                    <td className="p-4 text-gray-600 max-w-xs truncate">
                      {order.address}
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {order.carrier}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === "Giao thành công"
                            ? "bg-green-100 text-green-800"
                            : order.status === "Đang giao"
                            ? "bg-blue-100 text-blue-800"
                            : order.status === "Chờ giao"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 text-gray-700">{order.expectedDate}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => setSelectedOrder(order)}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
                        >
                          Chi tiết
                        </button>
                        {order.status !== "Giao thành công" && (
                          <button
                            onClick={() =>
                              updateStatus(
                                order.id,
                                order.status === "Chờ giao"
                                  ? "Đang giao"
                                  : "Giao thành công"
                              )
                            }
                            className="text-green-600 hover:text-green-800 text-sm font-medium transition-colors"
                          >
                            Cập nhật
                          </button>
                        )}
                        {order.status === "Giao thất bại" && (
                          <button
                            onClick={() => reassign(order.id)}
                            className="text-orange-600 hover:text-orange-800 text-sm font-medium transition-colors"
                          >
                            Gán lại
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredOrders.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              <p className="text-lg">Không tìm thấy đơn hàng nào</p>
            </div>
          )}
        </div>

        {/* Stats Table */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Thống kê vận chuyển
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800">Theo trạng thái</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  Chờ giao:{" "}
                  <span className="font-medium text-yellow-600">
                    {pendingCount}
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  Đang giao:{" "}
                  <span className="font-medium text-blue-600">
                    {deliveringCount}
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  Thành công:{" "}
                  <span className="font-medium text-green-600">
                    {successCount}
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  Thất bại:{" "}
                  <span className="font-medium text-red-600">
                    {failedCount}
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800">Hiệu suất đơn vị</h4>
              <div className="space-y-2 text-sm">
                {mockCarriers.map((c) => (
                  <div
                    key={c}
                    className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg"
                  >
                    <span>{c}</span>
                    <span className="font-medium">
                      92% (
                      {filteredOrders.filter((o) => o.carrier === c).length}{" "}
                      đơn)
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800">Tỷ lệ đúng hạn</h4>
              <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-xl">
                <p className="text-2xl font-bold text-green-600">
                  {onTimeRate}% đúng hạn
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {100 - onTimeRate}% trễ
                </p>
              </div>
            </div>
          </div>
        </div>

        {showDetail && selectedOrder && (
          <DetailModal
            order={selectedOrder}
            onClose={() => setShowDetail(false)}
          />
        )}
        {assignModal && selectedAssignOrder && (
          <AssignModal
            orderId={selectedAssignOrder}
            onClose={() => setAssignModal(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Transportation;
