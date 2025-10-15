import React, { useState, useEffect } from "react";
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
  Cell,
  AreaChart,
  Area
} from "recharts";
import {
  CalendarIcon,
  FunnelIcon,
  CurrencyDollarIcon,
  ClockIcon,
  CheckCircleIcon,
  UserIcon,
  DocumentArrowDownIcon,
  PaperAirplaneIcon
} from "@heroicons/react/24/outline";

// Mock data generation (unchanged for consistency)
const generateMockOrders = (count = 500) => {
  const statuses = ["Đang xử lý", "Đã giao thành công", "Hủy", "Hoàn/Đổi trả"];
  const shops = ["Shop A", "Shop B", "Brand X", "Brand Y"];
  const payments = ["COD", "Chuyển khoản", "Ví điện tử", "Thẻ"];
  const shippings = ["GHN", "GHTK", "Viettel Post"];
  const dates = Array.from(
    { length: 30 },
    (_, i) =>
      new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  return Array.from({ length: count }, (_, i) => ({
    id: `ORD${String(i + 1).padStart(6, "0")}`,
    date: dates[Math.floor(Math.random() * dates.length)],
    status: statuses[Math.floor(Math.random() * statuses.length)],
    shop: shops[Math.floor(Math.random() * shops.length)],
    payment: payments[Math.floor(Math.random() * payments.length)],
    shipping: shippings[Math.floor(Math.random() * shippings.length)],
    revenue: Math.floor(Math.random() * 2000000) + 100000, // 100k - 2M
    processingTime: Math.floor(Math.random() * 5) + 1, // 1-5 days
    onTime: Math.random() > 0.2, // 80% on time
    canceled: Math.random() > 0.95 // 5% canceled
  })).filter((o) => !o.canceled || o.status !== "Đã giao thành công"); // Mock filter canceled
};

const initialOrders = generateMockOrders();

const ReportPage = () => {
  const [orders, setOrders] = useState(initialOrders);
  const [fromDate, setFromDate] = useState("2025-09-01");
  const [toDate, setToDate] = useState("2025-10-02");
  const [filterStatus, setFilterStatus] = useState("Tất cả");
  const [filterShop, setFilterShop] = useState("Tất cả");
  const [filterPayment, setFilterPayment] = useState("Tất cả");
  const [filterShipping, setFilterShipping] = useState("Tất cả");
  const [filteredOrders, setFilteredOrders] = useState(initialOrders);
  const [stats, setStats] = useState({
    totalOrders: 0,
    revenue: 0,
    avgTime: 0,
    onTimeRate: 0,
    lateRate: 0,
    failedRate: 0
  });
  const [statusBreakdown, setStatusBreakdown] = useState([]);
  const [timeSeries, setTimeSeries] = useState([]);

  // Filter and compute stats (unchanged)
  useEffect(() => {
    let filtered = orders.filter((o) => {
      const date = new Date(o.date);
      return (
        date >= new Date(fromDate) &&
        date <= new Date(toDate) &&
        (filterStatus === "Tất cả" || o.status === filterStatus) &&
        (filterShop === "Tất cả" || o.shop === filterShop) &&
        (filterPayment === "Tất cả" || o.payment === filterPayment) &&
        (filterShipping === "Tất cả" || o.shipping === filterShipping)
      );
    });
    setFilteredOrders(filtered);

    const totalOrders = filtered.length;
    const revenue = filtered.reduce((sum, o) => sum + o.revenue, 0);
    const avgTime =
      filtered.length > 0
        ? (
            filtered.reduce((sum, o) => sum + o.processingTime, 0) / totalOrders
          ).toFixed(1)
        : 0;
    const onTime = filtered.filter((o) => o.onTime).length;
    const onTimeRate =
      totalOrders > 0 ? ((onTime / totalOrders) * 100).toFixed(1) : 0;
    const lateRate = (((filtered.length - onTime) / totalOrders) * 100).toFixed(
      1
    );
    const failedRate = (
      (filtered.filter((o) => o.status === "Hủy" || o.status === "Hoàn/Đổi trả")
        .length /
        totalOrders) *
      100
    ).toFixed(1);

    setStats({
      totalOrders,
      revenue,
      avgTime,
      onTimeRate,
      lateRate,
      failedRate
    });

    // Status breakdown for pie
    const statusCounts = {};
    filtered.forEach(
      (o) => (statusCounts[o.status] = (statusCounts[o.status] || 0) + 1)
    );
    const breakdown = Object.entries(statusCounts).map(([name, value]) => ({
      name,
      value
    }));
    setStatusBreakdown(breakdown);

    // Time series for line chart
    const daily = {};
    filtered.forEach((o) => {
      const d = o.date;
      if (!daily[d]) daily[d] = { date: d, orders: 0, revenue: 0 };
      daily[d].orders++;
      daily[d].revenue += o.revenue;
    });
    setTimeSeries(
      Object.values(daily).sort((a, b) => new Date(a.date) - new Date(b.date))
    );
  }, [
    orders,
    fromDate,
    toDate,
    filterStatus,
    filterShop,
    filterPayment,
    filterShipping
  ]);

  // Realtime update simulation (unchanged)
  useEffect(() => {
    const interval = setInterval(() => {
      setOrders((prev) => {
        const newOrders = [...prev];
        // Add a new mock order
        newOrders.push({
          id: `ORD${Date.now()}`,
          date: new Date().toISOString().split("T")[0],
          status: "Đang xử lý",
          shop: "Shop A",
          payment: "COD",
          shipping: "GHN",
          revenue: Math.floor(Math.random() * 500000) + 200000,
          processingTime: 1,
          onTime: true,
          canceled: false
        });
        return newOrders.slice(-500); // Keep last 500
      });
    }, 30000); // Every 30s
    return () => clearInterval(interval);
  }, []);

  // Export functions (mock, unchanged)
  const exportExcel = () => alert("Xuất Excel thành công! (Mock)");
  const exportPDF = () => alert("Xuất PDF thành công! (Mock)");
  const exportCSV = () => alert("Xuất CSV thành công! (Mock)");
  const sendEmail = () => alert("Gửi báo cáo qua email thành công! (Mock)");

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Filters - Compact, professional */}
        <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <FunnelIcon className="h-4 w-4 mr-2 text-gray-500" />
              Bộ lọc báo cáo
            </h2>
            <span className="text-sm text-gray-500">
              Cập nhật realtime mỗi 30s
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Từ ngày
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Đến ngày
              </label>
              <div className="relative">
                <CalendarIcon className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Trạng thái
              </label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                <option>Tất cả</option>
                <option>Đang xử lý</option>
                <option>Đã giao thành công</option>
                <option>Hủy</option>
                <option>Hoàn/Đổi trả</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Shop/Brand
              </label>
              <select
                value={filterShop}
                onChange={(e) => setFilterShop(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                <option>Tất cả</option>
                <option>Shop A</option>
                <option>Shop B</option>
                <option>Brand X</option>
                <option>Brand Y</option>
              </select>
            </div>
            <div className="md:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phương thức TT
              </label>
              <select
                value={filterPayment}
                onChange={(e) => setFilterPayment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                <option>Tất cả</option>
                <option>COD</option>
                <option>Chuyển khoản</option>
                <option>Ví điện tử</option>
                <option>Thẻ</option>
              </select>
            </div>
            <div className="md:col-span-2 lg:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Vận chuyển
              </label>
              <select
                value={filterShipping}
                onChange={(e) => setFilterShipping(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                <option>Tất cả</option>
                <option>GHN</option>
                <option>GHTK</option>
                <option>Viettel Post</option>
              </select>
            </div>
          </div>
        </div>

        {/* Key Stats - Clean cards with icons */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500">
                  Tổng đơn hàng
                </h3>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.totalOrders}
                </p>
              </div>
              <UserIcon className="h-6 w-6 text-gray-400" />
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Doanh thu</h3>
                <p className="text-2xl font-bold text-green-600">
                  {stats.revenue.toLocaleString()}₫
                </p>
              </div>
              <CurrencyDollarIcon className="h-6 w-6 text-green-400" />
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500">
                  Thời gian TB
                </h3>
                <p className="text-2xl font-bold text-blue-600">
                  {stats.avgTime} ngày
                </p>
              </div>
              <ClockIcon className="h-6 w-6 text-blue-400" />
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-gray-500">
                  Tỷ lệ đúng hạn
                </h3>
                <p className="text-2xl font-bold text-indigo-600">
                  {stats.onTimeRate}%
                </p>
              </div>
              <CheckCircleIcon className="h-6 w-6 text-indigo-400" />
            </div>
          </div>
        </div>

        {/* Visualizations - Responsive, clean */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4 lg:col-span-1">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Phân bổ trạng thái
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={statusBreakdown}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {statusBreakdown.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4 lg:col-span-1">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Số lượng theo trạng thái
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={statusBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Legend fontSize={12} />
                <Bar dataKey="value" fill="#0088FE" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4 lg:col-span-1">
            <h3 className="text-sm font-medium text-gray-900 mb-3">
              Xu hướng theo ngày
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={timeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="date" fontSize={12} />
                <YAxis yAxisId="left" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" fontSize={12} />
                <Tooltip />
                <Legend fontSize={12} />
                <Area
                  type="monotone"
                  dataKey="orders"
                  yAxisId="left"
                  stroke="#0088FE"
                  fill="#0088FE"
                  fillOpacity={0.3}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  yAxisId="right"
                  stroke="#00C49F"
                  fill="#00C49F"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Export & Advanced - Refined layout: Two rows, icons, neutral base with subtle accents */}
        <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Xuất báo cáo
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
            <button
              onClick={exportExcel}
              className="flex items-center justify-center px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:border-gray-400 hover:shadow-sm transition-all duration-200 text-gray-700"
            >
              <DocumentArrowDownIcon className="h-4 w-4 mr-2 text-gray-500" />
              Excel
            </button>
            <button
              onClick={exportPDF}
              className="flex items-center justify-center px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:border-gray-400 hover:shadow-sm transition-all duration-200 text-gray-700"
            >
              <DocumentArrowDownIcon className="h-4 w-4 mr-2 text-gray-500" />
              PDF
            </button>
            <button
              onClick={exportCSV}
              className="flex items-center justify-center px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:border-gray-400 hover:shadow-sm transition-all duration-200 text-gray-700"
            >
              <DocumentArrowDownIcon className="h-4 w-4 mr-2 text-gray-500" />
              CSV
            </button>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <button
              onClick={sendEmail}
              className="flex items-center px-3 py-2 text-sm bg-white border border-gray-300 rounded-md hover:border-gray-400 hover:shadow-sm transition-all duration-200 text-gray-700"
            >
              <PaperAirplaneIcon className="h-4 w-4 mr-2 text-gray-500" />
              Gửi email
            </button>
            <span className="text-sm text-gray-500">
              Báo cáo tự động hóa sẵn sàng
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportPage;
