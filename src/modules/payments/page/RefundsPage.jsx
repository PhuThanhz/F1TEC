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

// Mock data cho các yêu cầu luân chuyển (hủy, hoàn, đổi, trả)
const generateMockRequests = (count = 50) => {
  // Tăng count để demo phân trang
  const types = ["Hủy", "Hoàn", "Đổi", "Trả"];
  const statuses = ["Chờ duyệt", "Đang xử lý", "Đã hoàn tất"];
  const reasons = [
    "Khách đổi ý",
    "Hết hàng",
    "Lỗi sản phẩm",
    "Sai địa chỉ",
    "Lỗi thanh toán"
  ];
  const shops = ["Shop A", "Shop B", "Brand X", "Brand Y"];
  return Array.from({ length: count }, (_, i) => ({
    id: `REQ${String(i + 1).padStart(3, "0")}`,
    orderId: `ORD${String(i + 1).padStart(3, "0")}`,
    customerName: `Khách ${String.fromCharCode(65 + (i % 26))}`,
    type: types[Math.floor(Math.random() * types.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    reason: reasons[Math.floor(Math.random() * reasons.length)],
    shop: shops[Math.floor(Math.random() * shops.length)],
    createdAt: new Date(
      Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
    ).toISOString(),
    processedAt: null, // Sẽ set khi hoàn tất
    refundAmount: Math.floor(Math.random() * 500000) + 100000,
    processingTime: Math.floor(Math.random() * 5) + 1 // Ngày
  }));
};

// Mock data cho báo cáo
const mockReportData = [
  { month: "Th9/2025", cancelRate: 5, returnRate: 3, exchangeRate: 2 },
  { month: "Th8/2025", cancelRate: 4, returnRate: 4, exchangeRate: 1 },
  { month: "Th7/2025", cancelRate: 6, returnRate: 2, exchangeRate: 3 }
];

const mockReasonsData = [
  { reason: "Khách đổi ý", count: 15 },
  { reason: "Hết hàng", count: 10 },
  { reason: "Lỗi sản phẩm", count: 8 }
];

const statusColors = {
  "Chờ duyệt": "#f59e0b",
  "Đang xử lý": "#3b82f6",
  "Đã hoàn tất": "#10b981"
};

const CirculationManagementPage = () => {
  const [allRequests, setAllRequests] = useState(generateMockRequests());
  const [requests, setRequests] = useState(allRequests);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [filterType, setFilterType] = useState("Tất cả");
  const [activeTab, setActiveTab] = useState("list");
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [selectedRequests, setSelectedRequests] = useState(new Set());
  const [formData, setFormData] = useState({
    reason: "",
    approve: true,
    refundMethod: "Ví điện tử",
    fee: 0,
    notes: ""
  });
  const [showModal, setShowModal] = useState(false);
  const [reportData, setReportData] = useState(mockReportData);
  const [reasonsData, setReasonsData] = useState(mockReasonsData);
  const [avgProcessingTime, setAvgProcessingTime] = useState(2.5); // Ngày
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter và paginate requests
  useEffect(() => {
    let filtered = allRequests;
    if (searchTerm) {
      filtered = filtered.filter(
        (r) =>
          r.id.includes(searchTerm) ||
          r.orderId.includes(searchTerm) ||
          r.customerName.includes(searchTerm) ||
          r.reason.includes(searchTerm)
      );
    }
    if (filterStatus !== "Tất cả") {
      filtered = filtered.filter((r) => r.status === filterStatus);
    }
    if (filterType !== "Tất cả") {
      filtered = filtered.filter((r) => r.type === filterType);
    }
    setRequests(filtered);
    setCurrentPage(1); // Reset page khi filter
  }, [searchTerm, filterStatus, filterType, allRequests]);

  const paginatedRequests = requests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const totalPages = Math.ceil(requests.length / itemsPerPage);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAllRequests((prev) => {
        const newRequests = [...prev];
        const idx = Math.floor(Math.random() * newRequests.length);
        if (newRequests[idx].status === "Chờ duyệt") {
          newRequests[idx].status = "Đang xử lý";
          toast.info(`Cập nhật trạng thái cho yêu cầu ${newRequests[idx].id}`);
        }
        return newRequests;
      });
    }, 15000); // 15s
    return () => clearInterval(interval);
  }, []);

  // Bulk approve
  const bulkApprove = () => {
    setAllRequests((prev) =>
      prev.map((r) =>
        selectedRequests.has(r.id) &&
        r.status === "Chờ duyệt" &&
        r.type === "Hủy"
          ? {
              ...r,
              status: "Đã hoàn tất",
              processedAt: new Date().toISOString()
            }
          : r
      )
    );
    setSelectedRequests(new Set());
    toast.success(
      `Duyệt hàng loạt ${selectedRequests.size} yêu cầu hủy thành công!`
    );
  };

  // Duyệt yêu cầu hủy
  const approveCancel = (requestId) => {
    setAllRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: "Đã hoàn tất",
              processedAt: new Date().toISOString()
            }
          : r
      )
    );
    toast.success(`Duyệt hủy đơn ${requestId} thành công! Kho đã cập nhật.`);
  };

  // Xử lý đổi/trả
  const processExchangeReturn = (request) => {
    setSelectedRequest(request);
    setFormData({ ...formData, reason: request.reason });
    setShowModal(true);
  };

  // Hoàn tất xử lý
  const completeProcess = (e) => {
    e.preventDefault();
    if (selectedRequest) {
      setAllRequests((prev) =>
        prev.map((r) =>
          r.id === selectedRequest.id
            ? {
                ...r,
                status: "Đã hoàn tất",
                processedAt: new Date().toISOString(),
                processingTime: Math.floor(Math.random() * 3) + 1
              }
            : r
        )
      );
      toast.success(
        `Hoàn tất xử lý ${selectedRequest.type} cho ${selectedRequest.id}. Hoàn tiền qua ${formData.refundMethod}.`
      );
      // Mock gửi SMS/Email
      toast.info("Đã gửi thông báo cập nhật cho khách hàng.");
      setShowModal(false);
    }
  };

  // Generate báo cáo
  const generateReport = () => {
    setReportData(mockReportData);
    setReasonsData(mockReasonsData);
    setAvgProcessingTime(2.5);
    toast.success("Tạo báo cáo thành công!");
  };

  // Cảnh báo
  useEffect(() => {
    const highCancelShop = allRequests.filter(
      (r) =>
        r.shop === "Shop A" && r.status === "Đã hoàn tất" && r.type === "Hủy"
    ).length;
    if (highCancelShop > 5) {
      toast.warning("Cảnh báo: Shop A có tỷ lệ hủy cao bất thường!");
    }
  }, [allRequests]);

  const toggleSelectRequest = (id) => {
    setSelectedRequests((prev) => {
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
    if (selectedRequests.size === paginatedRequests.length) {
      setSelectedRequests(new Set());
    } else {
      setSelectedRequests(new Set(paginatedRequests.map((r) => r.id)));
    }
  };

  // Compute status distribution for pie chart
  const statusData = Object.entries(
    requests.reduce((acc, r) => {
      acc[r.status] = (acc[r.status] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Quản lý Luân Chuyển - Lotus Group
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Theo dõi và xử lý các yêu cầu hủy, hoàn, đổi, trả hàng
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
              { id: "cancel", label: "Quản lý hủy" },
              { id: "exchange", label: "Đổi/Trả" },
              { id: "refund", label: "Hoàn tiền" },
              { id: "report", label: "Báo cáo" },
              { id: "advanced", label: "Nâng cao" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-indigo-500 text-indigo-600"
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
                      placeholder="Tìm theo mã đơn, khách hàng, lý do..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  <div className="flex gap-4 items-center flex-shrink-0">
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option>Tất cả</option>
                      <option>Chờ duyệt</option>
                      <option>Đang xử lý</option>
                      <option>Đã hoàn tất</option>
                    </select>
                    <select
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      <option>Tất cả</option>
                      <option>Hủy</option>
                      <option>Hoàn</option>
                      <option>Đổi</option>
                      <option>Trả</option>
                    </select>
                    {selectedRequests.size > 0 && (
                      <button
                        onClick={bulkApprove}
                        disabled={selectedRequests.size === 0}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Duyệt hàng loạt ({selectedRequests.size})
                      </button>
                    )}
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
                            selectedRequests.size ===
                              paginatedRequests.length &&
                            paginatedRequests.length > 0
                          }
                          onChange={selectAll}
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                        />
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Mã yêu cầu
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Loại
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Mã đơn
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Khách hàng
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Lý do
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Shop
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
                    {paginatedRequests.length > 0 ? (
                      paginatedRequests.map((req) => (
                        <tr
                          key={req.id}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="checkbox"
                              checked={selectedRequests.has(req.id)}
                              onChange={() => toggleSelectRequest(req.id)}
                              className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {req.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {req.type}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {req.orderId}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {req.customerName}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {req.reason}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {req.shop}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                statusColors[req.status]
                              }`}
                            >
                              {req.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                            {req.status === "Chờ duyệt" &&
                              req.type === "Hủy" && (
                                <button
                                  onClick={() => approveCancel(req.id)}
                                  className="text-green-600 hover:text-green-900"
                                >
                                  Duyệt
                                </button>
                              )}
                            {(req.type === "Đổi" || req.type === "Trả") && (
                              <button
                                onClick={() => processExchangeReturn(req)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                Xử lý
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
                          Không tìm thấy yêu cầu nào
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
                    {Math.min(currentPage * itemsPerPage, requests.length)} của{" "}
                    {requests.length} kết quả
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

          {activeTab === "cancel" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4">
                Quản lý yêu cầu hủy đơn
              </h2>
              <p className="mb-4 text-gray-600">
                Danh sách yêu cầu hủy đang chờ duyệt từ tab Danh sách.
              </p>
              <button
                onClick={generateReport}
                className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              >
                Kiểm tra chính sách hủy
              </button>
            </div>
          )}

          {activeTab === "exchange" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4">
                Quản lý đổi/trả hàng
              </h2>
              <p className="mb-4 text-gray-600">
                Chọn sản phẩm đổi/trả, cập nhật phí, theo dõi kho.
              </p>
              <button
                onClick={() => setShowModal(true)}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
              >
                Thêm yêu cầu mới
              </button>
            </div>
          )}

          {activeTab === "refund" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4">Quản lý hoàn tiền</h2>
              <div className="space-y-4">
                <select
                  value={formData.refundMethod}
                  onChange={(e) =>
                    setFormData({ ...formData, refundMethod: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option>Ví điện tử</option>
                  <option>Chuyển khoản</option>
                  <option>Tiền mặt</option>
                </select>
                <p className="text-sm text-gray-600">
                  Lịch sử: Ngày {new Date().toLocaleDateString()}, Số tiền{" "}
                  {selectedRequest?.refundAmount?.toLocaleString()}đ, Nhân viên:
                  Admin.
                </p>
                <button className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 transition-colors">
                  Gửi thông báo hoàn tất
                </button>
              </div>
            </div>
          )}

          {activeTab === "report" && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Báo cáo luân chuyển
                  </h2>
                  <button
                    onClick={generateReport}
                    className="px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                  >
                    Tạo báo cáo mới
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium mb-2">Tỷ lệ theo loại</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={reportData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Legend />
                        <Bar
                          dataKey="cancelRate"
                          fill="#8884d8"
                          name="Hủy (%)"
                        />
                        <Bar
                          dataKey="returnRate"
                          fill="#82ca9d"
                          name="Hoàn/Trả (%)"
                        />
                        <Bar
                          dataKey="exchangeRate"
                          fill="#ffc658"
                          name="Đổi (%)"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">Phân bố trạng thái</h3>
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
                              fill={statusColors[entry.name] || "#8884d8"}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  <div>
                    <h3 className="font-medium mb-2">Lý do phổ biến</h3>
                    <ul className="space-y-1">
                      {reasonsData.map((item, idx) => (
                        <li key={idx} className="flex justify-between text-sm">
                          <span className="text-gray-900">{item.reason}</span>
                          <span className="font-medium text-indigo-600">
                            {item.count} lần
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm">
                      Thời gian TB xử lý:{" "}
                      <span className="font-medium">
                        {avgProcessingTime} ngày
                      </span>
                    </p>
                    <p className="text-sm">
                      Báo cáo theo shop:{" "}
                      <span className="font-medium">
                        Shop A - 40%, Brand X - 30%
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "advanced" && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold mb-4">Tính năng nâng cao</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <h3 className="font-medium mb-2">Tự động SMS/Email</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Cập nhật tiến độ cho khách
                  </p>
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                    Cấu hình
                  </button>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <h3 className="font-medium mb-2">Dashboard biểu đồ</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Tỷ lệ theo ngành hàng
                  </p>
                  <div className="h-32 bg-gray-100 rounded flex items-center justify-center text-gray-500">
                    Chart Placeholder
                  </div>
                </div>
                <div className="text-center p-6 border border-gray-200 rounded-lg">
                  <h3 className="font-medium mb-2">Cảnh báo bất thường</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Tỷ lệ hủy/hoàn cao
                  </p>
                  <div className="bg-yellow-100 p-3 rounded text-sm text-yellow-800">
                    Cảnh báo: Shop A
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal xử lý đổi/trả */}
        {showModal && selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">
                Xử lý {selectedRequest.type} - {selectedRequest.id}
              </h3>
              <form onSubmit={completeProcess}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">
                    Lý do
                  </label>
                  <input
                    value={formData.reason}
                    onChange={(e) =>
                      setFormData({ ...formData, reason: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">
                    Phí phát sinh
                  </label>
                  <input
                    type="number"
                    value={formData.fee}
                    onChange={(e) =>
                      setFormData({ ...formData, fee: +e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="0"
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">
                    Ghi chú
                  </label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 h-20"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 text-white py-2.5 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    Hoàn tất
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 bg-gray-300 py-2.5 rounded-lg hover:bg-gray-400"
                  >
                    Hủy
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CirculationManagementPage;
