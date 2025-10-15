import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from "recharts";

// Mock data tổng hợp cho báo cáo
const generateMockRevenueData = () => [
  { month: "Th10/2025", revenue: 500000000, transactions: 1200 },
  { month: "Th9/2025", revenue: 450000000, transactions: 1100 },
  { month: "Th8/2025", revenue: 600000000, transactions: 1400 },
  { month: "Th7/2025", revenue: 550000000, transactions: 1300 }
];

const generateMockPaymentData = () => [
  { method: "COD", revenue: 300000000, count: 700 },
  { method: "WALLET", revenue: 150000000, count: 300 },
  { method: "CARD", revenue: 100000000, count: 200 }
];

const generateMockRefundData = () => [
  { month: "Th10/2025", refunds: 20000000, rate: 4 },
  { month: "Th9/2025", refunds: 15000000, rate: 3.3 },
  { month: "Th8/2025", refunds: 25000000, rate: 4.2 }
];

const mockOverview = {
  totalRevenue: 16500,
  totalTransactions: 4000,
  refundRate: 3.8,
  avgOrderValue: 412500
};

const ReportsPage = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [dateRange, setDateRange] = useState("last30days");
  const [revenueData, setRevenueData] = useState(generateMockRevenueData());
  const [paymentData, setPaymentData] = useState(generateMockPaymentData());
  const [refundData, setRefundData] = useState(generateMockRefundData());
  const [overview, setOverview] = useState(mockOverview);
  const [loading, setLoading] = useState(false);
  const [exportType, setExportType] = useState("excel");
  const [showExportDropdown, setShowExportDropdown] = useState(false);

  // Simulate data refresh
  useEffect(() => {
    const interval = setInterval(() => {
      setRevenueData((prev) =>
        prev.map((item) => ({
          ...item,
          revenue: item.revenue + Math.floor(Math.random() * 10000000) - 5000000
        }))
      );
      toast.info("Dữ liệu báo cáo được cập nhật!");
    }, 30000); // 30s
    return () => clearInterval(interval);
  }, []);

  const handleExport = (type) => {
    toast.success(`Xuất báo cáo ${type.toUpperCase()} thành công!`);
    setShowExportDropdown(false);
  };

  const handleDateChange = (range) => {
    setDateRange(range);
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      toast.success(`Lọc dữ liệu theo ${range}`);
    }, 1000);
  };

  const paymentColors = ["#3b82f6", "#6b7280", "#9ca3af"]; // Màu trung tính hơn

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Báo Cáo - Lotus Group
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Tổng quan và phân tích dữ liệu kinh doanh
          </p>
        </div>

        {/* Date Range Filter & Export Dropdown */}
        <div className="mb-6 flex justify-between items-center">
          <div className="flex gap-4">
            <select
              value={dateRange}
              onChange={(e) => handleDateChange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400"
              disabled={loading}
            >
              <option value="last7days">7 ngày qua</option>
              <option value="last30days">30 ngày qua</option>
              <option value="thismonth">Tháng này</option>
              <option value="lastmonth">Tháng trước</option>
            </select>
          </div>
          <div className="relative">
            <button
              onClick={() => setShowExportDropdown(!showExportDropdown)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400"
            >
              Xuất báo cáo
            </button>
            {showExportDropdown && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                <button
                  onClick={() => handleExport("excel")}
                  className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-t-lg"
                >
                  Excel (.xlsx)
                </button>
                <button
                  onClick={() => handleExport("pdf")}
                  className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                >
                  PDF (.pdf)
                </button>
                <button
                  onClick={() => handleExport("csv")}
                  className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-b-lg"
                >
                  CSV (.csv)
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <nav
            className="flex space-x-8 border-b border-gray-200"
            aria-label="Tabs"
          >
            {[
              { id: "overview", label: "Tổng quan" },
              { id: "revenue", label: "Doanh thu" },
              { id: "payments", label: "Thanh toán" },
              { id: "refunds", label: "Hoàn tiền" },
              { id: "cod", label: "COD" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-gray-500 text-gray-700"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === "overview" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tổng Doanh Thu
                </h3>
                <p className="text-3xl font-bold text-gray-700">
                  {overview.totalRevenue.toLocaleString()}đ
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tổng Giao Dịch
                </h3>
                <p className="text-3xl font-bold text-gray-700">
                  {overview.totalTransactions.toLocaleString()}
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Tỷ Lệ Hoàn Tiền
                </h3>
                <p className="text-3xl font-bold text-gray-700">
                  {overview.refundRate}%
                </p>
              </div>
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Giá Trị Đơn TB
                </h3>
                <p className="text-3xl font-bold text-gray-700">
                  {overview.avgOrderValue.toLocaleString()}đ
                </p>
              </div>
            </div>
          )}

          {activeTab === "revenue" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Báo Cáo Doanh Thu
                </h2>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
                  <Tooltip
                    formatter={(value) => [
                      value.toLocaleString() + "đ",
                      "Doanh thu"
                    ]}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6b7280"
                    strokeWidth={2}
                    name="Doanh thu"
                  />
                  <Line
                    type="monotone"
                    dataKey="transactions"
                    stroke="#9ca3af"
                    strokeWidth={2}
                    name="Giao dịch"
                    yAxisId="right"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {activeTab === "payments" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Báo Cáo Phương Thức Thanh Toán
                </h2>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={paymentData}>
                      <XAxis
                        dataKey="method"
                        tick={{ fontSize: 12, fill: "#6b7280" }}
                      />
                      <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
                      <Tooltip
                        formatter={(value) => [
                          value.toLocaleString() + "đ",
                          "Doanh thu"
                        ]}
                      />
                      <Bar dataKey="revenue" fill="#9ca3af" name="Doanh thu" />
                      <Bar dataKey="count" fill="#d1d5db" name="Số lượng" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={paymentData}
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        dataKey="revenue"
                        nameKey="method"
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {paymentData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={paymentColors[index % paymentColors.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}

          {activeTab === "refunds" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Báo Cáo Hoàn Tiền
                </h2>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={refundData}>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                  />
                  <YAxis
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                    yAxisId="left"
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                  />
                  <Tooltip
                    formatter={(value) => [
                      value.toLocaleString() + "đ",
                      "Hoàn tiền"
                    ]}
                  />
                  <Bar
                    dataKey="refunds"
                    fill="#9ca3af"
                    name="Số tiền hoàn"
                    yAxisId="left"
                  />
                  <Bar
                    dataKey="rate"
                    fill="#d1d5db"
                    name="Tỷ lệ (%)"
                    yAxisId="right"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {activeTab === "cod" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">
                  Báo Cáo COD
                </h2>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: "#6b7280" }}
                  />
                  <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#6b7280"
                    strokeWidth={2}
                    name="Doanh thu COD"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
