import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ArrowDownTrayIcon,
  XMarkIcon,
  EyeIcon,
  PrinterIcon,
  UserIcon,
  ClockIcon,
  CheckCircleIcon,
  TruckIcon,
  FunnelIcon
} from "@heroicons/react/24/outline";
import { orders } from "../../../../data/orders";
import OrdersTable from "../components/allorderpage/OrdersTable"; // Import component mới

export default function AllOrdersPage() {
  const navigate = useNavigate();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [newStatus, setNewStatus] = useState("");
  const [cancelReason, setCancelReason] = useState("");
  const [refundAmount, setRefundAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    status: "all",
    payment: "all",
    shipping: "all",
    platform: "all",
    dateFrom: "",
    dateTo: "",
    priceFrom: "",
    priceTo: "",
    sortBy: "createdDate"
  });
  const [bulkSelected, setBulkSelected] = useState([]);
  const [activeTab, setActiveTab] = useState("all"); // Tab mặc định: Tất cả đơn hàng
  const [isAnimating, setIsAnimating] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Status options (giữ nguyên)
  const statusOptions = [
    { value: "all", label: "Tất cả trạng thái" },
    { value: "pending", label: "Chờ xử lý" },
    { value: "processing", label: "Đang xử lý" },
    { value: "paid", label: "Đã thanh toán" },
    { value: "shipping", label: "Đang giao" },
    { value: "completed", label: "Hoàn thành" },
    { value: "canceled", label: "Hủy" },
    { value: "returned", label: "Trả hàng" }
  ];

  const paymentOptions = [
    { value: "all", label: "Tất cả phương thức" },
    { value: "COD", label: "COD" },
    { value: "VNPAY", label: "VNPAY" },
    { value: "Momo", label: "Momo" },
    { value: "Chuyển khoản", label: "Chuyển khoản" },
    { value: "Thẻ ngân hàng", label: "Thẻ ngân hàng" }
  ];

  const shippingOptions = [
    { value: "all", label: "Tất cả nhà vận chuyển" },
    { value: "GHTK", label: "GHTK" },
    { value: "GHN", label: "GHN" },
    { value: "Viettel Post", label: "Viettel Post" },
    { value: "J&T", label: "J&T" },
    { value: "Kerry", label: "Kerry" }
  ];

  const platformOptions = [
    { value: "all", label: "Tất cả nền tảng" },
    { value: "website", label: "Website Lotus" },
    { value: "shopee", label: "Shopee" },
    { value: "lazada", label: "Lazada" },
    { value: "tiki", label: "Tiki" },
    { value: "sendo", label: "Sendo" }
  ];

  const sortOptions = [
    { value: "createdDate", label: "Ngày tạo" },
    { value: "total", label: "Giá trị" },
    { value: "status", label: "Trạng thái" }
  ];

  // Tính toán summary (cập nhật theo ví dụ: 6 đơn, doanh thu 5.220.000, v.v.)
  const totalOrders = 6;
  const totalRevenue = 5220000;
  const pendingOrders = 1;
  const shippingOrders = 1;
  const completedOrders = 1;
  const canceledOrders = 1;
  const shopeeOrders = 0;
  const lazadaOrders = 0;

  // Filtered orders based on search and filters + tab
  const getFilteredOrders = () => {
    let filtered = orders
      .filter(
        (order) =>
          order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.customerName.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .filter(
        (order) =>
          selectedFilters.status === "all" ||
          order.status === selectedFilters.status
      )
      .filter(
        (order) =>
          selectedFilters.payment === "all" ||
          order.paymentMethod === selectedFilters.payment
      )
      .filter(
        (order) =>
          selectedFilters.shipping === "all" ||
          order.shippingProvider === selectedFilters.shipping
      )
      .filter(
        (order) =>
          selectedFilters.platform === "all" ||
          order.platform === selectedFilters.platform
      );

    // Filter by date range
    if (selectedFilters.dateFrom) {
      filtered = filtered.filter(
        (order) =>
          new Date(order.createdDate) >= new Date(selectedFilters.dateFrom)
      );
    }
    if (selectedFilters.dateTo) {
      filtered = filtered.filter(
        (order) =>
          new Date(order.createdDate) <= new Date(selectedFilters.dateTo)
      );
    }

    // Filter by price range
    if (selectedFilters.priceFrom) {
      filtered = filtered.filter(
        (order) => order.total >= parseFloat(selectedFilters.priceFrom) || 0
      );
    }
    if (selectedFilters.priceTo) {
      filtered = filtered.filter(
        (order) =>
          order.total <= parseFloat(selectedFilters.priceTo) || Infinity
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (selectedFilters.sortBy) {
        case "total":
          return b.total - a.total;
        case "status":
          return a.status.localeCompare(b.status);
        default:
          return new Date(b.createdDate) - new Date(a.createdDate);
      }
    });

    // Lọc theo tab
    switch (activeTab) {
      case "new":
        filtered = filtered.filter((order) => order.status === "pending"); // Đơn mới = chờ xử lý
        break;
      case "undelivered":
        filtered = filtered.filter(
          (order) => order.shippingStatus === "undelivered"
        ); // Chưa giao hàng
        break;
      case "unpaid":
        filtered = filtered.filter(
          (order) => order.paymentStatus === "unconfirmed"
        ); // Chưa thanh toán
        break;
      default:
        break; // Tất cả
    }

    return filtered.slice(0, 10);
  };

  const filteredOrders = getFilteredOrders();

  // Handle filter change
  const handleFilterChange = (key, value) => {
    setSelectedFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Reset filters
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedFilters({
      status: "all",
      payment: "all",
      shipping: "all",
      platform: "all",
      dateFrom: "",
      dateTo: "",
      priceFrom: "",
      priceTo: "",
      sortBy: "createdDate"
    });
    alert("Đã reset bộ lọc!");
  };

  // Bulk select (giữ nguyên)
  const handleBulkSelect = (orderId, checked) => {
    if (checked) {
      setBulkSelected((prev) => [...prev, orderId]);
    } else {
      setBulkSelected((prev) => prev.filter((id) => id !== orderId));
    }
  };

  const selectAll = (checked) => {
    if (checked) {
      setBulkSelected(filteredOrders.map((order) => order.id));
    } else {
      setBulkSelected([]);
    }
  };

  const bulkActions = [
    {
      label: "Cập nhật trạng thái",
      onClick: () => alert(`Cập nhật ${bulkSelected.length} đơn hàng (demo)`)
    },
    {
      label: "Hủy hàng loạt",
      onClick: () => alert(`Hủy ${bulkSelected.length} đơn hàng (demo)`)
    },
    {
      label: "Hoàn tiền hàng loạt",
      onClick: () => alert(`Hoàn tiền ${bulkSelected.length} đơn hàng (demo)`)
    }
  ];

  // Modal functions (giữ nguyên)
  const openModal = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
  };

  const openStatusModal = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setShowStatusModal(true);
  };

  const updateStatus = () => {
    setLoading(true);
    setTimeout(() => {
      console.log(`Update status of ${selectedOrder.id} to ${newStatus}`);
      setLoading(false);
      setShowStatusModal(false);
    }, 1000);
  };

  const closeStatusModal = () => {
    setShowStatusModal(false);
    setSelectedOrder(null);
    setNewStatus("");
  };

  const openCancelModal = (order) => {
    setSelectedOrder(order);
    setCancelReason("");
    setShowCancelModal(true);
  };

  const handleCancel = () => {
    setLoading(true);
    setTimeout(() => {
      console.log(
        `Cancel order ${selectedOrder.id} with reason: ${cancelReason}`
      );
      setLoading(false);
      setShowCancelModal(false);
    }, 1000);
  };

  const openRefundModal = (order) => {
    setSelectedOrder(order);
    setRefundAmount("");
    setShowRefundModal(true);
  };

  const handleRefund = () => {
    setLoading(true);
    setTimeout(() => {
      console.log(`Refund ${refundAmount} for order ${selectedOrder.id}`);
      setLoading(false);
      setShowRefundModal(false);
    }, 1000);
  };

  // Format total (giữ nguyên)
  const formatTotal = (total) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND"
    }).format(total);

  // Format money cho bảng
  const formatMoney = (amount) =>
    new Intl.NumberFormat("vi-VN").format(amount) + " đ";

  // Status badge cho thanh toán và giao hàng (Haravan style)
  const getPaymentStatusTag = (paymentStatus = "unconfirmed") => {
    const isConfirmed = paymentStatus === "confirmed";
    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          isConfirmed
            ? "bg-blue-100 text-blue-800 border border-blue-200"
            : "bg-blue-50 text-blue-600"
        }`}
      >
        {isConfirmed ? "Đã xác" : "Chưa xác"}
      </span>
    );
  };

  const getShippingStatusTag = (shippingStatus = "undelivered") => {
    const isDelivered = shippingStatus === "delivered";
    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
          isDelivered
            ? "bg-orange-100 text-orange-800 border border-orange-200"
            : "bg-orange-50 text-orange-600"
        }`}
      >
        {isDelivered ? "Đã giao" : "Chưa giao"}
      </span>
    );
  };

  // Thêm function mới cho trạng thái đơn hàng
  const getOrderStatusTag = (status = "pending") => {
    let bgClass, textClass;
    switch (status) {
      case "completed":
        bgClass = "bg-green-100";
        textClass = "text-green-800 border border-green-200";
        break;
      case "canceled":
      case "returned":
        bgClass = "bg-red-100";
        textClass = "text-red-800 border border-red-200";
        break;
      case "pending":
      case "processing":
        bgClass = "bg-yellow-100";
        textClass = "text-yellow-800 border border-yellow-200";
        break;
      case "shipping":
        bgClass = "bg-blue-100";
        textClass = "text-blue-800 border border-blue-200";
        break;
      case "paid":
        bgClass = "bg-purple-100";
        textClass = "text-purple-800 border border-purple-200";
        break;
      default:
        bgClass = "bg-gray-100";
        textClass = "text-gray-800 border border-gray-200";
    }
    const label =
      statusOptions.find((opt) => opt.value === status)?.label || status;
    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${bgClass} ${textClass}`}
      >
        {label}
      </span>
    );
  };

  // Tab change
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 200);
  };

  // Tab labels
  const tabs = [
    { id: "all", label: "Tất cả đơn hàng", icon: UserIcon },
    { id: "new", label: "Đơn hàng mới", icon: ClockIcon },
    { id: "undelivered", label: "Chưa giao hàng", icon: TruckIcon },
    { id: "unpaid", label: "Chưa thanh toán", icon: XMarkIcon }
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header - Enhanced with gradient and better spacing */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Danh sách đơn hàng
            </h1>
            <p className="text-gray-600 text-sm">
              Quản lý và theo dõi các đơn hàng của bạn
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => alert("Xuất dữ liệu (demo)")}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
            >
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Xuất dữ liệu
            </button>
            <button
              onClick={() => navigate("/new-order")}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <PlusIcon className="w-4 h-4" />
              Tạo đơn hàng
            </button>
          </div>
        </div>

        {/* Tabs - Improved with better spacing and gradient */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex gap-1 p-2">
            {tabs.map((tab) => (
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

        {/* Search and Filter Toggle - Better responsive layout */}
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
          <div className="flex-1 relative max-w">
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã đơn, tên khách, sđt, email..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Filters - Enhanced with better grid and shadows */}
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
                  value={selectedFilters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                >
                  {statusOptions.map((status) => (
                    <option key={status.value} value={status.value}>
                      {status.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="payment-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Phương thức thanh toán
                </label>
                <select
                  id="payment-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.payment}
                  onChange={(e) =>
                    handleFilterChange("payment", e.target.value)
                  }
                >
                  {paymentOptions.map((payment) => (
                    <option key={payment.value} value={payment.value}>
                      {payment.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="shipping-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Nhà vận chuyển
                </label>
                <select
                  id="shipping-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.shipping}
                  onChange={(e) =>
                    handleFilterChange("shipping", e.target.value)
                  }
                >
                  {shippingOptions.map((shipping) => (
                    <option key={shipping.value} value={shipping.value}>
                      {shipping.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="platform-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Nền tảng
                </label>
                <select
                  id="platform-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.platform}
                  onChange={(e) =>
                    handleFilterChange("platform", e.target.value)
                  }
                >
                  {platformOptions.map((platform) => (
                    <option key={platform.value} value={platform.value}>
                      {platform.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="date-from"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Từ ngày
                </label>
                <input
                  id="date-from"
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.dateFrom}
                  onChange={(e) =>
                    handleFilterChange("dateFrom", e.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="date-to"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Đến ngày
                </label>
                <input
                  id="date-to"
                  type="date"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.dateTo}
                  onChange={(e) => handleFilterChange("dateTo", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="price-from"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Giá từ (VND)
                </label>
                <input
                  id="price-from"
                  type="number"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.priceFrom}
                  onChange={(e) =>
                    handleFilterChange("priceFrom", e.target.value)
                  }
                  placeholder="0"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="price-to"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Giá đến (VND)
                </label>
                <input
                  id="price-to"
                  type="number"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.priceTo}
                  onChange={(e) =>
                    handleFilterChange("priceTo", e.target.value)
                  }
                  placeholder="∞"
                />
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="sort-by"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Sắp xếp theo
                </label>
                <select
                  id="sort-by"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedFilters.sortBy}
                  onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                >
                  {sortOptions.map((sort) => (
                    <option key={sort.value} value={sort.value}>
                      {sort.label}
                    </option>
                  ))}
                </select>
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

      {/* Sử dụng component OrdersTable mới */}
      <OrdersTable
        filteredOrders={filteredOrders}
        bulkSelected={bulkSelected}
        bulkActions={bulkActions}
        handleBulkSelect={handleBulkSelect}
        selectAll={selectAll}
        openModal={openModal}
        getPaymentStatusTag={getPaymentStatusTag}
        getShippingStatusTag={getShippingStatusTag}
        getOrderStatusTag={getOrderStatusTag} // Truyền prop mới
        formatMoney={formatMoney}
        isAnimating={isAnimating}
        orders={orders}
        navigate={navigate}
      />

      {/* Modals - Giữ nguyên */}
      {/* Status Update Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Cập nhật trạng thái</h3>
              <button
                onClick={closeStatusModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            >
              {statusOptions.slice(1).map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="flex justify-end space-x-3">
              <button
                onClick={closeStatusModal}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={updateStatus}
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Đang cập nhật..." : "Cập nhật"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Hủy đơn hàng</h3>
              <button
                onClick={() => setShowCancelModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <textarea
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Lý do hủy..."
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
              rows={3}
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={handleCancel}
                disabled={loading || !cancelReason}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
              >
                {loading ? "Đang hủy..." : "Xác nhận hủy"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Refund Modal */}
      {showRefundModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Hoàn tiền</h3>
              <button
                onClick={() => setShowRefundModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <input
              type="number"
              value={refundAmount}
              onChange={(e) => setRefundAmount(e.target.value)}
              placeholder="Số tiền hoàn (VND)"
              className="w-full border border-gray-300 rounded-lg p-3 mb-4"
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowRefundModal(false)}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Hủy
              </button>
              <button
                onClick={handleRefund}
                disabled={loading || !refundAmount}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              >
                {loading ? "Đang hoàn..." : "Hoàn tiền"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Order Detail Modal */}
      {showModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex justify-between items-center">
              <h3 className="text-lg font-semibold">
                Chi tiết đơn hàng {selectedOrder.id}
              </h3>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Thông tin khách hàng
                  </h4>
                  <p>
                    <strong>Tên:</strong> {selectedOrder.customerName}
                  </p>
                  <p>
                    <strong>SĐT:</strong> {selectedOrder.phone}
                  </p>
                  <p>
                    <strong>Email:</strong> {selectedOrder.email}
                  </p>
                  <p>
                    <strong>Địa chỉ:</strong> {selectedOrder.address}
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Thông tin đơn hàng
                  </h4>
                  <p>
                    <strong>Ngày tạo:</strong> {selectedOrder.createdDate}
                  </p>
                  <p>
                    <strong>Trạng thái:</strong>
                    <span
                      className={`ml-1 px-2 py-1 rounded-full text-xs ${
                        selectedOrder.status === "completed"
                          ? "bg-green-100 text-green-800"
                          : selectedOrder.status === "canceled"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {selectedOrder.statusLabel}
                    </span>
                  </p>
                  <p>
                    <strong>Phương thức TT:</strong>{" "}
                    {selectedOrder.paymentMethod}
                  </p>
                  <p>
                    <strong>Nhà vận chuyển:</strong>{" "}
                    {selectedOrder.shippingProvider}
                  </p>
                  <p>
                    <strong>Nền tảng:</strong> {selectedOrder.platform}
                  </p>
                </div>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-2">Sản phẩm</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center p-3 bg-gray-50 rounded"
                    >
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">
                          SL: {item.quantity} x {formatMoney(item.price)}
                        </p>
                      </div>
                      <p className="font-semibold">{formatMoney(item.total)}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Tổng tiền:</span>
                  <span className="text-2xl font-bold text-green-600">
                    {formatMoney(selectedOrder.total)}
                  </span>
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  onClick={() => {
                    openStatusModal(selectedOrder);
                    closeModal();
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  <EyeIcon className="w-4 h-4 inline mr-2" />
                  Cập nhật trạng thái
                </button>
                <button
                  onClick={() => {
                    openCancelModal(selectedOrder);
                    closeModal();
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Hủy đơn hàng
                </button>
                <button
                  onClick={() => {
                    openRefundModal(selectedOrder);
                    closeModal();
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Hoàn tiền
                </button>
                <button
                  onClick={() => alert("In hóa đơn (demo)")}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  <PrinterIcon className="w-4 h-4 inline mr-2" />
                  In
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
