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
  BellIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

// Import components
import OrdersList from "../components/dispatch/OrdersList";
import AssignDelivery from "../components/dispatch/AssignDelivery";
import TrackingTimeline from "../components/dispatch/TrackingTimeline";
import FailureManagement from "../components/dispatch/FailureManagement";
import StatsReport from "../components/dispatch/StatsReport";
import AdvancedFeatures from "../components/dispatch/AdvancedFeatures";

const DispatchPage = () => {
  const [activeTab, setActiveTab] = useState("orders");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("pending");
  const [drivers, setDrivers] = useState([]);
  const [carriers, setCarriers] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [stats, setStats] = useState({
    successRate: 92,
    avgTime: 4.5,
    avgCost: 35000
  });
  const [isAnimating, setIsAnimating] = useState(false);

  // MOCK DATA
  const mockCarriers = [
    { id: 1, name: "GHN", methods: ["Nhanh", "Tiết kiệm", "Hẹn giờ"] },
    { id: 2, name: "GHTK", methods: ["Nhanh", "Tiết kiệm"] },
    { id: 3, name: "Viettel Post", methods: ["Nhanh", "Tiết kiệm", "Hẹn giờ"] },
    { id: 4, name: "J&T", methods: ["Nhanh"] }
  ];

  const mockOrders = [
    {
      id: "DH001",
      customerName: "Nguyễn Văn A",
      address: "123 Đường ABC, Q1, TP.HCM",
      status: "pending",
      expectedDelivery: "2025-10-03",
      createdAt: "2025-10-02T10:00:00"
    },
    {
      id: "DH002",
      customerName: "Trần Thị B",
      address: "456 Đường XYZ, Q2, TP.HCM",
      status: "in-progress",
      expectedDelivery: "2025-10-03",
      assignedAt: "2025-10-02T11:00:00"
    },
    {
      id: "DH003",
      customerName: "Lê Văn C",
      address: "789 Đường DEF, Q3, TP.HCM",
      status: "completed",
      expectedDelivery: "2025-10-02",
      deliveredAt: "2025-10-02T15:00:00"
    },
    {
      id: "DH004",
      customerName: "Phạm Thị D",
      address: "101 Đường GHI, Q4, TP.HCM",
      status: "failed",
      expectedDelivery: "2025-10-03",
      failedAt: "2025-10-02T14:00:00"
    }
  ];

  const mockDrivers = [
    { id: 1, name: "Tài xế Nam" },
    { id: 2, name: "Tài xế Lan" }
  ];

  // LOAD MOCK
  useEffect(() => {
    setTimeout(() => {
      setOrders(mockOrders);
      setDrivers(mockDrivers);
      setCarriers(mockCarriers);
      setLoading(false);
    }, 1000);
  }, []);

  // FILTER LOCAL
  const filteredOrders = orders.filter((order) => {
    const matchesStatus = order.status === filterStatus;
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.address.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // ACTIONS LOCAL
  const assignDelivery = (orderId, assignment) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              assignment,
              status: "in-progress",
              assignedAt: new Date().toISOString()
            }
          : order
      )
    );
    alert("Phân công thành công (Demo local).");
  };

  const updateStatus = (orderId, newStatus) => {
    const now = new Date().toISOString();
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: newStatus,
              ...(newStatus === "completed" ? { deliveredAt: now } : {})
            }
          : order
      )
    );
    alert(`Cập nhật trạng thái: ${newStatus} (Demo local).`);
  };

  const handleFailure = (orderId, reason) => {
    if (!reason.trim()) return alert("Vui lòng nhập lý do.");
    const now = new Date().toISOString();
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? { ...order, status: "failed", failureReason: reason, failedAt: now }
          : order
      )
    );
    alert("Xử lý thất bại (Demo local).");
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
              Quản lý phân phối giao hàng
            </h2>
            <p className="text-sm text-gray-500">
              Theo dõi và quản lý quy trình giao hàng từ tiếp nhận đến hoàn
              thành.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <div className="flex gap-1 p-2">
              {[
                {
                  id: "orders",
                  label: "Danh sách đơn",
                  icon: MagnifyingGlassIcon
                },
                {
                  id: "assign",
                  label: "Phân công",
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
                  icon: ExclamationTriangleIcon
                },
                { id: "stats", label: "Thống kê", icon: ChartBarIcon },
                { id: "advanced", label: "Nâng cao", icon: BellIcon }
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
            {activeTab === "orders" && (
              <OrdersList
                orders={filteredOrders}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                onUpdateStatus={updateStatus}
              />
            )}
            {activeTab === "assign" && (
              <AssignDelivery
                orders={filteredOrders.filter((o) => o.status === "pending")}
                carriers={carriers}
                drivers={drivers}
                onAssign={assignDelivery}
              />
            )}
            {activeTab === "tracking" && (
              <TrackingTimeline
                orders={orders}
                selectedOrder={selectedOrder}
                setSelectedOrder={setSelectedOrder}
                onUpdateStatus={updateStatus}
              />
            )}
            {activeTab === "failure" && (
              <FailureManagement
                orders={filteredOrders.filter((o) => o.status === "failed")}
                onHandleFailure={handleFailure}
              />
            )}
            {activeTab === "stats" && (
              <StatsReport
                stats={stats}
                carriers={carriers}
                drivers={drivers}
              />
            )}
            {activeTab === "advanced" && <AdvancedFeatures />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DispatchPage;
