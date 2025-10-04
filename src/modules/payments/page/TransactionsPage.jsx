import React, { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

// Mock data đơn giản
const mockTransactions = [
  {
    id: "TX001",
    orderId: "ORD001",
    customer: "Nguyễn Văn A",
    method: "COD",
    amount: 500000,
    timestamp: "2025-10-01",
    status: "Thành công"
  },
  {
    id: "TX002",
    orderId: "ORD002",
    customer: "Trần Thị B",
    method: "WALLET",
    amount: 300000,
    timestamp: "2025-10-01",
    status: "Thất bại"
  },
  {
    id: "TX003",
    orderId: "ORD003",
    customer: "Lê Văn C",
    method: "CARD",
    amount: 800000,
    timestamp: "2025-09-30",
    status: "Đang xử lý"
  },
  {
    id: "TX004",
    orderId: "ORD004",
    customer: "Phạm Thị D",
    method: "GATEWAY",
    amount: 450000,
    timestamp: "2025-10-02",
    status: "Thành công"
  },
  {
    id: "TX005",
    orderId: "ORD005",
    customer: "Hoàng Văn E",
    method: "BANK_TRANSFER",
    amount: 650000,
    timestamp: "2025-10-03",
    status: "Thất bại"
  }
];

const mockReport = [
  { method: "COD", success: 80, revenue: 500000 },
  { method: "WALLET", success: 85, revenue: 200000 },
  { method: "CARD", success: 75, revenue: 80000 },
  { method: "GATEWAY", success: 90, revenue: 450000 },
  { method: "BANK_TRANSFER", success: 70, revenue: 650000 }
];

const PaymentTransactionsPage = () => {
  const [transactions, setTransactions] = useState(mockTransactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [activeTab, setActiveTab] = useState("list");
  const [selectedTx, setSelectedTx] = useState(null);

  // Filter đơn giản
  const filteredTx = transactions.filter(
    (tx) =>
      (tx.id.includes(searchTerm) || tx.customer.includes(searchTerm)) &&
      (filterStatus === "Tất cả" || tx.status === filterStatus)
  );

  const handleRetry = (id) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status: "Thành công" } : tx))
    );
    alert(`Retry thành công cho ${id}`);
  };

  const handleView = (tx) => {
    setSelectedTx(tx);
    setActiveTab("details");
  };

  const handleExport = () => alert("Xuất Excel (mock)");

  const statusColors = {
    "Thành công": "bg-green-100 text-green-800",
    "Thất bại": "bg-red-100 text-red-800",
    "Đang xử lý": "bg-yellow-100 text-yellow-800"
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Quản lý Giao Dịch
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Theo dõi và quản lý các giao dịch thanh toán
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
              Danh sách giao dịch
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
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex-1 min-w-0">
                  <input
                    type="text"
                    placeholder="Tìm kiếm theo mã TX hoặc khách hàng..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div className="flex gap-4 items-center">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option>Tất cả</option>
                    <option>Thành công</option>
                    <option>Thất bại</option>
                    <option>Đang xử lý</option>
                  </select>
                  <button
                    onClick={handleExport}
                    className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors"
                  >
                    Xuất Excel
                  </button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Mã TX
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Khách hàng
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Phương thức
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Số tiền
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
                  {filteredTx.length > 0 ? (
                    filteredTx.map((tx) => (
                      <tr
                        key={tx.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {tx.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {tx.customer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {tx.method}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {tx.amount.toLocaleString()}đ
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              statusColors[tx.status]
                            }`}
                          >
                            {tx.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button
                            onClick={() => handleView(tx)}
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Xem
                          </button>
                          {tx.status !== "Thành công" && (
                            <button
                              onClick={() => handleRetry(tx.id)}
                              className="text-green-600 hover:text-green-900"
                            >
                              Retry
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-6 py-12 text-center text-gray-500"
                      >
                        Không tìm thấy giao dịch nào
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "details" && selectedTx && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold text-gray-900">
                  Chi tiết Giao Dịch {selectedTx.id}
                </h2>
                <button
                  onClick={() => {
                    setActiveTab("list");
                    setSelectedTx(null);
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
                    Mã Đơn Hàng
                  </label>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedTx.orderId}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Khách Hàng
                  </label>
                  <p className="text-lg text-gray-900">{selectedTx.customer}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phương Thức
                  </label>
                  <p className="text-lg text-gray-900">{selectedTx.method}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Số Tiền
                  </label>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedTx.amount.toLocaleString()}đ
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Thời Gian
                  </label>
                  <p className="text-lg text-gray-900">
                    {selectedTx.timestamp}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng Thái
                  </label>
                  <span
                    className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                      statusColors[selectedTx.status]
                    }`}
                  >
                    {selectedTx.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "report" && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Báo Cáo Hiệu Suất
              </h2>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={mockReport}>
                  <XAxis dataKey="method" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => [
                      value.toLocaleString() + (value > 1000 ? "đ" : "%"),
                      "Giá trị"
                    ]}
                  />
                  <Bar
                    dataKey="success"
                    fill="#3b82f6"
                    name="Tỷ lệ thành công (%)"
                  />
                  <Bar dataKey="revenue" fill="#10b981" name="Doanh thu" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tổng Giao Dịch
                </h3>
                <p className="text-3xl font-bold text-blue-600">
                  {transactions.length}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tổng Doanh Thu
                </h3>
                <p className="text-3xl font-bold text-green-600">
                  {transactions
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toLocaleString()}
                  đ
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentTransactionsPage;
