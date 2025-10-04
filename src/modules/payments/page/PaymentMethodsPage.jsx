import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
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
  Bar
} from "recharts";
import {
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  XMarkIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  MagnifyingGlassIcon
} from "@heroicons/react/24/outline";
import PaymentMethodForm from "../components/PaymentMethodForm"; // Import từ file riêng

// Mock data cho phương thức thanh toán
const generateMockMethods = () => [
  {
    id: 1,
    name: "COD (Thanh toán khi nhận hàng)",
    type: "COD",
    logo: "https://via.placeholder.com/50x30?text=COD",
    fee: 0,
    active: true,
    priority: 1,
    connectionError: false
  },
  {
    id: 2,
    name: "Chuyển khoản ngân hàng",
    type: "BANK_TRANSFER",
    logo: "https://via.placeholder.com/50x30?text=BANK",
    fee: 0.5,
    active: true,
    priority: 2,
    connectionError: false
  },
  {
    id: 3,
    name: "Ví điện tử (Momo)",
    type: "WALLET",
    logo: "https://via.placeholder.com/50x30?text=MOMO",
    fee: 1.5,
    active: true,
    priority: 3,
    connectionError: true
  },
  {
    id: 4,
    name: "Cổng thanh toán (VNPay)",
    type: "GATEWAY",
    logo: "https://via.placeholder.com/50x30?text=VNPAY",
    fee: 2,
    active: false,
    priority: 4,
    connectionError: false
  },
  {
    id: 5,
    name: "Thẻ nội địa / quốc tế (Visa, MasterCard)",
    type: "CARD",
    logo: "https://via.placeholder.com/50x30?text=CARD",
    fee: 2.9,
    active: true,
    priority: 5,
    connectionError: false
  }
];

// Mock data cho báo cáo (30 ngày gần nhất)
const generateMockReportData = () => {
  const labels = ["Th9/2025", "Th8/2025", "Th7/2025"];
  return labels.map((month, idx) => ({
    month,
    COD: 60 - idx * 5,
    BANK_TRANSFER: 10 + idx * 2,
    WALLET: 20 - idx * 3,
    GATEWAY: 5 + idx,
    CARD: 5
  }));
};

const revenueData = [
  { method: "COD", revenue: 500000000 },
  { method: "BANK_TRANSFER", revenue: 100000000 },
  { method: "WALLET", revenue: 200000000 },
  { method: "GATEWAY", revenue: 50000000 },
  { method: "CARD", revenue: 50000000 }
];

const PaymentMethodsPage = () => {
  const [methods, setMethods] = useState(generateMockMethods());
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("Tất cả");
  const [activeTab, setActiveTab] = useState("list");
  const [currentView, setCurrentView] = useState("list"); // "list", "add", "edit"
  const [editingMethod, setEditingMethod] = useState(null);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [reportData, setReportData] = useState(generateMockReportData());
  const [period, setPeriod] = useState("30ngay"); // 30ngay or quy

  const typeOptions = [
    { value: "COD", label: "COD (Thanh toán khi nhận hàng)" },
    { value: "BANK_TRANSFER", label: "Chuyển khoản ngân hàng" },
    { value: "WALLET", label: "Ví điện tử (Momo, ZaloPay, ShopeePay…)" },
    {
      value: "GATEWAY",
      label: "Cổng thanh toán (VNPay, OnePay, Stripe, PayPal…)"
    },
    { value: "CARD", label: "Thẻ nội địa / quốc tế (ATM, Visa, MasterCard)" }
  ];

  // Filter methods
  useEffect(() => {
    let filtered = generateMockMethods();
    if (searchTerm) {
      filtered = filtered.filter(
        (m) =>
          m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.type.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (filterType !== "Tất cả") {
      filtered = filtered.filter((m) => m.type === filterType);
    }
    setMethods(filtered);
  }, [searchTerm, filterType]);

  // Simulate API fetch
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setMethods(generateMockMethods());
      setLoading(false);
    }, 1000);
  }, []);

  const handleToggleStatus = (id) => {
    if (!window.confirm("Xác nhận thay đổi trạng thái?")) return;
    setMethods((prev) =>
      prev.map((m) => (m.id === id ? { ...m, active: !m.active } : m))
    );
    toast.success("Cập nhật trạng thái thành công!");
  };

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;
    const draggedMethod = methods[draggedIndex];
    const updated = [...methods];
    updated.splice(draggedIndex, 1);
    updated.splice(dropIndex, 0, draggedMethod);
    const prioritized = updated.map((m, idx) => ({ ...m, priority: idx + 1 }));
    setMethods(prioritized);
    setDraggedIndex(null);
    toast.success("Cập nhật ưu tiên thành công!");
  };

  const startCreating = () => {
    setCurrentView("add");
  };

  const handleEditMethod = (method) => {
    setEditingMethod(method);
    setCurrentView("edit");
  };

  const handleBackToList = () => {
    setCurrentView("list");
    setEditingMethod(null);
  };

  const handleSaveMethod = (updatedMethod) => {
    if (updatedMethod.id) {
      // Edit
      setMethods((prev) =>
        prev.map((m) => (m.id === updatedMethod.id ? updatedMethod : m))
      );
    } else {
      // Add
      setMethods((prev) => [
        ...prev,
        { ...updatedMethod, id: Date.now(), priority: prev.length + 1 }
      ]);
    }
    handleBackToList();
  };

  const handleDelete = (id) => {
    if (!window.confirm("Xác nhận xóa phương thức?")) return;
    setMethods((prev) => prev.filter((m) => m.id !== id));
    toast.success("Xóa thành công!");
  };

  // Cảnh báo lỗi kết nối
  useEffect(() => {
    const errorMethods = methods.filter((m) => m.connectionError);
    if (errorMethods.length > 0) {
      toast.warning(
        `Cảnh báo: ${errorMethods.length} phương thức có lỗi kết nối API!`
      );
    }
  }, [methods]);

  const chartData = reportData.map((item) => ({
    month: item.month,
    usage:
      [
        item.COD,
        item.BANK_TRANSFER,
        item.WALLET,
        item.GATEWAY,
        item.CARD
      ].reduce((a, b) => a + b, 0) / 100, // Normalize
    COD: item.COD,
    BANK_TRANSFER: item.BANK_TRANSFER,
    WALLET: item.WALLET,
    GATEWAY: item.GATEWAY,
    CARD: item.CARD
  }));

  if (loading) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Đang tải dữ liệu...</p>
        </div>
      </div>
    );
  }

  if (currentView !== "list") {
    return (
      <PaymentMethodForm
        method={currentView === "edit" ? editingMethod : null}
        onSave={handleSaveMethod}
        onBack={handleBackToList}
      />
    );
  }

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold text-gray-900">
              Quản lý phương thức thanh toán - Lotus Group
            </h1>
            <button
              onClick={startCreating}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <PlusIcon className="w-4 h-4" />
              Thêm phương thức mới
            </button>
          </div>

          {/* Tabs */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { id: "list", label: "Danh sách" },
                { id: "config", label: "Cấu hình" },
                { id: "report", label: "Báo cáo" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? "border-blue-500 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {activeTab === "list" && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Tìm theo tên hoặc loại..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option>Tất cả</option>
                  {typeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <button
                  onClick={() => window.location.reload()}
                  className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ArrowPathIcon className="w-4 h-4" />
                  Làm mới
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Logo
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tên phương thức
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Loại
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Phí (%)
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Trạng thái
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ưu tiên
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {methods.map((method, index) => (
                      <tr
                        key={method.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, index)}
                        className={`hover:bg-gray-50 transition-colors ${
                          draggedIndex === index ? "bg-yellow-50" : ""
                        }`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <img
                            src={method.logo}
                            alt={method.name}
                            className="w-10 h-6 rounded object-cover"
                          />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                          {method.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {method.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {method.fee}%
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={method.active}
                              onChange={() => handleToggleStatus(method.id)}
                              className="sr-only peer"
                            />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                          </label>
                          {method.connectionError && (
                            <div className="flex items-center gap-1 mt-1 text-xs text-yellow-600">
                              <ExclamationTriangleIcon className="w-3 h-3" />
                              <span>Lỗi kết nối API</span>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {method.priority}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button
                            onClick={() => handleEditMethod(method)}
                            className="p-1 text-blue-600 hover:text-blue-900 transition-colors"
                          >
                            <PencilIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(method.id)}
                            className="p-1 text-red-600 hover:text-red-900 transition-colors"
                          >
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "config" && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">
                Cấu hình phương thức
              </h2>
              <p className="mb-6 text-gray-600">
                Chọn phương thức để cấu hình chi tiết hoặc thêm mới.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                {methods.slice(0, 3).map((method) => (
                  <div
                    key={method.id}
                    className="border border-gray-200 rounded-xl p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <img
                      src={method.logo}
                      alt={method.name}
                      className="w-16 h-10 mx-auto mb-3 rounded object-cover"
                    />
                    <h3 className="font-medium text-gray-900 mb-2">
                      {method.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">{method.type}</p>
                    <button
                      onClick={() => handleEditMethod(method)}
                      className="w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Cấu hình
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={startCreating}
                className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Thêm phương thức mới
              </button>
            </div>
          )}

          {activeTab === "report" && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">
                  Báo cáo & Thống kê
                </h2>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="30ngay">30 ngày</option>
                  <option value="quy">Quý</option>
                </select>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Tỷ lệ sử dụng */}
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900">
                    Tỷ lệ sử dụng (%)
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="method" />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => [
                          `${value.toLocaleString()}đ`,
                          "Doanh thu"
                        ]}
                      />
                      <Legend />
                      <Bar dataKey="revenue" fill="#3B82F6" name="Doanh thu" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                {/* Biểu đồ thời gian */}
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900">
                    Mức độ sử dụng theo thời gian
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="COD"
                        stroke="#3B82F6"
                        name="COD"
                      />
                      <Line
                        type="monotone"
                        dataKey="WALLET"
                        stroke="#10B981"
                        name="Ví điện tử"
                      />
                      <Line
                        type="monotone"
                        dataKey="CARD"
                        stroke="#F59E0B"
                        name="Thẻ"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="mt-6 p-6 bg-gray-50 rounded-xl">
                <h4 className="font-medium mb-3 text-gray-900">Tóm tắt</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>COD: 60% đơn hàng, 500tr VND doanh thu</li>
                  <li>Ví điện tử: 20% đơn hàng, 200tr VND</li>
                  <li>Thẻ: 5% đơn hàng, 50tr VND</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodsPage;
