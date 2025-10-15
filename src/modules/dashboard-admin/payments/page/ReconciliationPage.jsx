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

// Mock data cho các bản ghi đối soát doanh thu
const generateMockReconciliations = (count = 20) => {
  const statuses = ["Chờ đối soát", "Hoàn tất", "Chênh lệch"];
  const sources = ["VNPay", "Momo", "COD", "Stripe"];
  return Array.from({ length: count }, (_, i) => ({
    id: `REC${String(i + 1).padStart(3, "0")}`,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0],
    systemRevenue: Math.floor(Math.random() * 1000000000) + 10000000, // VND
    sourceRevenue: Math.floor(Math.random() * 1000000000) + 10000000,
    difference: Math.floor(Math.random() * 5000000) - 2500000, // Chênh lệch ±
    status: statuses[Math.floor(Math.random() * statuses.length)],
    source: sources[Math.floor(Math.random() * sources.length)],
    notes: "Đối soát tự động",
    reconciledAt: null
  }));
};

// Mock data cho báo cáo
const mockReportData = [
  {
    month: "Th10/2025",
    revenue: 500000000,
    reconciled: 480000000,
    difference: 20000000
  },
  {
    month: "Th9/2025",
    revenue: 450000000,
    reconciled: 440000000,
    difference: 10000000
  },
  {
    month: "Th8/2025",
    revenue: 600000000,
    reconciled: 580000000,
    difference: 20000000
  },
  {
    month: "Th7/2025",
    revenue: 550000000,
    reconciled: 540000000,
    difference: 10000000
  }
];

const differenceColors = {
  positive: "#10b981", // Xanh cho chênh lệch dương (thừa)
  negative: "#ef4444", // Đỏ cho chênh lệch âm (thiếu)
  zero: "#6b7280" // Xám cho bằng 0
};

const ReconciliationPage = () => {
  const [allRecords, setAllRecords] = useState(generateMockReconciliations());
  const [records, setRecords] = useState(allRecords);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [filterSource, setFilterSource] = useState("Tất cả");
  const [activeTab, setActiveTab] = useState("list");
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [selectedRecords, setSelectedRecords] = useState(new Set());
  const [showModal, setShowModal] = useState(false);
  const [reportData, setReportData] = useState(mockReportData);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter và paginate records
  useEffect(() => {
    let filtered = allRecords;
    if (searchTerm) {
      filtered = filtered.filter(
        (r) =>
          r.id.includes(searchTerm) ||
          r.date.includes(searchTerm) ||
          r.source.includes(searchTerm)
      );
    }
    if (filterStatus !== "Tất cả") {
      filtered = filtered.filter((r) => r.status === filterStatus);
    }
    if (filterSource !== "Tất cả") {
      filtered = filtered.filter((r) => r.source === filterSource);
    }
    setRecords(filtered);
    setCurrentPage(1);
  }, [searchTerm, filterStatus, filterSource, allRecords]);

  const paginatedRecords = records.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(records.length / itemsPerPage);

  // Simulate real-time reconciliation check
  useEffect(() => {
    const interval = setInterval(() => {
      setAllRecords((prev) => {
        const newRecords = [...prev];
        const idx = Math.floor(Math.random() * newRecords.length);
        if (newRecords[idx].status === "Chờ đối soát") {
          newRecords[idx].status =
            Math.random() > 0.5 ? "Hoàn tất" : "Chênh lệch";
          toast.info(`Cập nhật đối soát cho ${newRecords[idx].id}`);
        }
        return newRecords;
      });
    }, 20000); // 20s
    return () => clearInterval(interval);
  }, []);

  // Bulk reconcile
  const bulkReconcile = () => {
    setAllRecords((prev) =>
      prev.map((r) =>
        selectedRecords.has(r.id) && r.status === "Chờ đối soát"
          ? { ...r, status: "Hoàn tất", reconciledAt: new Date().toISOString() }
          : r
      )
    );
    setSelectedRecords(new Set());
    toast.success(
      `Đối soát hàng loạt ${selectedRecords.size} bản ghi thành công!`
    );
  };

  // View detail
  const handleView = (record) => {
    setSelectedRecord(record);
    setActiveTab("details");
  };

  // Reconcile single
  const reconcileRecord = (recordId) => {
    setAllRecords((prev) =>
      prev.map((r) =>
        r.id === recordId && r.status === "Chờ đối soát"
          ? { ...r, status: "Hoàn tất", reconciledAt: new Date().toISOString() }
          : r
      )
    );
    toast.success(`Đối soát ${recordId} thành công!`);
  };

  // Generate report
  const generateReport = () => {
    setReportData(mockReportData);
    toast.success("Tạo báo cáo đối soát thành công!");
  };

  // Compute difference distribution for pie chart
  const differenceData = [
    {
      name: "Chênh lệch dương",
      value: records.filter((r) => r.difference > 0).length
    },
    {
      name: "Chênh lệch âm",
      value: records.filter((r) => r.difference < 0).length
    },
    { name: "Bằng 0", value: records.filter((r) => r.difference === 0).length }
  ];

  const toggleSelectRecord = (id) => {
    setSelectedRecords((prev) => {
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
    if (selectedRecords.size === paginatedRecords.length) {
      setSelectedRecords(new Set());
    } else {
      setSelectedRecords(new Set(paginatedRecords.map((r) => r.id)));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Đối Soát Doanh Thu - Lotus Group
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            So sánh doanh thu hệ thống với nguồn thanh toán để phát hiện chênh
            lệch
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <nav
            className="flex space-x-8 border-b border-gray-200"
            aria-label="Tabs"
          >
            {[
              { id: "list", label: "Danh sách" },
              { id: "details", label: "Chi tiết" },
              { id: "report", label: "Báo cáo" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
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
          {activeTab === "list" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              {/* Controls */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <input
                      type="text"
                      placeholder="Tìm theo mã, ngày, nguồn..."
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
                      <option>Chờ đối soát</option>
                      <option>Hoàn tất</option>
                      <option>Chênh lệch</option>
                    </select>
                    <select
                      value={filterSource}
                      onChange={(e) => setFilterSource(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option>Tất cả</option>
                      <option>VNPay</option>
                      <option>Momo</option>
                      <option>COD</option>
                      <option>Stripe</option>
                    </select>
                    {selectedRecords.size > 0 && (
                      <button
                        onClick={bulkReconcile}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                      >
                        Đối soát hàng loạt ({selectedRecords.size})
                      </button>
                    )}
                    <button
                      onClick={generateReport}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      Tạo báo cáo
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
                            selectedRecords.size === paginatedRecords.length &&
                            paginatedRecords.length > 0
                          }
                          onChange={selectAll}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Mã DS
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ngày
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Doanh thu hệ thống
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Doanh thu nguồn
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Chênh lệch
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nguồn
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
                    {paginatedRecords.length > 0 ? (
                      paginatedRecords.map((rec) => (
                        <tr
                          key={rec.id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="checkbox"
                              checked={selectedRecords.has(rec.id)}
                              onChange={() => toggleSelectRecord(rec.id)}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {rec.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {rec.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {rec.systemRevenue.toLocaleString()}đ
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {rec.sourceRevenue.toLocaleString()}đ
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`text-sm font-medium ${
                                rec.difference > 0
                                  ? "text-green-600"
                                  : rec.difference < 0
                                  ? "text-red-600"
                                  : "text-gray-600"
                              }`}
                            >
                              {rec.difference > 0 ? "+" : ""}
                              {rec.difference.toLocaleString()}đ
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {rec.source}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                rec.status === "Chờ đối soát"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : rec.status === "Hoàn tất"
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {rec.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            <button
                              onClick={() => handleView(rec)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              Xem
                            </button>
                            {rec.status === "Chờ đối soát" && (
                              <button
                                onClick={() => reconcileRecord(rec.id)}
                                className="text-green-600 hover:text-green-900"
                              >
                                Đối soát
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={9}
                          className="px-6 py-12 text-center text-gray-500"
                        >
                          Không tìm thấy bản ghi đối soát nào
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
                    {Math.min(currentPage * itemsPerPage, records.length)} của{" "}
                    {records.length} kết quả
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

          {activeTab === "details" && selectedRecord && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Chi tiết Đối Soát {selectedRecord.id}
                  </h2>
                  <button
                    onClick={() => {
                      setActiveTab("list");
                      setSelectedRecord(null);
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
                      Ngày
                    </label>
                    <p className="text-lg text-gray-900">
                      {selectedRecord.date}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nguồn
                    </label>
                    <p className="text-lg text-gray-900">
                      {selectedRecord.source}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Doanh thu hệ thống
                    </label>
                    <p className="text-lg font-semibold text-gray-900">
                      {selectedRecord.systemRevenue.toLocaleString()}đ
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Doanh thu nguồn
                    </label>
                    <p className="text-lg font-semibold text-gray-900">
                      {selectedRecord.sourceRevenue.toLocaleString()}đ
                    </p>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Chênh lệch
                    </label>
                    <span
                      className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                        selectedRecord.difference > 0
                          ? "bg-green-100 text-green-800"
                          : selectedRecord.difference < 0
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {selectedRecord.difference > 0 ? "+" : ""}
                      {selectedRecord.difference.toLocaleString()}đ
                    </span>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Trạng thái
                    </label>
                    <span
                      className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                        selectedRecord.status === "Chờ đối soát"
                          ? "bg-yellow-100 text-yellow-800"
                          : selectedRecord.status === "Hoàn tất"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {selectedRecord.status}
                    </span>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ghi chú
                    </label>
                    <p className="text-lg text-gray-900">
                      {selectedRecord.notes}
                    </p>
                  </div>
                </div>
                {selectedRecord.status === "Chờ đối soát" && (
                  <div className="mt-6 flex space-x-3">
                    <button
                      onClick={() => reconcileRecord(selectedRecord.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      Đối soát ngay
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "report" && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Báo cáo Đối Soát Doanh Thu
                  </h2>
                  <button
                    onClick={generateReport}
                    className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Tạo báo cáo mới
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium mb-2">Doanh thu theo tháng</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={reportData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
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
                          stroke="#3b82f6"
                          name="Hệ thống"
                        />
                        <Line
                          type="monotone"
                          dataKey="reconciled"
                          stroke="#10b981"
                          name="Đã đối soát"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Phân bố chênh lệch</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={differenceData}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, percent }) =>
                            `${name} ${(percent * 100).toFixed(0)}%`
                          }
                        >
                          {differenceData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={
                                index === 0
                                  ? differenceColors.positive
                                  : index === 1
                                  ? differenceColors.negative
                                  : differenceColors.zero
                              }
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Tổng Bản Ghi
                    </h3>
                    <p className="text-3xl font-bold text-blue-600">
                      {records.length}
                    </p>
                  </div>
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Tổng Chênh Lệch
                    </h3>
                    <p className="text-3xl font-bold text-red-600">
                      {records
                        .reduce((sum, r) => sum + r.difference, 0)
                        .toLocaleString()}
                      đ
                    </p>
                  </div>
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Tỷ Lệ Hoàn Tất
                    </h3>
                    <p className="text-3xl font-bold text-green-600">
                      {(
                        (records.filter((r) => r.status === "Hoàn tất").length /
                          records.length) *
                        100
                      ).toFixed(1)}
                      %
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReconciliationPage;
