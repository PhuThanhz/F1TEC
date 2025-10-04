import React, { useState, useMemo } from "react";
import {
  PlusIcon,
  ArrowLeftIcon,
  MagnifyingGlassIcon,
  BuildingOfficeIcon,
  CurrencyDollarIcon,
  ClipboardDocumentCheckIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  PrinterIcon,
  CheckIcon,
  XMarkIcon,
  ClockIcon,
  TruckIcon,
  DocumentIcon,
  ExclamationTriangleIcon,
  MapPinIcon
} from "@heroicons/react/24/outline";

/** =========================
 *  MOCK DATA (vận chuyển)
 *  ========================= */
const CARRIERS = ["GHTK", "GHN", "Viettel Post", "J&T", "Kerry"];
const SERVICES = ["Tiết kiệm", "Nhanh"];

const mockShippingOrders = [
  {
    id: "PKG001",
    orderId: "ORD123",
    customer: "Nguyễn Văn A",
    products: "Serum Sakura x2, Collagen Nhật x1",
    shop: "Lotus Sữa & Bé",
    address: "12 Lê Lợi, Quận 1, TP.HCM",
    itemsCount: 3,

    // Vận chuyển
    shippingStatus: "Chờ vận chuyển", // Chờ vận chuyển | Đã lấy hàng | Đang giao | Giao thành công | Giao thất bại | Hoàn hàng
    carrier: null,
    service: null,
    trackingNumber: null,
    shippingFee: null,

    // Nhật ký
    shippingHistory: [],
    note: ""
  },
  {
    id: "PKG002",
    orderId: "ORD124",
    customer: "Trần Thị B",
    products: "Khẩu trang 50 cái x1, Son môi đỏ x2",
    shop: "Lotus Hải Sản",
    address: "45 Trần Hưng Đạo, Quận 5, TP.HCM",
    itemsCount: 3,

    shippingStatus: "Đang giao",
    carrier: "GHTK",
    service: "Nhanh",
    trackingNumber: "GHTK-24872631",
    shippingFee: 30000,
    shippingHistory: [
      { time: "2025-10-02 08:40", status: "Đã lấy hàng" },
      { time: "2025-10-02 10:10", status: "Đang giao" }
    ],
    note: "Hàng dễ vỡ, đóng cẩn thận"
  },
  {
    id: "PKG003",
    orderId: "ORD125",
    customer: "Lê Văn C",
    products: "Rau củ tươi x5",
    shop: "Lotus Rau Củ",
    address: "78 Nguyễn Văn Cừ, Q.5, TP.HCM",
    itemsCount: 5,

    shippingStatus: "Giao thất bại",
    carrier: "GHN",
    service: "Tiết kiệm",
    trackingNumber: "GHN-57201394",
    shippingFee: 25000,
    shippingHistory: [
      { time: "2025-10-01 09:00", status: "Đã lấy hàng" },
      { time: "2025-10-01 13:00", status: "Đang giao" },
      {
        time: "2025-10-01 18:30",
        status: "Giao thất bại (khách không nghe máy)"
      }
    ],
    note: "Thiếu sản phẩm 1 túi salad"
  },
  {
    id: "PKG004",
    orderId: "ORD126",
    customer: "Phạm Thị D",
    products: "Thịt chế biến x4",
    shop: "Lotus Thịt Chế Biến",
    address: "10 Nguyễn Huệ, Quận 1, TP.HCM",
    itemsCount: 4,

    shippingStatus: "Chờ vận chuyển",
    carrier: null,
    service: null,
    trackingNumber: null,
    shippingFee: null,
    shippingHistory: [],
    note: "Hàng lạnh, cần túi giữ lạnh"
  },
  {
    id: "PKG005",
    orderId: "ORD127",
    customer: "Hoàng Văn E",
    products: "Sữa & Bé x3",
    shop: "Lotus Sữa & Bé",
    address: "22 Hoàng Văn Thụ, Phú Nhuận, TP.HCM",
    itemsCount: 3,

    shippingStatus: "Giao thành công",
    carrier: "Viettel Post",
    service: "Nhanh",
    trackingNumber: "VTP-91027466",
    shippingFee: 35000,
    shippingHistory: [
      { time: "2025-10-01 09:30", status: "Đã lấy hàng" },
      { time: "2025-10-01 15:00", status: "Đang giao" },
      { time: "2025-10-01 19:10", status: "Giao thành công" }
    ],
    note: "Hàng giá trị cao"
  }
];

/** =========================
 *  UTILS
 *  ========================= */
const formatPrice = (p) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    p || 0
  );

const genTrackingNumber = (carrier) => {
  const rand = Math.floor(10000000 + Math.random() * 90000000);
  const prefix =
    carrier === "GHTK"
      ? "GHTK"
      : carrier === "GHN"
      ? "GHN"
      : carrier === "Viettel Post"
      ? "VTP"
      : carrier === "J&T"
      ? "JNT"
      : "KERRY";
  return `${prefix}-${rand}`;
};

// Demo tính phí ship: base theo hãng + service
const getShippingFee = (carrier, service) => {
  const base =
    carrier === "GHTK"
      ? 25000
      : carrier === "GHN"
      ? 28000
      : carrier === "Viettel Post"
      ? 30000
      : carrier === "J&T"
      ? 27000
      : 32000;
  const svc = service === "Nhanh" ? 1.2 : 1.0;
  return Math.round(base * svc);
};

// Link tra cứu (mock)
const openTracking = (carrier, trackingNumber) => {
  const msg = `Tra cứu ${carrier} - Mã: ${trackingNumber}`;
  alert(msg);
};

/** =========================
 *  API MOCK (cho chức năng tạo vận đơn thực tế hơn)
 *  ========================= */
const mockApiCreateShipment = async (orderId, data) => {
  // Giả lập API call (thay bằng fetch thực tế đến backend)
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`API: Tạo vận đơn cho ${orderId}`, data);
      resolve({
        success: true,
        trackingNumber: genTrackingNumber(data.carrier),
        fee: data.fee,
        message: "Vận đơn tạo thành công"
      });
    }, 1000); // Delay giả lập
  });
};

/** =========================
 *  MODALS
 *  ========================= */
const DetailModal = ({ order, onClose }) => (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 max-w-2xl w-full max-h-[85vh] overflow-y-auto relative">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 p-1 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <XMarkIcon className="w-5 h-5" />
      </button>

      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Chi tiết vận chuyển {order.id}
        </h3>
        <p className="text-sm text-gray-500">Mã đơn: {order.orderId}</p>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Khách hàng
            </p>
            <p className="font-medium text-gray-900">{order.customer}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Địa chỉ
            </p>
            <p className="text-sm text-gray-700">{order.address}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Sản phẩm
            </p>
            <p className="text-sm text-gray-700">{order.products}</p>
            <p className="text-xs text-gray-500">SL: {order.itemsCount}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Shop
            </p>
            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs font-medium">
              {order.shop}
            </span>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Hãng vận chuyển
            </p>
            <p className="font-medium text-gray-900">{order.carrier || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Dịch vụ
            </p>
            <p className="font-medium text-gray-900">{order.service || "-"}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Mã vận đơn
            </p>
            <p className="font-medium text-gray-900">
              {order.trackingNumber || "-"}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Phí vận chuyển
            </p>
            <p className="font-medium text-gray-900">
              {formatPrice(order.shippingFee)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Trạng thái VC
            </p>
            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-medium border
              ${
                order.shippingStatus === "Giao thành công"
                  ? "border-green-200 text-green-700 bg-green-50"
                  : order.shippingStatus === "Giao thất bại" ||
                    order.shippingStatus === "Hoàn hàng"
                  ? "border-red-200 text-red-700 bg-red-50"
                  : order.shippingStatus === "Đang giao" ||
                    order.shippingStatus === "Đã lấy hàng"
                  ? "border-blue-200 text-blue-700 bg-blue-50"
                  : "border-yellow-200 text-yellow-700 bg-yellow-50"
              }`}
            >
              {order.shippingStatus}
            </span>
          </div>
        </div>
      </div>

      {order.note && (
        <div className="px-6 pb-4">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-medium mb-2">
            Ghi chú
          </p>
          <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
            {order.note}
          </p>
        </div>
      )}

      <div className="px-6 py-4 border-t border-gray-200">
        <p className="text-sm font-semibold text-gray-900 mb-3">
          Nhật ký vận chuyển
        </p>
        {order.shippingHistory?.length ? (
          <ul className="space-y-2">
            {order.shippingHistory.map((h, idx) => (
              <li
                key={idx}
                className="text-sm flex items-start gap-3 bg-gray-50 rounded-lg p-3"
              >
                <span className="text-gray-500 min-w-[130px] text-xs mt-0.5">
                  {h.time}
                </span>
                <span className="font-medium text-gray-900">{h.status}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-500">Chưa có nhật ký</p>
        )}
      </div>

      <div className="p-6 flex gap-3 border-t border-gray-200">
        <button
          onClick={() =>
            order.trackingNumber
              ? openTracking(order.carrier, order.trackingNumber)
              : alert("Chưa có mã vận đơn")
          }
          className="flex-1 px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          Tra cứu
        </button>
        <button
          onClick={() => alert("In tem vận chuyển (Mock)")}
          className="flex-1 px-6 py-2.5 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors"
        >
          In tem
        </button>
      </div>
    </div>
  </div>
);

const CreateShipmentModal = ({ order, open, onClose, onCreate }) => {
  const [carrier, setCarrier] = useState(CARRIERS[0]);
  const [service, setService] = useState(SERVICES[0]);
  const [loading, setLoading] = useState(false);

  const fee = useMemo(
    () => getShippingFee(carrier, service),
    [carrier, service]
  );

  if (!open) return null;

  const handleCreate = async () => {
    setLoading(true);
    try {
      // Gọi API mock (thay bằng fetch thực tế)
      const result = await mockApiCreateShipment(order.orderId, {
        carrier,
        service,
        fee
      });

      if (result.success) {
        onCreate({
          carrier,
          service,
          fee,
          trackingNumber: result.trackingNumber
        });
        alert(result.message);
      } else {
        alert("Lỗi tạo vận đơn: " + (result.message || "Thử lại nhé!"));
      }
    } catch (error) {
      alert("Lỗi kết nối: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 w-[460px] max-w-full">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Tạo vận đơn: {order.id}
          </h3>
          <p className="text-sm text-gray-500">Khách: {order.customer}</p>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Hãng vận chuyển
            </label>
            <select
              value={carrier}
              onChange={(e) => setCarrier(e.target.value)}
              disabled={loading}
              className="w-full border border-gray-300 rounded-lg p-3 disabled:bg-gray-50 disabled:text-gray-500 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {CARRIERS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Dịch vụ
            </label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              disabled={loading}
              className="w-full border border-gray-300 rounded-lg p-3 disabled:bg-gray-50 disabled:text-gray-500 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-sm text-gray-500">Phí dự kiến</p>
            <p className="text-xl font-bold text-gray-900">
              {formatPrice(fee)}
            </p>
          </div>
        </div>

        <div className="p-6 flex justify-end gap-3 border-t border-gray-200">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Hủy
          </button>
          <button
            onClick={handleCreate}
            disabled={loading}
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Đang tạo..." : "Tạo vận đơn"}
          </button>
        </div>
      </div>
    </div>
  );
};

const UpdateStatusModal = ({ order, open, onClose, onUpdate }) => {
  const [status, setStatus] = useState(
    order?.shippingStatus || "Chờ vận chuyển"
  );
  const [reason, setReason] = useState("");

  const OPTIONS = [
    "Chờ vận chuyển",
    "Đã lấy hàng",
    "Đang giao",
    "Giao thành công",
    "Giao thất bại",
    "Hoàn hàng"
  ];

  if (!open) return null;
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 w-[460px] max-w-full">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Cập nhật trạng thái: {order.id}
          </h3>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Trạng thái
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {(status === "Giao thất bại" || status === "Hoàn hàng") && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Lý do
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full border border-gray-300 rounded-lg p-3 h-20 focus:ring-1 focus:ring-red-500 focus:border-red-500 transition-colors"
                placeholder="VD: khách không nghe máy / sai địa chỉ / hư hỏng..."
              />
            </div>
          )}
        </div>

        <div className="p-6 flex justify-end gap-3 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={() => onUpdate({ status, reason })}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Cập nhật
          </button>
        </div>
      </div>
    </div>
  );
};

/** =========================
 *  MAIN COMPONENT
 *  ========================= */
const Packaging = () => {
  const [orders, setOrders] = useState(mockShippingOrders);

  // UI state
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [filterShop, setFilterShop] = useState("Tất cả");
  const [filterCarrier, setFilterCarrier] = useState("Tất cả");

  const [selectedOrder, setSelectedOrder] = useState(null);

  // Modals
  const [detailOpen, setDetailOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);

  // Derived
  const filteredOrders = orders.filter((o) => {
    const text =
      o.id +
      o.orderId +
      o.customer +
      o.products +
      (o.trackingNumber || "") +
      (o.carrier || "");
    const matchText = text.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      filterStatus === "Tất cả" || o.shippingStatus === filterStatus;
    const matchShop = filterShop === "Tất cả" || o.shop === filterShop;
    const matchCarrier =
      filterCarrier === "Tất cả" || o.carrier === filterCarrier;
    return matchText && matchStatus && matchShop && matchCarrier;
  });

  // KPI
  const kpi = useMemo(() => {
    const total = filteredOrders.length;
    const pending = filteredOrders.filter(
      (o) => o.shippingStatus === "Chờ vận chuyển"
    ).length;
    const picked = filteredOrders.filter(
      (o) => o.shippingStatus === "Đã lấy hàng"
    ).length;
    const inTransit = filteredOrders.filter(
      (o) => o.shippingStatus === "Đang giao"
    ).length;
    const success = filteredOrders.filter(
      (o) => o.shippingStatus === "Giao thành công"
    ).length;
    const fail =
      filteredOrders.filter((o) =>
        ["Giao thất bại", "Hoàn hàng"].includes(o.shippingStatus)
      ).length || 0;

    const successRate = total ? Math.round((success / total) * 100) : 0;
    const failRate = total ? Math.round((fail / total) * 100) : 0;

    return {
      total,
      pending,
      picked,
      inTransit,
      success,
      fail,
      successRate,
      failRate
    };
  }, [filteredOrders]);

  /** ===== Handlers ===== */

  const handleOpenDetail = (order) => {
    setSelectedOrder(order);
    setDetailOpen(true);
  };

  const handleOpenCreate = (order) => {
    setSelectedOrder(order);
    setCreateOpen(true);
  };

  const handleOpenUpdate = (order) => {
    setSelectedOrder(order);
    setUpdateOpen(true);
  };

  const createShipment = async ({ carrier, service, fee, trackingNumber }) => {
    // Cập nhật local state ngay lập tức (optimistic update)
    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrder.id
          ? {
              ...o,
              carrier,
              service,
              shippingFee: fee,
              trackingNumber,
              shippingStatus: "Đã lấy hàng",
              shippingHistory: [
                ...(o.shippingHistory || []),
                { time: new Date().toLocaleString(), status: "Tạo vận đơn" },
                { time: new Date().toLocaleString(), status: "Đã lấy hàng" }
              ]
            }
          : o
      )
    );

    // Có thể gọi API thực tế ở đây nếu cần sync với backend
    // Ví dụ: await fetch('/api/shipments', { method: 'POST', body: JSON.stringify({ ... }) });

    setCreateOpen(false);
    setSelectedOrder(null);
  };

  const updateShipmentStatus = ({ status, reason }) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrder.id
          ? {
              ...o,
              shippingStatus: status,
              shippingHistory: [
                ...(o.shippingHistory || []),
                {
                  time: new Date().toLocaleString(),
                  status:
                    status === "Giao thất bại" && reason
                      ? `${status} (${reason})`
                      : status
                }
              ]
            }
          : o
      )
    );
    setUpdateOpen(false);
    setSelectedOrder(null);
  };

  /** ===== UI ===== */

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">
            Quản lý vận chuyển
          </h1>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors shadow-sm">
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Xuất báo cáo
            </button>
          </div>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Tổng đơn
            </p>
            <p className="text-2xl font-bold text-gray-900">{kpi.total}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Chờ vận chuyển
            </p>
            <p className="text-2xl font-bold text-gray-900">{kpi.pending}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Đã lấy hàng
            </p>
            <p className="text-2xl font-bold text-gray-900">{kpi.picked}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Đang giao
            </p>
            <p className="text-2xl font-bold text-gray-900">{kpi.inTransit}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Giao thành công
            </p>
            <p className="text-2xl font-bold text-gray-900">{kpi.success}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Tỷ lệ thất bại
            </p>
            <p className="text-2xl font-bold text-gray-900">{kpi.failRate}%</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex-1 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg focus-within:ring-1 focus-within:ring-blue-500">
              <MagnifyingGlassIcon className="w-4 h-4 text-blue-500" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="🔎 Tìm mã gói / mã đơn / khách / tracking..."
                className="flex-1 px-2 py-1 border-0 focus:outline-none"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {[
                "Tất cả",
                "Chờ vận chuyển",
                "Đã lấy hàng",
                "Đang giao",
                "Giao thành công",
                "Giao thất bại",
                "Hoàn hàng"
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <select
              value={filterCarrier}
              onChange={(e) => setFilterCarrier(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {["Tất cả", ...CARRIERS].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <select
              value={filterShop}
              onChange={(e) => setFilterShop(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            >
              {[
                "Tất cả",
                "Lotus Sữa & Bé",
                "Lotus Hải Sản",
                "Lotus Rau Củ",
                "Lotus Thịt Chế Biến"
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Orders table */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">
              Danh sách vận chuyển
            </h3>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200 transition-colors">
              <ArrowDownTrayIcon className="w-4 h-4" />
              Xuất
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mã gói
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mã đơn
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Khách hàng
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sản phẩm
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hãng VC
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tracking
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
                {filteredOrders.map((o) => (
                  <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {o.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {o.orderId}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                      {o.customer}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-md truncate">
                      {o.products}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {o.carrier ? (
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                          {o.carrier}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {o.trackingNumber ? (
                        <button
                          onClick={() =>
                            openTracking(o.carrier, o.trackingNumber)
                          }
                          className="text-indigo-600 hover:text-indigo-900 font-medium underline transition-colors"
                          title="Tra cứu nhanh"
                        >
                          {o.trackingNumber}
                        </button>
                      ) : (
                        <span className="text-gray-400 text-xs">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border
                        ${
                          o.shippingStatus === "Giao thành công"
                            ? "border-green-200 text-green-700 bg-green-50"
                            : o.shippingStatus === "Giao thất bại" ||
                              o.shippingStatus === "Hoàn hàng"
                            ? "border-red-200 text-red-700 bg-red-50"
                            : o.shippingStatus === "Đang giao" ||
                              o.shippingStatus === "Đã lấy hàng"
                            ? "border-blue-200 text-blue-700 bg-blue-50"
                            : "border-yellow-200 text-yellow-700 bg-yellow-50"
                        }`}
                      >
                        {o.shippingStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button
                        onClick={() => handleOpenDetail(o)}
                        className="flex items-center gap-1 text-indigo-600 hover:text-indigo-900 px-2 py-1 rounded hover:bg-indigo-50 transition-colors"
                      >
                        <EyeIcon className="w-3 h-3" />
                        Chi tiết
                      </button>

                      {!o.trackingNumber && (
                        <button
                          onClick={() => handleOpenCreate(o)}
                          className="flex items-center gap-1 text-green-600 hover:text-green-900 px-2 py-1 rounded hover:bg-green-50 transition-colors"
                        >
                          <PlusIcon className="w-3 h-3" />
                          Tạo vận đơn
                        </button>
                      )}

                      {o.trackingNumber && (
                        <>
                          <button
                            onClick={() => handleOpenUpdate(o)}
                            className="flex items-center gap-1 text-blue-600 hover:text-blue-900 px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                          >
                            <CheckIcon className="w-3 h-3" />
                            Cập nhật
                          </button>
                          <button
                            onClick={() =>
                              openTracking(o.carrier, o.trackingNumber)
                            }
                            className="flex items-center gap-1 text-gray-600 hover:text-gray-900 px-2 py-1 rounded hover:bg-gray-50 transition-colors"
                          >
                            <TruckIcon className="w-3 h-3" />
                            Tra cứu
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                Không có đơn phù hợp bộ lọc
              </div>
            )}
          </div>
        </div>

        {/* Report quick glance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Tỷ lệ thành công
            </p>
            <p className="text-2xl font-bold text-gray-900">
              {kpi.successRate}%
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Đơn thất bại/hoàn
            </p>
            <p className="text-2xl font-bold text-gray-900">{kpi.fail}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
              Hãng đang dùng
            </p>
            <p className="text-sm mt-2">
              {CARRIERS.map((c) => {
                const count = filteredOrders.filter(
                  (o) => o.carrier === c
                ).length;
                return (
                  <span key={c} className="inline-block mr-3 mb-1">
                    <span className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-700">
                      {c}: <b>{count}</b>
                    </span>
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </div>

      {/* Modals */}
      {detailOpen && selectedOrder && (
        <DetailModal
          order={selectedOrder}
          onClose={() => setDetailOpen(false)}
        />
      )}
      {createOpen && selectedOrder && (
        <CreateShipmentModal
          order={selectedOrder}
          open={createOpen}
          onClose={() => setCreateOpen(false)}
          onCreate={createShipment}
        />
      )}
      {updateOpen && selectedOrder && (
        <UpdateStatusModal
          order={selectedOrder}
          open={updateOpen}
          onClose={() => setUpdateOpen(false)}
          onUpdate={updateShipmentStatus}
        />
      )}
    </div>
  );
};

export default Packaging;
