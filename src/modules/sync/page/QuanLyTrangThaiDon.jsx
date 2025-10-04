import React, { useState, useEffect, useMemo } from "react";
import {
  MagnifyingGlassIcon as Search,
  FunnelIcon as Filter,
  ArrowDownTrayIcon as Download,
  EyeIcon,
  PencilIcon as Edit2,
  TrashIcon as Trash2,
  CheckCircleIcon,
  ClockIcon,
  TruckIcon,
  XMarkIcon,
  ExclamationTriangleIcon as AlertTriangle,
  ChartBarIcon as BarChart3,
  ArrowTrendingUpIcon as TrendingUp,
  ArchiveBoxIcon as Package,
  ShoppingBagIcon,
  BuildingStorefrontIcon as Store,
  ChevronRightIcon
} from "@heroicons/react/24/outline";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line
} from "recharts";

const QuanLyTrangThaiDon = () => {
  const [orders, setOrders] = useState([
    {
      id: 1,
      kenh: "Shopee",
      trangThai: "Chờ xử lý",
      ngay: "2025-10-03",
      customer: "Nguyễn Văn A",
      total: 1500000,
      products: 3
    },
    {
      id: 2,
      kenh: "Lazada",
      trangThai: "Đang giao",
      ngay: "2025-10-02",
      customer: "Trần Thị B",
      total: 2200000,
      products: 5
    },
    {
      id: 3,
      kenh: "Facebook",
      trangThai: "Hoàn thành",
      ngay: "2025-10-01",
      customer: "Lê Văn C",
      total: 800000,
      products: 2
    },
    {
      id: 4,
      kenh: "Tiki",
      trangThai: "Chờ xử lý",
      ngay: "2025-10-03",
      customer: "Phạm Thị D",
      total: 1200000,
      products: 4
    },
    {
      id: 5,
      kenh: "Shopee",
      trangThai: "Hủy",
      ngay: "2025-10-03",
      customer: "Hoàng Văn E",
      total: 900000,
      products: 1
    },
    {
      id: 6,
      kenh: "Lazada",
      trangThai: "Hoàn thành",
      ngay: "2025-10-02",
      customer: "Vũ Thị F",
      total: 1800000,
      products: 6
    },
    {
      id: 7,
      kenh: "Tiki",
      trangThai: "Đang giao",
      ngay: "2025-10-01",
      customer: "Đặng Văn G",
      total: 2500000,
      products: 8
    },
    {
      id: 8,
      kenh: "Facebook",
      trangThai: "Chờ xử lý",
      ngay: "2025-10-03",
      customer: "Mai Thị H",
      total: 650000,
      products: 2
    },
    {
      id: 9,
      kenh: "Shopee",
      trangThai: "Đang giao",
      ngay: "2025-10-02",
      customer: "Trương Văn I",
      total: 1750000,
      products: 5
    },
    {
      id: 10,
      kenh: "Tiki",
      trangThai: "Hoàn thành",
      ngay: "2025-10-01",
      customer: "Bùi Thị K",
      total: 3200000,
      products: 10
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterKenh, setFilterKenh] = useState("Tất cả");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isChannelDetailOpen, setIsChannelDetailOpen] = useState(false);
  const [selectedChannel, setSelectedChannel] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");
  const [currentOrderId, setCurrentOrderId] = useState(null);
  const [actionType, setActionType] = useState("");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [viewMode, setViewMode] = useState("table"); // table or grid

  const allChannels = ["Tất cả", "Shopee", "Lazada", "Facebook", "Tiki"];
  const statusOptions = ["Chờ xử lý", "Đang giao", "Hoàn thành", "Hủy"];
  const allStatus = ["Tất cả", ...statusOptions];

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const channelStats = useMemo(() => {
    const stats = {};
    orders.forEach((order) => {
      if (!stats[order.kenh]) {
        stats[order.kenh] = {
          count: 0,
          totalValue: 0,
          statusBreakdown: {
            "Chờ xử lý": 0,
            "Đang giao": 0,
            "Hoàn thành": 0,
            Hủy: 0
          }
        };
      }
      stats[order.kenh].count += 1;
      stats[order.kenh].totalValue += order.total;
      stats[order.kenh].statusBreakdown[order.trangThai] += 1;
    });
    return stats;
  }, [orders]);

  const statusStats = useMemo(() => {
    const stats = {};
    orders.forEach((order) => {
      if (!stats[order.trangThai]) {
        stats[order.trangThai] = { count: 0, value: 0 };
      }
      stats[order.trangThai].count += 1;
      stats[order.trangThai].value += order.total;
    });
    return stats;
  }, [orders]);

  const filteredOrders = orders
    .filter(
      (order) =>
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.id.toString().includes(searchTerm)
    )
    .filter((order) => filterKenh === "Tất cả" || order.kenh === filterKenh)
    .filter(
      (order) => filterStatus === "Tất cả" || order.trangThai === filterStatus
    )
    .sort((a, b) => new Date(b.ngay) - new Date(a.ngay));

  const pieData = Object.keys(channelStats).map((channel) => ({
    name: channel,
    value: channelStats[channel].count
  }));

  const channelColors = {
    Shopee: "#10b981",
    Lazada: "#3b82f6",
    Facebook: "#8b5cf6",
    Tiki: "#f59e0b"
  };

  const toggleSelection = (orderId) => {
    setSelectedOrders((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  const selectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(filteredOrders.map((order) => order.id));
    }
  };

  const openUpdateModal = (orderId = null, type = "single") => {
    setActionType(type);
    setCurrentOrderId(orderId);
    setSelectedStatus("");
    setIsUpdateModalOpen(true);
  };

  const handleUpdate = async () => {
    if (!selectedStatus) {
      showNotification("Vui lòng chọn trạng thái mới!", "error");
      return;
    }

    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (actionType === "bulk") {
      setOrders(
        orders.map((order) =>
          selectedOrders.includes(order.id)
            ? { ...order, trangThai: selectedStatus }
            : order
        )
      );
      showNotification(
        `Đã cập nhật ${selectedOrders.length} đơn hàng!`,
        "success"
      );
      setSelectedOrders([]);
    } else {
      setOrders(
        orders.map((order) =>
          order.id === currentOrderId
            ? { ...order, trangThai: selectedStatus }
            : order
        )
      );
      showNotification(`Đã cập nhật đơn #${currentOrderId}!`, "success");
    }

    setIsUpdateModalOpen(false);
    setLoading(false);
  };

  const openDeleteModal = (orderId) => {
    setCurrentOrderId(orderId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    setOrders(orders.filter((order) => order.id !== currentOrderId));
    setIsDeleteModalOpen(false);
    showNotification("Đã xóa đơn hàng!", "success");
  };

  const openChannelDetail = (channel) => {
    setSelectedChannel(channel);
    setIsChannelDetailOpen(true);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Chờ xử lý":
        return "bg-yellow-50 text-yellow-700 border border-yellow-200";
      case "Đang giao":
        return "bg-blue-50 text-blue-700 border border-blue-200";
      case "Hoàn thành":
        return "bg-green-50 text-green-700 border border-green-200";
      case "Hủy":
        return "bg-red-50 text-red-700 border border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Chờ xử lý":
        return ClockIcon;
      case "Đang giao":
        return TruckIcon;
      case "Hoàn thành":
        return CheckCircleIcon;
      case "Hủy":
        return XMarkIcon;
      default:
        return ClockIcon;
    }
  };

  const StatusBadge = ({ status }) => {
    const Icon = getStatusIcon(status);
    const colorClass = getStatusColor(status);
    return (
      <span
        className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full border ${colorClass}`}
      >
        <Icon className="w-3 h-3 mr-1" />
        {status}
      </span>
    );
  };

  const getChannelBadge = (kenh) => {
    const configs = {
      Shopee: {
        icon: ShoppingBagIcon,
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200"
      },
      Lazada: {
        icon: Store,
        bg: "bg-blue-50",
        text: "text-blue-700",
        border: "border-blue-200"
      },
      Facebook: {
        icon: ShoppingBagIcon,
        bg: "bg-indigo-50",
        text: "text-indigo-700",
        border: "border-indigo-200"
      },
      Tiki: {
        icon: Package,
        bg: "bg-orange-50",
        text: "text-orange-700",
        border: "border-orange-200"
      }
    };
    const config = configs[kenh] || {
      icon: ShoppingBagIcon,
      bg: "bg-gray-50",
      text: "text-gray-700",
      border: "border-gray-200"
    };
    const Icon = config.icon;

    return (
      <span
        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${config.bg} ${config.text} ${config.border}`}
      >
        <Icon className="w-3 h-3 mr-1" />
        {kenh}
      </span>
    );
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {notification && (
        <div
          className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-xl flex items-center gap-3 ${
            notification.type === "success"
              ? "bg-green-500"
              : notification.type === "error"
              ? "bg-red-500"
              : "bg-blue-500"
          } text-white`}
        >
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Quản Lý Trạng Thái Đơn Hàng
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Cập nhật và theo dõi trạng thái đơn hàng từ các kênh đa kênh
            </p>
          </div>
          <div className="flex gap-3">
            {selectedOrders.length > 0 && (
              <button
                onClick={() => openUpdateModal(null, "bulk")}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm font-medium"
              >
                <Edit2 className="w-4 h-4" />
                Cập nhật {selectedOrders.length} đơn
              </button>
            )}
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors shadow-sm">
              <Download className="w-4 h-4" />
              Xuất Excel
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statusOptions.map((status, index) => {
            const stat = statusStats[status] || { count: 0, value: 0 };
            const Icon = getStatusIcon(status);
            const colorClass = getStatusColor(status).split(" ")[0];

            return (
              <div
                key={status}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">
                      {status}
                    </p>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {stat.count}
                    </h3>
                  </div>
                  <div className={`${colorClass} p-3 rounded-lg`}>
                    <Icon className="w-6 h-6 text-current" />
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  {(stat.value / 1000000).toFixed(1)}M VNĐ
                </p>
              </div>
            );
          })}
        </div>

        {/* Channel Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-gray-500" />
              Phân Tích Theo Kênh
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(channelStats).map(([channel, stats]) => (
                <div
                  key={channel}
                  onClick={() => openChannelDetail(channel)}
                  className="p-4 bg-gray-50 rounded-lg hover:shadow-md transition-all cursor-pointer group border border-gray-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-900">{channel}</h3>
                    <ChevronRightIcon className="w-4 h-4 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">
                    {stats.count}
                  </p>
                  <p className="text-xs text-gray-600">đơn hàng</p>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <p className="text-xs text-gray-500">Tổng giá trị</p>
                    <p className="font-semibold text-gray-900">
                      {(stats.totalValue / 1000000).toFixed(1)}M
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Phân Bổ Kênh
            </h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={channelColors[entry.name] || "#gray"}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm theo ID hoặc khách hàng..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 w-full"
              />
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={filterKenh}
                  onChange={(e) => setFilterKenh(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  {allChannels.map((kenh) => (
                    <option key={kenh} value={kenh}>
                      {kenh}
                    </option>
                  ))}
                </select>
              </div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
              >
                {allStatus.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <button
                onClick={() =>
                  setViewMode(viewMode === "table" ? "grid" : "table")
                }
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {viewMode === "table" ? "Lưới" : "Bảng"}
              </button>
            </div>
          </div>
        </div>

        {/* Orders Table/Grid */}
        {viewMode === "table" ? (
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left">
                      <input
                        type="checkbox"
                        checked={
                          selectedOrders.length === filteredOrders.length &&
                          filteredOrders.length > 0
                        }
                        onChange={selectAll}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Khách hàng
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kênh
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Ngày
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Giá trị
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Hành động
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <input
                          type="checkbox"
                          checked={selectedOrders.includes(order.id)}
                          onChange={() => toggleSelection(order.id)}
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        #{order.id}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {order.customer}
                      </td>
                      <td className="px-6 py-4">
                        {getChannelBadge(order.kenh)}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={order.trangThai} />
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {order.ngay}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        {order.total.toLocaleString()} VNĐ
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openUpdateModal(order.id, "single")}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Cập nhật"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => openDeleteModal(order.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Xóa"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredOrders.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                <Package className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>Không tìm thấy đơn hàng nào</p>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-bold text-gray-900">
                    #{order.id}
                  </span>
                  <input
                    type="checkbox"
                    checked={selectedOrders.includes(order.id)}
                    onChange={() => toggleSelection(order.id)}
                    className="rounded border-gray-300 text-indigo-600"
                  />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {order.customer}
                </h3>
                <div className="space-y-2 mb-4">
                  {getChannelBadge(order.kenh)}
                  <StatusBadge status={order.trangThai} />
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-gray-500">{order.ngay}</span>
                  <span className="text-lg font-bold text-gray-900">
                    {(order.total / 1000).toFixed(0)}K
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openUpdateModal(order.id, "single")}
                    className="flex-1 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    Cập nhật
                  </button>
                  <button
                    onClick={() => openDeleteModal(order.id)}
                    className="px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Update Modal */}
        {isUpdateModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {actionType === "bulk"
                  ? `Cập nhật ${selectedOrders.length} đơn hàng`
                  : `Cập nhật đơn #${currentOrderId}`}
              </h3>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Trạng thái mới
                </label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="">Chọn trạng thái</option>
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsUpdateModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={handleUpdate}
                  disabled={loading || !selectedStatus}
                  className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                >
                  {loading ? "Đang xử lý..." : "Cập nhật"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Modal */}
        {isDeleteModalOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-md w-full p-6">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-red-50 rounded-full">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
                Xóa đơn hàng #{currentOrderId}?
              </h3>
              <p className="text-sm text-gray-600 text-center mb-6">
                Hành động này không thể hoàn tác. Đơn hàng sẽ bị xóa vĩnh viễn.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setIsDeleteModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                  Xác nhận xóa
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Channel Detail Modal */}
        {isChannelDetailOpen && selectedChannel && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Store className="w-5 h-5 text-indigo-600" />
                    Chi Tiết Kênh: {selectedChannel}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Phân tích chi tiết đơn hàng từ kênh {selectedChannel}
                  </p>
                </div>
                <button
                  onClick={() => setIsChannelDetailOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <XMarkIcon className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <div className="p-6">
                {/* Channel Stats Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-3 bg-indigo-600 rounded-lg">
                        <Package className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Tổng đơn hàng</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {channelStats[selectedChannel].count}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-3 bg-green-600 rounded-lg">
                        <TrendingUp className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Tổng doanh thu</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {(
                            channelStats[selectedChannel].totalValue / 1000000
                          ).toFixed(1)}
                          M
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-3 bg-orange-600 rounded-lg">
                        <ShoppingBagIcon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Giá trị TB</p>
                        <p className="text-3xl font-bold text-gray-900">
                          {(
                            channelStats[selectedChannel].totalValue /
                            channelStats[selectedChannel].count /
                            1000
                          ).toFixed(0)}
                          K
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Breakdown */}
                <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 shadow-sm">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-gray-500" />
                    Phân Tích Trạng Thái
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    {statusOptions.map((status) => {
                      const count =
                        channelStats[selectedChannel].statusBreakdown[status] ||
                        0;
                      const percentage = (
                        (count / channelStats[selectedChannel].count) *
                        100
                      ).toFixed(1);

                      return (
                        <div
                          key={status}
                          className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200"
                        >
                          <p className="text-sm text-gray-600 mb-2">{status}</p>
                          <p className="text-2xl font-bold text-gray-900 mb-1">
                            {count}
                          </p>
                          <p className="text-xs text-gray-500">{percentage}%</p>
                          <div className="mt-2 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-indigo-600 h-2 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart
                      data={statusOptions.map((status) => ({
                        status,
                        count:
                          channelStats[selectedChannel].statusBreakdown[
                            status
                          ] || 0
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="status" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <Tooltip />
                      <Bar
                        dataKey="count"
                        fill="#8b5cf6"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                {/* Orders List for This Channel */}
                <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-gray-500" />
                    Danh Sách Đơn Hàng (
                    {orders.filter((o) => o.kenh === selectedChannel).length})
                  </h4>
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {orders
                      .filter((order) => order.kenh === selectedChannel)
                      .map((order) => (
                        <div
                          key={order.id}
                          className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:shadow-md transition-all border border-gray-200"
                        >
                          <div className="flex items-center gap-4 flex-1">
                            <div className="w-12 h-12 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold">
                              #{order.id}
                            </div>
                            <div className="flex-1">
                              <h5 className="font-semibold text-gray-900">
                                {order.customer}
                              </h5>
                              <div className="flex items-center gap-2 mt-1">
                                <StatusBadge status={order.trangThai} />
                                <span className="text-xs text-gray-500">
                                  {order.ngay}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-gray-900">
                              {order.total.toLocaleString()} VNĐ
                            </p>
                            <p className="text-xs text-gray-500">
                              {order.products} sản phẩm
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Performance Insights */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-blue-600 rounded-lg">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-1">
                          Hiệu Suất Cao
                        </h5>
                        <p className="text-sm text-gray-600">
                          Kênh {selectedChannel} có tỷ lệ hoàn thành đơn hàng
                          tốt với{" "}
                          {(
                            (channelStats[selectedChannel].statusBreakdown[
                              "Hoàn thành"
                            ] /
                              channelStats[selectedChannel].count) *
                            100
                          ).toFixed(0)}
                          % đơn thành công
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-green-600 rounded-lg">
                        <CheckCircleIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h5 className="font-semibold text-gray-900 mb-1">
                          Đề Xuất
                        </h5>
                        <p className="text-sm text-gray-600">
                          Tập trung xử lý{" "}
                          {
                            channelStats[selectedChannel].statusBreakdown[
                              "Chờ xử lý"
                            ]
                          }{" "}
                          đơn đang chờ để tăng tỷ lệ giao hàng thành công
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => {
                      const channelOrders = orders
                        .filter((o) => o.kenh === selectedChannel)
                        .map((o) => o.id);
                      setSelectedOrders(channelOrders);
                      setIsChannelDetailOpen(false);
                      openUpdateModal(null, "bulk");
                    }}
                    className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm flex items-center justify-center gap-2 font-medium"
                  >
                    <Edit2 className="w-4 h-4" />
                    Cập Nhật Tất Cả Đơn
                  </button>
                  <button
                    onClick={() => {
                      setFilterKenh(selectedChannel);
                      setIsChannelDetailOpen(false);
                    }}
                    className="flex-1 px-4 py-2 bg-white border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors shadow-sm flex items-center justify-center gap-2 font-medium"
                  >
                    <Filter className="w-4 h-4" />
                    Lọc Theo Kênh
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuanLyTrangThaiDon;
