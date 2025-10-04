import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Mock data mở rộng cho COD
const mockCODOrders = [
  {
    id: "COD001",
    customer: "Nguyễn Văn A",
    amount: 500000,
    address: "Hà Nội, Quận Hoàn Kiếm",
    status: "Chờ nhận",
    date: "2025-10-01",
    tracking: "GHN-123456"
  },
  {
    id: "COD002",
    customer: "Trần Thị B",
    amount: 300000,
    address: "TP.HCM, Quận 1",
    status: "Đã nhận",
    date: "2025-10-01",
    tracking: "GHTK-789012"
  },
  {
    id: "COD003",
    customer: "Lê Văn C",
    amount: 800000,
    address: "Đà Nẵng, Quận Hải Châu",
    status: "Hủy",
    date: "2025-09-30",
    tracking: "VTP-345678"
  },
  {
    id: "COD004",
    customer: "Phạm Thị D",
    amount: 450000,
    address: "Hà Nội, Quận Ba Đình",
    status: "Chờ nhận",
    date: "2025-10-02",
    tracking: "GHN-901234"
  },
  {
    id: "COD005",
    customer: "Hoàng Văn E",
    amount: 650000,
    address: "TP.HCM, Quận 7",
    status: "Đã nhận",
    date: "2025-10-03",
    tracking: "GHTK-567890"
  },
  {
    id: "COD006",
    customer: "Vũ Thị F",
    amount: 200000,
    address: "Đà Nẵng, Quận Thanh Khê",
    status: "Hủy",
    date: "2025-10-03",
    tracking: "VTP-112233"
  }
];

const mockReport = [
  { month: "Th10", orders: 50, revenue: 25000000 },
  { month: "Th9", orders: 45, revenue: 22000000 },
  { month: "Th8", orders: 60, revenue: 30000000 }
];

const statusColors = {
  "Chờ nhận": "#f59e0b",
  "Đã nhận": "#10b981",
  Hủy: "#ef4444"
};

const statusData = [
  { name: "Chờ nhận", value: 2 },
  { name: "Đã nhận", value: 2 },
  { name: "Hủy", value: 2 }
];

const CODManagementPage = () => {
  const [orders, setOrders] = useState(mockCODOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [activeTab, setActiveTab] = useState("list");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrders, setSelectedOrders] = useState(new Set());

  const itemsPerPage = 5;
  const filteredOrders = orders.filter(
    (order) =>
      (order.id.includes(searchTerm) || order.customer.includes(searchTerm)) &&
      (filterStatus === "Tất cả" || order.status === filterStatus)
  );
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleUpdateStatus = (id, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
    setSelectedOrders((prev) => {
      const newSet = new Set(prev);
      newSet.delete(id);
      return newSet;
    });
    alert(`Cập nhật trạng thái ${id} thành ${newStatus}`);
  };

  const handleBulkUpdate = (newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        selectedOrders.has(order.id) ? { ...order, status: newStatus } : order
      )
    );
    setSelectedOrders(new Set());
    alert(`Cập nhật ${selectedOrders.size} đơn hàng thành ${newStatus}`);
  };

  const handleView = (order) => {
    setSelectedOrder(order);
    setActiveTab("details");
  };

  const handleExport = () => alert("Xuất Excel COD (mock)");

  const handleAddNewOrder = () => {
    alert("Mở modal thêm đơn hàng mới (mock)");
  };

  const toggleSelectOrder = (id) => {
    setSelectedOrders((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const selectAll = () => {
    if (selectedOrders.size === paginatedOrders.length) {
      setSelectedOrders(new Set());
    } else {
      setSelectedOrders(new Set(paginatedOrders.map((o) => o.id)));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Quản lý COD - Lotus Group
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Theo dõi và quản lý các đơn hàng COD
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab("list")}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === "list"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Danh sách đơn hàng
            </button>
            <button
              onClick={() => setActiveTab("report")}
              className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                activeTab === "report"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              Báo cáo
            </button>
          </nav>
        </div>

        {activeTab === "list" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Controls */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                <div className="flex-1 min-w-0">
                  <input
                    type="text"
                    placeholder="Tìm theo mã COD hoặc khách hàng..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex gap-4 items-center flex-shrink-0">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option>Tất cả</option>
                    <option>Chờ nhận</option>
                    <option>Đã nhận</option>
                    <option>Hủy</option>
                  </select>
                  {selectedOrders.size > 0 && (
                    <select
                      onChange={(e) => handleBulkUpdate(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Hành động hàng loạt</option>
                      <option value="Chờ nhận">Đặt chờ nhận</option>
                      <option value="Đã nhận">Đánh dấu đã nhận</option>
                      <option value="Hủy">Hủy</option>
                    </select>
                  )}
                  <button
                    onClick={handleExport}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                  >
                    Xuất Excel
                  </button>
                  <button
                    onClick={handleAddNewOrder}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                  >
                    Thêm đơn mới
                  </button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                      <input
                        type="checkbox"
                        checked={
                          selectedOrders.size === paginatedOrders.length &&
                          paginatedOrders.length > 0
                        }
                        onChange={selectAll}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Mã COD
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Khách hàng
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Số tiền
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Địa chỉ
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {paginatedOrders.length > 0 ? (
                    paginatedOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <input
                            type="checkbox"
                            checked={selectedOrders.has(order.id)}
                            onChange={() => toggleSelectOrder(order.id)}
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {order.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {order.customer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {order.amount.toLocaleString()}đ
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {order.address}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              statusColors[order.status]
                            }`}
                          >
                            {order.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button
                            onClick={() => handleView(order)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Xem
                          </button>
                          <select
                            value={order.status}
                            onChange={(e) =>
                              handleUpdateStatus(order.id, e.target.value)
                            }
                            className="text-xs border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          >
                            <option>Chờ nhận</option>
                            <option>Đã nhận</option>
                            <option>Hủy</option>
                          </select>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={7}
                        className="px-6 py-12 text-center text-gray-500"
                      >
                        Không tìm thấy đơn hàng nào
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center">
                <div className="text-sm text-gray-700">
                  Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{" "}
                  {Math.min(currentPage * itemsPerPage, filteredOrders.length)}{" "}
                  của {filteredOrders.length} kết quả
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Trước
                  </button>
                  <span className="px-3 py-2 text-sm font-medium text-gray-700">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(p + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Sau
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "details" && selectedOrder && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">
                  Chi tiết Đơn Hàng {selectedOrder.id}
                </h2>
                <button
                  onClick={() => {
                    setActiveTab("list");
                    setSelectedOrder(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Khách Hàng
                  </label>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedOrder.customer}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số Tiền
                  </label>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedOrder.amount.toLocaleString()}đ
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Địa Chỉ
                  </label>
                  <p className="text-lg text-gray-900">
                    {selectedOrder.address}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ngày Đặt
                  </label>
                  <p className="text-lg text-gray-900">{selectedOrder.date}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mã Theo Dõi
                  </label>
                  <p className="text-lg text-gray-900">
                    {selectedOrder.tracking}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng Thái
                  </label>
                  <span
                    className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                      statusColors[selectedOrder.status]
                    }`}
                  >
                    {selectedOrder.status}
                  </span>
                </div>
              </div>
              <div className="mt-6 flex space-x-3">
                <button
                  onClick={() =>
                    handleUpdateStatus(selectedOrder.id, "Đã nhận")
                  }
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Xác nhận nhận hàng
                </button>
                <button
                  onClick={() => handleUpdateStatus(selectedOrder.id, "Hủy")}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Hủy đơn
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "report" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Báo Cáo Hiệu Suất COD
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={mockReport}>
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip
                        formatter={(value) => [
                          value.toLocaleString() + (value > 1000 ? "đ" : "đơn"),
                          "Giá trị"
                        ]}
                      />
                      <Bar dataKey="orders" fill="#3b82f6" name="Số đơn" />
                      <Bar dataKey="revenue" fill="#10b981" name="Doanh thu" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statusData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {statusData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={statusColors[entry.name]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tổng Đơn COD
                </h3>
                <p className="text-3xl font-bold text-blue-600">
                  {orders.length}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tổng Doanh Thu
                </h3>
                <p className="text-3xl font-bold text-green-600">
                  {orders
                    .reduce((sum, o) => sum + o.amount, 0)
                    .toLocaleString()}
                  đ
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tỷ Lệ Thành Công
                </h3>
                <p className="text-3xl font-bold text-purple-600">
                  {(
                    (orders.filter((o) => o.status === "Đã nhận").length /
                      orders.length) *
                    100
                  ).toFixed(1)}
                  %
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CODManagementPage;
