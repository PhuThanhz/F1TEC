import React, { useState } from "react";
import {
  MagnifyingGlassIcon,
  CalendarIcon,
  FunnelIcon,
  EyeIcon,
  CheckIcon,
  XMarkIcon,
  ExclamationTriangleIcon,
  ArrowDownTrayIcon,
  ArrowPathIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";
import { ClockIcon } from "@heroicons/react/24/outline";

const CODManagement = () => {
  const [cods, setCods] = useState([
    {
      id: "COD001",
      orderId: "ORD123",
      customer: "Nguyễn Văn A",
      amount: 500000,
      shipper: "Shipper X",
      carrier: "GHN",
      status: "Chưa thu",
      deliveryDate: "2025-10-02",
      paymentDate: null,
      history: []
    },
    {
      id: "COD002",
      orderId: "ORD124",
      customer: "Trần Thị B",
      amount: 300000,
      shipper: "Shipper Y",
      carrier: "GHTK",
      status: "Đã thu – chưa nộp",
      deliveryDate: "2025-10-01",
      paymentDate: "2025-10-02",
      history: [
        { action: "Thu tiền", time: "2025-10-02 14:00", user: "Admin A" }
      ]
    },
    {
      id: "COD003",
      orderId: "ORD125",
      customer: "Lê Văn C",
      amount: 700000,
      shipper: "Shipper Z",
      carrier: "Viettel Post",
      status: "Đã nộp về",
      deliveryDate: "2025-10-03",
      paymentDate: "2025-10-04",
      history: [
        { action: "Thu tiền", time: "2025-10-03 15:00", user: "Admin B" },
        { action: "Nộp về sàn", time: "2025-10-04 10:00", user: "Kế toán C" }
      ]
    },
    {
      id: "COD004",
      orderId: "ORD126",
      customer: "Phạm Thị D",
      amount: 400000,
      shipper: "Shipper X",
      carrier: "J&T",
      status: "Chưa thu",
      deliveryDate: "2025-10-02",
      paymentDate: null,
      history: []
    },
    {
      id: "COD005",
      orderId: "ORD127",
      customer: "Hoàng Văn E",
      amount: 600000,
      shipper: "Shipper Y",
      carrier: "GHN",
      status: "Đã thu – chưa nộp",
      deliveryDate: "2025-09-30",
      paymentDate: "2025-10-01",
      history: [
        { action: "Thu tiền", time: "2025-10-01 16:00", user: "Admin A" }
      ]
    }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [fromDate, setFromDate] = useState("2025-09-01");
  const [toDate, setToDate] = useState("2025-10-02");
  const [filterCarrier, setFilterCarrier] = useState("Tất cả");
  const [selectedCod, setSelectedCod] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Filter CODs
  const filteredCODs = cods.filter(
    (cod) =>
      (cod.id.includes(searchTerm) ||
        cod.orderId.includes(searchTerm) ||
        cod.customer.includes(searchTerm) ||
        cod.shipper.includes(searchTerm) ||
        cod.carrier.includes(searchTerm)) &&
      (filterStatus === "Tất cả" || cod.status === filterStatus) &&
      new Date(cod.deliveryDate) >= new Date(fromDate) &&
      new Date(cod.deliveryDate) <= new Date(toDate) &&
      (filterCarrier === "Tất cả" || cod.carrier === filterCarrier)
  );

  // Compute KPIs
  const totalNeedCollect = filteredCODs
    .filter((c) => c.status === "Chưa thu")
    .reduce((sum, c) => sum + c.amount, 0);
  const collected = filteredCODs
    .filter((c) => c.status === "Đã thu – chưa nộp" || c.status === "Đã nộp về")
    .reduce((sum, c) => sum + c.amount, 0);
  const deposited = filteredCODs
    .filter((c) => c.status === "Đã nộp về")
    .reduce((sum, c) => sum + c.amount, 0);
  const remaining = collected - deposited;

  // Update status (mock)
  const updateStatus = (id, newStatus) => {
    setCods(
      cods.map((cod) =>
        cod.id === id
          ? {
              ...cod,
              status: newStatus,
              paymentDate:
                newStatus === "Đã thu – chưa nộp"
                  ? new Date().toISOString().split("T")[0]
                  : cod.paymentDate,
              history: [
                ...cod.history,
                {
                  action:
                    newStatus === "Đã thu – chưa nộp"
                      ? "Thu tiền"
                      : "Nộp về sàn",
                  time: new Date().toLocaleString(),
                  user: "Admin"
                }
              ]
            }
          : cod
      )
    );
  };

  // Export mock
  const exportReport = (format) =>
    alert(`Xuất báo cáo ${format} thành công! (Mock)`);

  // Reset filters
  const resetFilters = () => {
    setSearchTerm("");
    setFilterStatus("Tất cả");
    setFromDate("2025-09-01");
    setToDate("2025-10-02");
    setFilterCarrier("Tất cả");
  };

  // History modal
  const HistoryModal = ({ cod, onClose }) => (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[80vh] overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Lịch sử COD {cod.id}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4 overflow-y-auto">
          <div className="space-y-3">
            <div className="space-y-1">
              <p className="text-xs text-gray-500">Mã đơn</p>
              <p className="font-medium text-gray-900 truncate">
                {cod.orderId}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500">Số tiền</p>
              <p className="font-medium text-gray-900">
                {cod.amount.toLocaleString()}₫
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-gray-500">Trạng thái</p>
              <span
                className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                  cod.status === "Đã nộp về"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : cod.status === "Đã thu – chưa nộp"
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "bg-yellow-50 text-yellow-700 border border-yellow-200"
                }`}
              >
                {cod.status}
              </span>
            </div>
          </div>
          <div className="pt-4 border-t border-gray-100">
            <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
              <ClockIcon className="w-4 h-4 text-gray-500" />
              Lịch sử
            </h4>
            <div className="space-y-3">
              {cod.history.length === 0 ? (
                <p className="text-sm text-gray-500 text-center py-4">
                  Chưa có lịch sử
                </p>
              ) : (
                cod.history.map((entry, idx) => (
                  <div
                    key={idx}
                    className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-100"
                  >
                    <div className="flex-shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">
                        {entry.action}
                      </p>
                      <p className="text-xs text-gray-500">{entry.time}</p>
                      <p className="text-xs text-gray-600">{entry.user}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Quản lý COD</h2>
              <p className="text-sm text-gray-600 mt-1">
                Theo dõi và cập nhật thu tiền COD từ các đơn hàng.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => exportReport("Excel")}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all shadow-sm"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
                Export
              </button>
              <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-all shadow-sm flex items-center gap-2">
                <ArrowPathIcon className="w-4 h-4" />
                Làm mới
              </button>
            </div>
          </div>

          {/* Search and Filter Toggle */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              <FunnelIcon className="w-4 h-4 mr-2" />
              {showFilters ? "Ẩn bộ lọc" : "Thêm điều kiện lọc"}
              <ChevronDownIcon
                className={`w-4 h-4 ml-2 transition-transform duration-200 ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </button>
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                placeholder="Tìm kiếm theo mã, khách hàng, shipper..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
              />
            </div>
          </div>

          {/* Filters - Collapsible */}
          {showFilters && (
            <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="status-filter"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Trạng thái
                  </label>
                  <select
                    id="status-filter"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                  >
                    <option>Tất cả</option>
                    <option>Chưa thu</option>
                    <option>Đã thu – chưa nộp</option>
                    <option>Đã nộp về</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="carrier-filter"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Vận chuyển
                  </label>
                  <select
                    id="carrier-filter"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={filterCarrier}
                    onChange={(e) => setFilterCarrier(e.target.value)}
                  >
                    <option>Tất cả</option>
                    {["GHN", "GHTK", "Viettel Post", "J&T"].map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="from-date"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Từ ngày
                  </label>
                  <input
                    id="from-date"
                    type="date"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="to-date"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Đến ngày
                  </label>
                  <input
                    id="to-date"
                    type="date"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4">
                <button
                  onClick={resetFilters}
                  className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <XMarkIcon className="w-4 h-4 inline mr-2" />
                  Reset bộ lọc
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Áp dụng
                </button>
              </div>
            </div>
          )}
        </div>

        {/* COD Table */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">
              Danh sách đơn COD ({filteredCODs.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Mã COD
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Mã đơn
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Khách hàng
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Số tiền
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Shipper
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Vận chuyển
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Ngày giao
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {filteredCODs.map((cod) => (
                  <tr
                    key={cod.id}
                    className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {cod.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {cod.orderId}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                      {cod.customer}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 text-right">
                      {cod.amount.toLocaleString()}₫
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {cod.shipper}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        {cod.carrier}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                          cod.status === "Đã nộp về"
                            ? "bg-green-50 text-green-700 border border-green-100"
                            : cod.status === "Đã thu – chưa nộp"
                            ? "bg-blue-50 text-blue-700 border border-blue-100"
                            : "bg-yellow-50 text-yellow-700 border border-yellow-100"
                        }`}
                      >
                        {cod.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {cod.deliveryDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => {
                            setSelectedCod(cod);
                            setShowHistory(true);
                          }}
                          className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                          title="Chi tiết"
                        >
                          <EyeIcon className="w-4 h-4" />
                        </button>
                        {cod.status === "Chưa thu" && (
                          <button
                            onClick={() =>
                              updateStatus(cod.id, "Đã thu – chưa nộp")
                            }
                            className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                            title="Thu tiền"
                          >
                            <CheckIcon className="w-4 h-4" />
                          </button>
                        )}
                        {cod.status === "Đã thu – chưa nộp" && (
                          <button
                            onClick={() => updateStatus(cod.id, "Đã nộp về")}
                            className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-all"
                            title="Nộp về"
                          >
                            <CheckIcon className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredCODs.length === 0 && (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-6 py-12 text-center text-gray-500"
                    >
                      Không tìm thấy đơn COD nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showHistory && selectedCod && (
          <HistoryModal
            cod={selectedCod}
            onClose={() => setShowHistory(false)}
          />
        )}
      </div>
    </div>
  );
};

export default CODManagement;
