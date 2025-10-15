import React, { useState, useEffect } from "react";
import {
  ChartBarIcon,
  MagnifyingGlassIcon,
  DocumentIcon,
  CurrencyDollarIcon,
  TruckIcon,
  CheckCircleIcon,
  XMarkIcon,
  ClockIcon,
  ArrowDownTrayIcon,
  ExclamationTriangleIcon,
  MapPinIcon,
  ShoppingBagIcon,
  ArrowPathIcon,
  ScaleIcon,
  EyeIcon
} from "@heroicons/react/24/outline";

// Function to generate mock details for a card
const generateMockDetails = (count, baseId, baseValue = 200000) => {
  return Array.from({ length: count }, (_, i) => ({
    orderId: `ORD${String(baseId + i).padStart(6, "0")}`,
    customer: `Khách hàng ${String.fromCharCode(65 + (i % 26))}`,
    value: Math.floor(Math.random() * 100000) + baseValue,
    date: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0]
  }));
};

// Initial mock data with non-zero values for demonstration
const initialDonHang = [
  {
    id: 1,
    title: "Đơn chờ xác thực",
    count: 3,
    amount: 489000,
    details: generateMockDetails(3, 1, 150000)
  },
  {
    id: 2,
    title: "Chờ thanh toán",
    count: 4,
    amount: 839000,
    details: generateMockDetails(4, 4, 200000)
  },
  {
    id: 3,
    title: "Chờ giao hàng",
    count: 4,
    amount: 839000,
    details: generateMockDetails(4, 8, 200000)
  }
];

const initialGiaoHang = [
  {
    id: 4,
    title: "Chờ lấy hàng",
    count: 2,
    amount: 350000,
    details: generateMockDetails(2, 12, 175000)
  },
  {
    id: 5,
    title: "Đang giao hàng",
    count: 5,
    amount: 950000,
    details: generateMockDetails(5, 14, 190000)
  },
  {
    id: 6,
    title: "Không giao được",
    count: 1,
    amount: 120000,
    details: generateMockDetails(1, 19, 120000)
  }
];

const initialHoanHang = [
  {
    id: 7,
    title: "Chờ chuyển hoàn",
    count: 1,
    amount: 180000,
    details: generateMockDetails(1, 20, 180000)
  },
  {
    id: 8,
    title: "Đã chuyển hoàn, chờ nhận",
    count: 2,
    amount: 320000,
    details: generateMockDetails(2, 21, 160000)
  }
];

const initialDoiSoat = [
  {
    id: 9,
    title: "Đơn chờ đối soát",
    count: 3,
    amount: 450000,
    details: generateMockDetails(3, 23, 150000)
  },
  {
    id: 10,
    title: "Chưa COD",
    count: 2,
    amount: 280000,
    details: generateMockDetails(2, 26, 140000)
  }
];

const allSections = [
  {
    title: "Đơn hàng",
    data: initialDonHang,
    icon: ShoppingBagIcon,
    color: "border-l-green-500 text-green-600"
  },
  {
    title: "Giao hàng",
    data: initialGiaoHang,
    icon: TruckIcon,
    color: "border-l-orange-500 text-orange-600"
  },
  {
    title: "Hoàn hàng",
    data: initialHoanHang,
    icon: ArrowPathIcon,
    color: "border-l-blue-500 text-blue-600"
  },
  {
    title: "Đối soát",
    data: initialDoiSoat,
    icon: ScaleIcon,
    color: "border-l-purple-500 text-purple-600"
  }
];

const Overview = () => {
  const [timeFilter, setTimeFilter] = useState("Hôm nay");
  const [searchQuery, setSearchQuery] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [sectionsData, setSectionsData] = useState(allSections);
  const [isLoading, setIsLoading] = useState(false);

  // Simulate real-time data updates (e.g., new orders, status changes)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsLoading(true);
      setTimeout(() => {
        setSectionsData((prevSections) =>
          prevSections.map((section) => ({
            ...section,
            data: section.data.map((card) => {
              // Randomly update count and amount to simulate activity
              const change = Math.floor(Math.random() * 3) - 1; // -1, 0, 1, 2
              const newCount = Math.max(
                0,
                card.count + (Math.random() > 0.7 ? change : 0)
              );
              const newAmount = newCount * (card.amount / card.count || 200000);
              const newDetails = generateMockDetails(
                newCount,
                card.id * 100 + Math.random() * 1000
              );
              return {
                ...card,
                count: newCount,
                amount: Math.floor(newAmount),
                details: newDetails
              };
            })
          }))
        );
        setIsLoading(false);
      }, 1000); // Giảm delay
    }, 10000); // Update every 10 seconds

    return () => clearInterval(interval);
  }, []);

  const handleCardClick = (card) => {
    setSelectedCard(card);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedCard(null);
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      // Refresh with new mock data
      setSectionsData(
        allSections.map((section, sIndex) => ({
          ...section,
          data: section.data.map((card, cIndex) => {
            const newCount = Math.floor(Math.random() * 6) + 1;
            const newAmount =
              newCount * 200000 + Math.floor(Math.random() * 100000);
            return {
              ...card,
              count: newCount,
              amount: newAmount,
              details: generateMockDetails(
                newCount,
                (sIndex * 10 + cIndex) * 100
              )
            };
          })
        }))
      );
      setIsLoading(false);
    }, 1000); // Giảm delay
  };

  const handleExport = () => alert("Export báo cáo thành công! (Mock)");

  const formatAmount = (amount) => {
    if (amount === 0) return "0đ";
    return amount.toLocaleString() + "đ";
  };

  const Card = ({ card, sectionColor }) => (
    <div
      className={`bg-white rounded-lg p-3 border border-gray-200 cursor-pointer hover:border-gray-300 ${sectionColor}`}
      onClick={() => handleCardClick(card)}
    >
      <div className="flex justify-between items-start mb-2">
        <p className="text-sm font-medium text-gray-500 line-clamp-2">
          {card.title}
        </p>
        <EyeIcon className="w-3 h-3 text-gray-400" />
      </div>
      <p className="text-xl font-bold text-gray-900">
        {formatAmount(card.amount)}
      </p>
      <p className="text-xs text-gray-400 mt-1 flex items-center">
        {card.count} đơn
        {isLoading && <ArrowPathIcon className="w-3 h-3 ml-1 animate-spin" />}
      </p>
    </div>
  );

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header with description for clarity */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 lg:gap-0">
          <div className="flex-1">
            <h1 className="text-xl font-semibold text-gray-900">
              Tổng quan giao hàng
            </h1>
            <p className="text-sm text-gray-500 mt-1 hidden md:block">
              Theo dõi trạng thái đơn hàng, giao hàng, hoàn hàng và đối soát tài
              chính theo thời gian thực. Click vào card để xem chi tiết đơn
              hàng.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 justify-end w-full lg:w-auto">
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors min-w-[100px] md:min-w-0 text-sm md:text-base"
            >
              <ArrowPathIcon
                className={`w-3 h-3 md:w-4 md:h-4 ${
                  isLoading ? "animate-spin" : ""
                }`}
              />
              <span className="hidden md:inline">Làm mới</span>
            </button>
            <button
              onClick={handleExport}
              className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors min-w-[100px] md:min-w-0 text-sm md:text-base"
            >
              <ArrowDownTrayIcon className="w-3 h-3 md:w-4 md:h-4 text-green-600" />
              <span className="hidden md:inline">Export</span>
            </button>
            <button className="flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors min-w-[100px] md:min-w-0 text-sm md:text-base">
              <ExclamationTriangleIcon className="w-3 h-3 md:w-4 md:h-4" />
              <span className="hidden md:inline">Cảnh báo</span>
            </button>
          </div>
        </div>

        {/* Top Filters */}
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm đơn hàng..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-full"
              />
            </div>
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option>Hôm nay</option>
              <option>Tuần này</option>
              <option>Tháng này</option>
            </select>
          </div>
        </div>

        {/* Sections with descriptions */}
        {sectionsData.map((section) => (
          <div
            key={section.title}
            className="bg-white rounded-lg border border-gray-200 p-4"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 mb-4">
              <div className="flex items-center gap-2">
                <section.icon className={`w-4 h-4 ${section.color}`} />
                <h3 className="text-lg font-semibold text-gray-900">
                  {section.title}
                </h3>
              </div>
              <p className="text-sm text-gray-500">
                {section.title === "Đơn hàng" && "Quản lý đơn mới và chờ xử lý"}
                {section.title === "Giao hàng" &&
                  "Theo dõi quá trình vận chuyển"}
                {section.title === "Hoàn hàng" && "Xử lý yêu cầu hoàn trả"}
                {section.title === "Đối soát" &&
                  "Kiểm tra và đối chiếu thanh toán"}
              </p>
            </div>
            <div
              className={`grid grid-cols-1 ${
                section.data.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
              } gap-4`}
            >
              {section.data.map((card) => (
                <Card key={card.id} card={card} sectionColor={section.color} />
              ))}
            </div>
          </div>
        ))}

        {/* Modal for Details */}
        {showModal && selectedCard && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center sticky top-0 bg-white">
                <h3 className="text-lg font-semibold text-gray-900">
                  Chi tiết {selectedCard.title} ({selectedCard.count} đơn,{" "}
                  {formatAmount(selectedCard.amount)})
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4">
                {selectedCard.details.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Mã đơn
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Khách hàng
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Giá trị
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Ngày tạo
                          </th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Trạng thái
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {selectedCard.details.map((detail, index) => (
                          <tr key={index} className="hover:bg-gray-50">
                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                              {detail.orderId}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {detail.customer}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {formatAmount(detail.value)}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                              {detail.date}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                                {selectedCard.title.includes("Chờ")
                                  ? "Chờ xử lý"
                                  : "Đang xử lý"}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    Không có dữ liệu chi tiết. (Dữ liệu được cập nhật thời gian
                    thực)
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Overview;
