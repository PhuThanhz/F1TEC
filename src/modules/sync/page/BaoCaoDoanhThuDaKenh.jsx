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
  Cell
} from "recharts";
import {
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
  CalendarIcon,
  FunnelIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  ShoppingBagIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon
} from "@heroicons/react/24/outline";

// Mock data generation
const generateMockRevenueData = () => {
  const channels = ["Shopee", "Lazada", "Facebook", "Tiki"];
  const dates = Array.from(
    { length: 7 },
    (_, i) =>
      new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  return {
    channelData: channels.map((channel) => ({
      name: channel,
      value: Math.floor(Math.random() * 5000000) + 1000000
    })),
    timeSeriesData: dates.map((date) => ({
      date,
      Shopee: Math.floor(Math.random() * 1000000) + 500000,
      Lazada: Math.floor(Math.random() * 800000) + 300000,
      Facebook: Math.floor(Math.random() * 600000) + 200000,
      Tiki: Math.floor(Math.random() * 900000) + 400000
    })),
    total: channels.reduce(
      (sum, channel) => sum + (Math.floor(Math.random() * 5000000) + 1000000),
      0
    )
  };
};

const BaoCaoDoanhThuDaKenh = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState("7 ngày qua");
  const [filterChannel, setFilterChannel] = useState("Tất cả");

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setData(generateMockRevenueData());
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [dateRange, filterChannel]);

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setData(generateMockRevenueData());
      setLoading(false);
    }, 1000);
  };

  const handleExport = () => {
    alert("Export báo cáo thành công! (Mock)");
  };

  const COLORS = ["#10b981", "#3b82f6", "#8b5cf6", "#f59e0b"];

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-center py-12">
              <ArrowPathIcon className="w-8 h-8 text-gray-400 animate-spin" />
              <span className="ml-2 text-gray-500">Đang tải báo cáo...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!data)
    return <div className="p-6 bg-gray-50 min-h-screen">Không có dữ liệu</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Báo cáo doanh thu đa kênh
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Theo dõi doanh thu từ các kênh bán hàng (ngày 03/10/2025)
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleRefresh}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <ArrowPathIcon className="w-4 h-4" />
              Làm mới
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors shadow-sm"
            >
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Export
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative flex-1">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Tìm kiếm kênh hoặc sản phẩm..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 w-full"
              />
            </div>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option>7 ngày qua</option>
              <option>30 ngày qua</option>
              <option>Tháng này</option>
            </select>
            <select
              value={filterChannel}
              onChange={(e) => setFilterChannel(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            >
              <option>Tất cả</option>
              <option>Shopee</option>
              <option>Lazada</option>
              <option>Facebook</option>
              <option>Tiki</option>
            </select>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-green-600 rounded-lg">
                <CurrencyDollarIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Tổng doanh thu</p>
                <p className="text-3xl font-bold text-gray-900">
                  {data.total.toLocaleString()} VNĐ
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500">Tăng 12% so với tháng trước</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-blue-600 rounded-lg">
                <ShoppingBagIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Số kênh hoạt động</p>
                <p className="text-3xl font-bold text-gray-900">4</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              Tất cả kênh đều hoạt động tốt
            </p>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 bg-purple-600 rounded-lg">
                <ChartBarIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Kênh hàng đầu</p>
                <p className="text-3xl font-bold text-gray-900">Shopee</p>
              </div>
            </div>
            <p className="text-sm text-gray-500">Chiếm 35% tổng doanh thu</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <ChartBarIcon className="w-5 h-5 text-gray-500" />
              Doanh thu theo kênh
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data.channelData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip
                  formatter={(value) => [`${value.toLocaleString()} VNĐ`]}
                />
                <Legend />
                <Bar dataKey="value" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <ChartBarIcon className="w-5 h-5 text-gray-500" />
              Phân bổ theo kênh
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data.channelData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {data.channelData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value.toLocaleString()} VNĐ`]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <ChartBarIcon className="w-5 h-5 text-gray-500" />
            Xu hướng doanh thu theo thời gian
          </h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data.timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="Shopee" stroke="#10b981" />
              <Line type="monotone" dataKey="Lazada" stroke="#3b82f6" />
              <Line type="monotone" dataKey="Facebook" stroke="#8b5cf6" />
              <Line type="monotone" dataKey="Tiki" stroke="#f59e0b" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Insights */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Nhận xét & Đề xuất
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-600 rounded-lg mt-0.5">
                  <ExclamationTriangleIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Kênh Shopee dẫn đầu
                  </h4>
                  <p className="text-sm text-gray-600">
                    Với 35% tổng doanh thu, tập trung tối ưu hóa quảng cáo trên
                    Shopee để duy trì tăng trưởng.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-600 rounded-lg mt-0.5">
                  <ChartBarIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    Tăng trưởng ổn định
                  </h4>
                  <p className="text-sm text-gray-600">
                    Doanh thu tăng 12% so với tuần trước. Tiếp tục theo dõi
                    Facebook để cải thiện hiệu suất.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BaoCaoDoanhThuDaKenh;
