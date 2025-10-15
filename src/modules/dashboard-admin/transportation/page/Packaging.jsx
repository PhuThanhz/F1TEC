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
  MapPinIcon,
  ChevronDownIcon,
  FunnelIcon,
  PencilIcon,
  EllipsisVerticalIcon
} from "@heroicons/react/24/outline";

/** =========================
 *  MOCK DATA (vận chuyển + Locations)
 *  ========================= */
const CARRIERS = [
  {
    id: "ghn",
    name: "GHN",
    logo: "https://via.placeholder.com/40x40?text=GHN", // Replace with real logo URL
    description: "Dịch vụ vận chuyển nhanh chóng, giá cạnh tranh từ GHN",
    hotline: "1900 636 080",
    address: "Hotline GHN: 1900 636 080",
    services: ["Tiết kiệm", "Nhanh"]
  },
  {
    id: "grabexpress",
    name: "GrabExpress",
    logo: "https://via.placeholder.com/40x40?text=Grab", // Replace with real logo
    description: "Giao hàng nhanh với GrabExpress, hỗ trợ theo dõi realtime",
    hotline: "028 7108 7108",
    address: "Help Center: https://help.grab.com/passenger/vi-vn",
    services: ["Express", "Instant"]
  },
  {
    id: "ghtk",
    name: "GHTK",
    logo: "https://via.placeholder.com/40x40?text=GHTK",
    description: "Vận chuyển tiết kiệm, phủ sóng toàn quốc",
    hotline: "1900 8095",
    address: "Hotline GHTK: 1900 8095",
    services: ["Tiết kiệm", "Nhanh"]
  },
  {
    id: "viettelpost",
    name: "Viettel Post",
    logo: "https://via.placeholder.com/40x40?text=VTP",
    description: "Dịch vụ uy tín từ Viettel",
    hotline: "1900 8096",
    address: "Hotline Viettel Post: 1900 8096",
    services: ["Tiết kiệm", "Nhanh"]
  },
  {
    id: "jt",
    name: "J&T",
    logo: "https://via.placeholder.com/40x40?text=J&T",
    description: "Giao hàng nhanh quốc tế & nội địa",
    hotline: "1900 1088",
    address: "Hotline J&T: 1900 1088",
    services: ["Tiết kiệm", "Nhanh"]
  },
  {
    id: "kerry",
    name: "Kerry",
    logo: "https://via.placeholder.com/40x40?text=Kerry",
    description: "Vận chuyển chuyên nghiệp Kerry Express",
    hotline: "1900 1221",
    address: "Hotline Kerry: 1900 1221",
    services: ["Tiết kiệm", "Nhanh"]
  }
];

// Mock provinces, districts (simplified for demo)
const PROVINCES = [
  { id: "hcm", name: "TP. Hồ Chí Minh" },
  { id: "hn", name: "Hà Nội" },
  { id: "dn", name: "Đà Nẵng" }
];
const DISTRICTS = {
  hcm: [
    { id: "q1", name: "Quận 1" },
    { id: "q5", name: "Quận 5" },
    { id: "pn", name: "Phú Nhuận" }
  ],
  hn: [
    { id: "ba", name: "Ba Đình" },
    { id: "hd", name: "Hoàn Kiếm" }
  ],
  dn: [{ id: "hqt", name: "Hải Châu" }]
};

const mockShippingOrders = [
  {
    id: "PKG001",
    orderId: "ORD123",
    customer: "Nguyễn Văn A",
    products: "Serum Sakura x2, Collagen Nhật x1",
    shop: "Lotus Sữa & Bé",
    address: "12 Lê Lợi, Quận 1, TP.HCM",
    province: "hcm",
    district: "q1",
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
    province: "hcm",
    district: "q5",
    itemsCount: 3,

    shippingStatus: "Đang giao",
    carrier: "ghn",
    service: "Nhanh",
    trackingNumber: "GHN-24872631",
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
    province: "hcm",
    district: "q5",
    itemsCount: 5,

    shippingStatus: "Giao thất bại",
    carrier: "ghn",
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
    province: "hcm",
    district: "q1",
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
    province: "hcm",
    district: "pn",
    itemsCount: 3,

    shippingStatus: "Giao thành công",
    carrier: "viettelpost",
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
 *  UTILS (updated for carriers)
 *  ========================= */
const formatPrice = (p) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(
    p || 0
  );

const genTrackingNumber = (carrierId) => {
  const rand = Math.floor(10000000 + Math.random() * 90000000);
  const prefix =
    carrierId === "ghn"
      ? "GHN"
      : carrierId === "grabexpress"
      ? "GRAB"
      : carrierId === "ghtk"
      ? "GHTK"
      : carrierId === "viettelpost"
      ? "VTP"
      : carrierId === "jt"
      ? "JNT"
      : "KERRY";
  return `${prefix}-${rand}`;
};

// Demo tính phí ship: base theo hãng + service
const getShippingFee = (carrierId, service) => {
  const base =
    carrierId === "ghn"
      ? 28000
      : carrierId === "grabexpress"
      ? 35000
      : carrierId === "ghtk"
      ? 25000
      : carrierId === "viettelpost"
      ? 30000
      : carrierId === "jt"
      ? 27000
      : 32000;
  const svc =
    service === "Nhanh" || service === "Express" || service === "Instant"
      ? 1.2
      : 1.0;
  return Math.round(base * svc);
};

// Link tra cứu (mock, with carrier-specific)
const openTracking = (carrier, trackingNumber) => {
  const msg = `Tra cứu ${carrier?.name || carrier} - Mã: ${trackingNumber}`;
  alert(msg);
};

// Mock schedule pickup
const schedulePickup = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("API: Đặt lịch lấy hàng", data);
      resolve({
        success: true,
        message: "Đặt lịch thành công. Nhân viên sẽ liên hệ trong 30 phút."
      });
    }, 1000);
  });
};

/** =========================
 *  API MOCK (updated)
 *  ========================= */
const mockApiCreateShipment = async (orderId, data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`API: Tạo vận đơn cho ${orderId}`, data);
      resolve({
        success: true,
        trackingNumber: genTrackingNumber(data.carrier),
        fee: data.fee,
        message: "Vận đơn tạo thành công"
      });
    }, 1000);
  });
};

/** =========================
 *  MODALS (Enhanced CreateShipmentModal with locations and carrier cards)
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
            <p className="text-sm text-gray-700">
              {order.address},{" "}
              {DISTRICTS[order.district]?.find((d) => d.id === order.district)
                ?.name || order.district}
              ,{" "}
              {PROVINCES.find((p) => p.id === order.province)?.name ||
                order.province}
            </p>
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
            <p className="font-medium text-gray-900">
              {CARRIERS.find((c) => c.id === order.carrier)?.name ||
                order.carrier ||
                "-"}
            </p>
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
              ? openTracking(
                  CARRIERS.find((c) => c.id === order.carrier),
                  order.trackingNumber
                )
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
  const [selectedCarrier, setSelectedCarrier] = useState(null);
  const [service, setService] = useState("");
  const [province, setProvince] = useState(order.province || "hcm");
  const [district, setDistrict] = useState(order.district || "");
  const [loading, setLoading] = useState(false);

  const availableDistricts = DISTRICTS[province] || [];
  const carrier = CARRIERS.find((c) => c.id === selectedCarrier);

  const fee = useMemo(
    () =>
      selectedCarrier && service ? getShippingFee(selectedCarrier, service) : 0,
    [selectedCarrier, service]
  );

  if (!open) return null;

  const handleSchedule = async () => {
    if (!selectedCarrier) return alert("Vui lòng chọn hãng vận chuyển");
    setLoading(true);
    try {
      const result = await schedulePickup({
        orderId: order.orderId,
        carrier: selectedCarrier,
        province,
        district,
        address: order.address
      });
      if (result.success) {
        alert(result.message);
      }
    } catch (error) {
      alert("Lỗi đặt lịch: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!selectedCarrier || !service)
      return alert("Vui lòng chọn đầy đủ thông tin");
    setLoading(true);
    try {
      const result = await mockApiCreateShipment(order.orderId, {
        carrier: selectedCarrier,
        service,
        fee,
        province,
        district
      });

      if (result.success) {
        onCreate({
          carrier: selectedCarrier,
          service,
          fee,
          trackingNumber: result.trackingNumber,
          province,
          district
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
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-lg font-semibold text-gray-900">
            Thêm phí vận chuyển: {order.id}
          </h3>
          <p className="text-sm text-gray-500">
            Khách: {order.customer} | Địa chỉ: {order.address}
          </p>
        </div>

        <div className="p-6 space-y-6">
          {/* Location Selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tỉnh/Thành phố
              </label>
              <select
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value);
                  setDistrict(""); // Reset district
                }}
                disabled={loading}
                className="w-full border border-gray-300 rounded-lg p-3 disabled:bg-gray-50"
              >
                {PROVINCES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quận/Huyện
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                disabled={loading || !province}
                className="w-full border border-gray-300 rounded-lg p-3 disabled:bg-gray-50"
              >
                <option value="">Chọn quận/huyện</option>
                {availableDistricts.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phường/Xã
              </label>
              <input
                type="text"
                placeholder="Nhập phường/xã"
                className="w-full border border-gray-300 rounded-lg p-3"
                disabled={loading}
              />
            </div>
          </div>

          {/* Carrier Cards - Like in the image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Chọn nhà vận chuyển
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CARRIERS.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCarrier(c.id)}
                  className={`border-2 rounded-xl p-4 cursor-pointer transition-all hover:shadow-md ${
                    selectedCarrier === c.id
                      ? "border-blue-500 bg-blue-50 shadow-md"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <img src={c.logo} alt={c.name} className="w-10 h-10" />
                    <div>
                      <h4 className="font-semibold text-gray-900">{c.name}</h4>
                      <p className="text-xs text-gray-500">{c.description}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-2">{c.address}</p>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-700">
                    Hotline: {c.hotline}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {selectedCarrier && (
            <>
              {/* Service Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dịch vụ
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  disabled={loading}
                  className="w-full border border-gray-300 rounded-lg p-3 disabled:bg-gray-50"
                >
                  <option value="">Chọn dịch vụ</option>
                  {carrier.services.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              {/* Estimated Fee & VAT Note */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <p className="text-sm text-gray-500 mb-2">Phí dự kiến</p>
                <p className="text-xl font-bold text-gray-900 mb-3">
                  {formatPrice(fee)}
                </p>
                {selectedCarrier === "grabexpress" && (
                  <p className="text-xs text-red-600">
                    Lưu ý: GrabExpress hỗ trợ hóa đơn VAT. Liên hệ để xuất hóa
                    đơn.
                  </p>
                )}
              </div>
            </>
          )}
        </div>

        <div className="p-6 flex flex-col sm:flex-row gap-3 justify-end border-t border-gray-200 bg-white sticky bottom-0 z-10">
          <button
            onClick={handleSchedule}
            disabled={loading || !selectedCarrier}
            className="flex-1 sm:w-auto px-6 py-2.5 border border-blue-300 text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50"
          >
            <ClockIcon className="w-4 h-4 inline mr-2" />
            Đặt lịch
          </button>
          <button
            onClick={onClose}
            disabled={loading}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            Hủy
          </button>
          <button
            onClick={handleCreate}
            disabled={loading || !selectedCarrier || !service}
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
 *  MAIN COMPONENT (minor updates for consistency)
 *  ========================= */
const Packaging = () => {
  const [orders, setOrders] = useState(mockShippingOrders);

  // UI state
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [filterShop, setFilterShop] = useState("Tất cả");
  const [filterCarrier, setFilterCarrier] = useState("Tất cả");
  const [showFilters, setShowFilters] = useState(false);

  const [selectedOrder, setSelectedOrder] = useState(null);

  // Modals
  const [detailOpen, setDetailOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [updateOpen, setUpdateOpen] = useState(false);

  // Derived (update filter for carrier id)
  const filteredOrders = orders.filter((o) => {
    const text =
      o.id +
      o.orderId +
      o.customer +
      o.products +
      (o.trackingNumber || "") +
      (CARRIERS.find((c) => c.id === o.carrier)?.name || o.carrier || "");
    const matchText = text.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      filterStatus === "Tất cả" || o.shippingStatus === filterStatus;
    const matchShop = filterShop === "Tất cả" || o.shop === filterShop;
    const matchCarrier =
      filterCarrier === "Tất cả" ||
      CARRIERS.find((c) => c.id === o.carrier)?.name === filterCarrier ||
      o.carrier === filterCarrier;
    return matchText && matchStatus && matchShop && matchCarrier;
  });

  /** ===== Handlers (updated create) ===== */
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

  const createShipment = async ({
    carrier,
    service,
    fee,
    trackingNumber,
    province,
    district
  }) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === selectedOrder.id
          ? {
              ...o,
              carrier,
              service,
              shippingFee: fee,
              trackingNumber,
              province,
              district,
              shippingStatus: "Đã lấy hàng",
              shippingHistory: [
                ...(o.shippingHistory || []),
                {
                  time: new Date().toLocaleString("vi-VN"),
                  status: "Tạo vận đơn"
                },
                {
                  time: new Date().toLocaleString("vi-VN"),
                  status: "Đã lấy hàng"
                }
              ]
            }
          : o
      )
    );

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
                  time: new Date().toLocaleString("vi-VN"),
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

  const resetFilters = () => {
    setSearch("");
    setFilterStatus("Tất cả");
    setFilterCarrier("Tất cả");
    setFilterShop("Tất cả");
  };

  /** ===== UI ===== */
  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-1">
              Quản lý vận chuyển
            </h1>
            <p className="text-gray-600 text-sm">
              Theo dõi và tạo vận đơn cho các đơn hàng
            </p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm">
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Xuất báo cáo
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
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Tìm mã gói / mã đơn / khách / tracking..."
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
            />
          </div>
        </div>

        {/* Filters - Collapsible */}
        {showFilters && (
          <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="carrier-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Nhà vận chuyển
                </label>
                <select
                  id="carrier-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={filterCarrier}
                  onChange={(e) => setFilterCarrier(e.target.value)}
                >
                  <option>Tất cả</option>
                  {CARRIERS.map((c) => (
                    <option key={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="shop-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Shop
                </label>
                <select
                  id="shop-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={filterShop}
                  onChange={(e) => setFilterShop(e.target.value)}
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
              <div className="space-y-2">
                <label
                  htmlFor="province-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Tỉnh/Thành
                </label>
                <select
                  id="province-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                >
                  {PROVINCES.map((p) => (
                    <option key={p.id}>{p.name}</option>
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

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">
            Danh sách vận chuyển ({filteredOrders.length})
          </h3>
          <div className="flex gap-3">
            <button
              onClick={() => {
                // Bulk create or open modal for first pending order
                const pendingOrder = filteredOrders.find(
                  (o) => o.shippingStatus === "Chờ vận chuyển"
                );
                if (pendingOrder) handleOpenCreate(pendingOrder);
                else alert("Không có đơn chờ vận chuyển");
              }}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors shadow-sm"
            >
              <PlusIcon className="w-4 h-4" />
              Tạo vận đơn
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200 transition-colors">
              <ArrowDownTrayIcon className="w-4 h-4" />
              Xuất
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Mã gói
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Mã đơn
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Khách hàng
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Sản phẩm
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Hãng VC
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Tracking
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((o) => (
                <tr
                  key={o.id}
                  className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                >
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
                        {CARRIERS.find((c) => c.id === o.carrier)?.name ||
                          o.carrier}
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {o.trackingNumber ? (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openTracking(
                            CARRIERS.find((c) => c.id === o.carrier),
                            o.trackingNumber
                          );
                        }}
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
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDetail(o);
                        }}
                        className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        title="Chi tiết"
                      >
                        <EyeIcon className="w-4 h-4" />
                      </button>
                      {!o.trackingNumber && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenCreate(o);
                          }}
                          className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                          title="Tạo vận đơn"
                        >
                          <PlusIcon className="w-4 h-4" />
                        </button>
                      )}
                      {o.trackingNumber && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenUpdate(o);
                            }}
                            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Cập nhật"
                          >
                            <PencilIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openTracking(
                                CARRIERS.find((c) => c.id === o.carrier),
                                o.trackingNumber
                              );
                            }}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                            title="Tra cứu"
                          >
                            <TruckIcon className="w-4 h-4" />
                          </button>
                        </>
                      )}
                      <div className="relative">
                        <EllipsisVerticalIcon
                          className="w-5 h-5 text-gray-400 cursor-pointer p-1 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Thêm hành động"
                        />
                        {/* Optional dropdown for more actions */}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredOrders.length === 0 && (
            <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
              <TruckIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Không có đơn vận chuyển nào
              </h3>
              <p className="text-gray-500 mb-4">
                Hãy thử thay đổi bộ lọc hoặc tạo vận đơn mới.
              </p>
              <button
                onClick={() => {
                  /* Open create for first order or something */
                }}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Tạo vận đơn
              </button>
            </div>
          )}
        </div>

        {/* Pagination if needed */}
        {Math.ceil(filteredOrders.length / 10) > 1 && (
          <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-600">
              Hiển thị 1 đến {Math.min(10, filteredOrders.length)} của{" "}
              {filteredOrders.length} kết quả
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50">
                Trước
              </button>
              <span className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm">
                Trang 1 / {Math.ceil(filteredOrders.length / 10)}
              </span>
              <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50">
                Sau
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Report Section - Simplified without KPIs */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
            Tỷ lệ thành công
          </p>
          <p className="text-2xl font-bold text-green-600">80%</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
            Đơn thất bại/hoàn
          </p>
          <p className="text-2xl font-bold text-red-600">1</p>
        </div>
        <div className="text-center">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-medium">
            Hãng đang dùng
          </p>
          <div className="mt-2 space-y-1">
            {CARRIERS.map((c) => {
              const count = filteredOrders.filter(
                (o) => o.carrier === c.id
              ).length;
              if (count > 0) {
                return (
                  <span
                    key={c.id}
                    className="inline-block mr-2 px-2 py-1 bg-gray-100 rounded text-xs text-gray-700"
                  >
                    {c.name}: <b>{count}</b>
                  </span>
                );
              }
              return null;
            })}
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
