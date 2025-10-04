import React, { useState, useEffect } from "react";
import {
  MagnifyingGlassIcon,
  MapPinIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  TruckIcon,
  ChartBarIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

/**
 * TransferOrderPage - Demo Quản lý đơn hàng luân chuyển (Mock data, Professional UI)
 *
 * LUỒNG DEMO:
 * 1. LOAD: Mock data kho/đơn (fake loading 1s).
 * 2. TAB: Danh sách, Tạo chuyển, Theo dõi, Thất bại, Thống kê.
 * 3. ACTIONS: Local update (tạo yêu cầu → in-transit → received).
 *
 * GIAO DIỆN: Clean enterprise (gray/blue neutral), subtle icons, labels rõ, responsive.
 */

const TransferOrderPage = () => {
  const [activeTab, setActiveTab] = useState("list");
  const [transfers, setTransfers] = useState([]); // Danh sách luân chuyển
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("pending");
  const [warehouses, setWarehouses] = useState([]); // Kho
  const [selectedTransfer, setSelectedTransfer] = useState(null);
  const [stats, setStats] = useState({
    successRate: 95,
    avgTime: 2.5,
    totalTransfers: 150
  });
  const [isAnimating, setIsAnimating] = useState(false);

  // MOCK DATA (Kho & Luân chuyển)
  const mockWarehouses = [
    { id: 1, name: "Kho Q1 TP.HCM", location: "123 ABC, Q1" },
    { id: 2, name: "Kho Q7 TP.HCM", location: "456 XYZ, Q7" },
    { id: 3, name: "Kho Hà Nội", location: "789 DEF, Ba Đình" }
  ];

  const mockTransfers = [
    {
      id: "LC001",
      fromWarehouse: 1,
      toWarehouse: 2,
      items: ["SP001 x10", "SP002 x5"],
      status: "pending",
      createdAt: "2025-10-02T09:00:00",
      expectedDate: "2025-10-03"
    },
    {
      id: "LC002",
      fromWarehouse: 2,
      toWarehouse: 3,
      items: ["SP003 x20"],
      status: "in-transit",
      createdAt: "2025-10-02T10:00:00",
      shippedAt: "2025-10-02T12:00:00",
      expectedDate: "2025-10-03"
    },
    {
      id: "LC003",
      fromWarehouse: 1,
      toWarehouse: 3,
      items: ["SP001 x15"],
      status: "received",
      createdAt: "2025-10-01T14:00:00",
      receivedAt: "2025-10-02T16:00:00"
    },
    {
      id: "LC004",
      fromWarehouse: 3,
      toWarehouse: 1,
      items: ["SP004 x8"],
      status: "failed",
      createdAt: "2025-10-02T08:00:00",
      failedAt: "2025-10-02T11:00:00",
      reason: "Hỏng hóc"
    }
  ];

  // LOAD MOCK
  useEffect(() => {
    setTimeout(() => {
      setTransfers(mockTransfers);
      setWarehouses(mockWarehouses);
      setLoading(false);
    }, 1000);
  }, []);

  // FILTER LOCAL
  const filteredTransfers = transfers.filter((transfer) => {
    const matchesStatus = transfer.status === filterStatus;
    const matchesSearch =
      transfer.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.items.join(" ").toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // ACTIONS LOCAL
  const createTransfer = (fromId, toId, items) => {
    const newId = `LC${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    const newTransfer = {
      id: newId,
      fromWarehouse: fromId,
      toWarehouse: toId,
      items,
      status: "pending",
      createdAt: new Date().toISOString(),
      expectedDate: "2025-10-03"
    };
    setTransfers([newTransfer, ...transfers]);
    alert("Tạo luân chuyển thành công (Demo local).");
  };

  const updateStatus = (transferId, newStatus, reason = "") => {
    const now = new Date().toISOString();
    setTransfers(
      transfers.map((transfer) =>
        transfer.id === transferId
          ? {
              ...transfer,
              status: newStatus,
              ...(newStatus === "in-transit"
                ? { shippedAt: now }
                : newStatus === "received"
                ? { receivedAt: now }
                : { failedAt: now, reason })
            }
          : transfer
      )
    );
    alert(`Cập nhật: ${newStatus} (Demo local).`);
  };

  const handleFailure = (transferId, reason) => {
    if (!reason.trim()) return alert("Vui lòng nhập lý do.");
    updateStatus(transferId, "failed", reason);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 200);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Đang tải...</span>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Quản lý luân chuyển kho
            </h2>
            <p className="text-sm text-gray-500">
              Theo dõi và quản lý luân chuyển hàng hóa giữa các kho.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <div className="flex gap-1 p-2">
              {[
                {
                  id: "list",
                  label: "Danh sách",
                  icon: UserIcon
                },
                {
                  id: "create",
                  label: "Tạo luân chuyển",
                  icon: TruckIcon
                },
                {
                  id: "tracking",
                  label: "Theo dõi",
                  icon: MapPinIcon
                },
                {
                  id: "failure",
                  label: "Thất bại",
                  icon: XCircleIcon
                },
                { id: "stats", label: "Thống kê", icon: ChartBarIcon }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* CONTENT */}
          <div
            className={`p-6 space-y-6 transition-opacity duration-300 ${
              isAnimating ? "opacity-0" : "opacity-100"
            }`}
          >
            {activeTab === "list" && (
              <TransferList
                transfers={filteredTransfers}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                onUpdateStatus={updateStatus}
                warehouses={warehouses}
              />
            )}
            {activeTab === "create" && (
              <CreateTransfer
                warehouses={warehouses}
                onCreate={createTransfer}
              />
            )}
            {activeTab === "tracking" && (
              <TrackingTimeline
                transfers={transfers}
                selectedTransfer={selectedTransfer}
                setSelectedTransfer={setSelectedTransfer}
                onUpdateStatus={updateStatus}
              />
            )}
            {activeTab === "failure" && (
              <FailureManagement
                transfers={filteredTransfers.filter(
                  (t) => t.status === "failed"
                )}
                onHandleFailure={handleFailure}
              />
            )}
            {activeTab === "stats" && (
              <StatsReport stats={stats} warehouses={warehouses} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// TAB 1: LIST - Clean table
const TransferList = ({
  transfers,
  searchTerm,
  setSearchTerm,
  filterStatus,
  setFilterStatus,
  onUpdateStatus,
  warehouses
}) => {
  const getWarehouseName = (id) =>
    warehouses.find((w) => w.id === id)?.name || "N/A";

  return (
    <div className="bg-white border border-gray-200 rounded-md shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-3">
          Danh sách luân chuyển
        </h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm mã, sản phẩm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="pending">Chờ chuyển</option>
            <option value="in-transit">Đang chuyển</option>
            <option value="received">Đã nhận</option>
            <option value="failed">Thất bại</option>
          </select>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Mã luân chuyển
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Từ kho
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Đến kho
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sản phẩm
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trạng thái
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Dự kiến
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {transfers.map((transfer) => (
              <tr key={transfer.id} className="hover:bg-gray-50">
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {transfer.id}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {getWarehouseName(transfer.fromWarehouse)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                  {getWarehouseName(transfer.toWarehouse)}
                </td>
                <td className="px-4 py-4 text-sm text-gray-500 max-w-xs">
                  {transfer.items.join(", ")}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 rounded-md text-xs font-medium ${
                      transfer.status === "pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : transfer.status === "in-transit"
                        ? "bg-blue-100 text-blue-800"
                        : transfer.status === "received"
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {transfer.status === "pending"
                      ? "Chờ chuyển"
                      : transfer.status === "in-transit"
                      ? "Đang chuyển"
                      : transfer.status === "received"
                      ? "Đã nhận"
                      : "Thất bại"}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                  {transfer.expectedDate}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onUpdateStatus(transfer.id, "in-transit")}
                      disabled={transfer.status !== "pending"}
                      title={
                        transfer.status !== "pending"
                          ? "Chỉ cho luân chuyển chờ"
                          : ""
                      }
                      className="px-2 py-1 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Bắt đầu chuyển
                    </button>
                    <button
                      onClick={() => onUpdateStatus(transfer.id, "received")}
                      disabled={transfer.status !== "in-transit"}
                      title={
                        transfer.status !== "in-transit"
                          ? "Chỉ cho luân chuyển đang chuyển"
                          : ""
                      }
                      className="px-2 py-1 text-xs bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Nhận hàng
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {transfers.length === 0 && (
          <div className="text-center py-8 text-gray-500 text-sm">
            Không tìm thấy luân chuyển phù hợp. Thử thay đổi bộ lọc hoặc tìm
            kiếm.
          </div>
        )}
      </div>
    </div>
  );
};

// TAB 2: CREATE - Simple form
const CreateTransfer = ({ warehouses, onCreate }) => {
  const [fromId, setFromId] = useState("");
  const [toId, setToId] = useState("");
  const [items, setItems] = useState("");

  const handleCreate = () => {
    if (!fromId || !toId || !items.trim())
      return alert("Vui lòng điền đầy đủ thông tin.");
    if (fromId === toId) return alert("Kho nguồn và đích phải khác nhau.");
    onCreate(
      parseInt(fromId),
      parseInt(toId),
      items.split(",").map((i) => i.trim())
    );
    setFromId("");
    setToId("");
    setItems("");
  };

  return (
    <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        Tạo yêu cầu luân chuyển
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Từ kho
          </label>
          <select
            value={fromId}
            onChange={(e) => setFromId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Chọn kho nguồn</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Đến kho
          </label>
          <select
            value={toId}
            onChange={(e) => setToId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Chọn kho đích</option>
            {warehouses.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sản phẩm (cách nhau dấu ,)
          </label>
          <input
            type="text"
            value={items}
            onChange={(e) => setItems(e.target.value)}
            placeholder="Ví dụ: SP001 x10, SP002 x5"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>
      <button
        onClick={handleCreate}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
      >
        Tạo luân chuyển
      </button>
    </div>
  );
};

// TAB 3: TRACKING
const TrackingTimeline = ({
  transfers,
  selectedTransfer,
  setSelectedTransfer,
  onUpdateStatus
}) => (
  <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
    <h2 className="text-lg font-semibold text-gray-900 mb-3">
      Theo dõi luân chuyển
    </h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
      {transfers.map((transfer) => (
        <button
          key={transfer.id}
          onClick={() => setSelectedTransfer(transfer)}
          className={`p-3 border rounded-md hover:bg-gray-50 transition-colors ${
            selectedTransfer?.id === transfer.id
              ? "border-blue-500 bg-blue-50"
              : "border-gray-200"
          }`}
        >
          <div className="font-medium text-gray-900 text-sm">{transfer.id}</div>
          <div className="text-xs text-gray-500 capitalize">
            {transfer.status}
          </div>
          <div className="text-sm text-gray-600 mt-1">
            Từ {transfer.fromWarehouse} → {transfer.toWarehouse}
          </div>
        </button>
      ))}
    </div>
    {selectedTransfer && (
      <div className="border-t border-gray-200 pt-4">
        <h3 className="font-semibold text-gray-900 mb-3">
          Lịch sử - {selectedTransfer.id}
        </h3>
        <div className="space-y-3 mb-4">
          {[
            {
              status: "pending",
              text: "Tạo yêu cầu",
              date: selectedTransfer.createdAt,
              icon: ClockIcon
            },
            {
              status: "in-transit",
              text: "Bắt đầu chuyển",
              date: selectedTransfer.shippedAt,
              icon: TruckIcon
            },
            {
              status: "received",
              text: "Nhận thành công",
              date: selectedTransfer.receivedAt,
              icon: CheckCircleIcon
            },
            {
              status: "failed",
              text: "Thất bại",
              date: selectedTransfer.failedAt,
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
            onClick={() => onUpdateStatus(selectedTransfer.id, "in-transit")}
            disabled={selectedTransfer.status !== "pending"}
            title={
              selectedTransfer.status !== "pending"
                ? "Chỉ cho luân chuyển chờ"
                : ""
            }
            className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700"
          >
            Bắt đầu chuyển
          </button>
          <button
            onClick={() => onUpdateStatus(selectedTransfer.id, "received")}
            disabled={selectedTransfer.status !== "in-transit"}
            title={
              selectedTransfer.status !== "in-transit"
                ? "Chỉ cho luân chuyển đang chuyển"
                : ""
            }
            className="px-3 py-1 text-sm bg-green-600 text-white rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-700"
          >
            Xác nhận nhận
          </button>
        </div>
        <div className="text-sm text-gray-600">
          <div>Sản phẩm: {selectedTransfer.items.join(", ")}</div>
          <div className="mt-1">Dự kiến: {selectedTransfer.expectedDate}</div>
        </div>
      </div>
    )}
    {!selectedTransfer && (
      <p className="text-gray-500 text-sm text-center py-8">
        Chọn một luân chuyển để xem lịch sử.
      </p>
    )}
  </div>
);

// TAB 4: FAILURE
const FailureManagement = ({ transfers, onHandleFailure }) => {
  const [reason, setReason] = useState("");

  return (
    <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
      <h2 className="text-lg font-semibold text-gray-900 mb-3">
        Quản lý luân chuyển thất bại
      </h2>
      <div className="space-y-3">
        {transfers.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-4">
            Không có luân chuyển thất bại.
          </p>
        ) : (
          transfers.map((transfer) => (
            <div
              key={transfer.id}
              className="p-3 bg-red-50 border border-red-200 rounded-md"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-medium text-gray-900 text-sm">
                    {transfer.id}
                  </div>
                  <div className="text-sm text-gray-600">
                    Từ {transfer.fromWarehouse} → {transfer.toWarehouse}
                  </div>
                  {transfer.reason && (
                    <div className="text-xs text-red-700 mt-1">
                      Lý do: {transfer.reason}
                    </div>
                  )}
                </div>
                <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
              </div>
              <div className="flex gap-2">
                <input
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Nhập lý do mới (ví dụ: Hỏng hóc, chậm trễ)"
                  className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
                />
                <button
                  onClick={() => {
                    onHandleFailure(transfer.id, reason);
                    setReason("");
                  }}
                  className="px-3 py-1 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                >
                  Ghi nhận lại
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// TAB 5: STATS
const StatsReport = ({ stats, warehouses }) => (
  <>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
      <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4 text-center">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Tỷ lệ thành công
        </h3>
        <CheckCircleIcon className="h-8 w-8 text-green-600 mx-auto mb-2" />
        <p className="text-2xl font-bold text-gray-900">{stats.successRate}%</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4 text-center">
        <h3 className="text-sm font-medium text-gray-700 mb-2">Thời gian TB</h3>
        <ClockIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
        <p className="text-2xl font-bold text-gray-900">{stats.avgTime} ngày</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4 text-center">
        <h3 className="text-sm font-medium text-gray-700 mb-2">
          Tổng luân chuyển
        </h3>
        <TruckIcon className="h-8 w-8 text-blue-600 mx-auto mb-2" />
        <p className="text-2xl font-bold text-gray-900">
          {stats.totalTransfers}
        </p>
      </div>
    </div>
    <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">
        Hiệu suất theo kho
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="font-medium text-gray-900 mb-2 text-sm">
            Kho nguồn (Top)
          </h4>
          {warehouses.slice(0, 2).map((w) => (
            <div
              key={w.id}
              className="flex justify-between py-1 border-b border-gray-100 last:border-b-0 text-sm"
            >
              <span className="text-gray-600">{w.name}</span>
              <span className="font-medium text-green-600">
                {Math.floor(Math.random() * 10 + 90)}%
              </span>
            </div>
          ))}
        </div>
        <div>
          <h4 className="font-medium text-gray-900 mb-2 text-sm">
            Kho đích (Top)
          </h4>
          {warehouses.slice(0, 2).map((w) => (
            <div
              key={w.id}
              className="flex justify-between py-1 border-b border-gray-100 last:border-b-0 text-sm"
            >
              <span className="text-gray-600">{w.name}</span>
              <span className="font-medium text-green-600">
                {Math.floor(Math.random() * 10 + 92)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </>
);

export default TransferOrderPage;
