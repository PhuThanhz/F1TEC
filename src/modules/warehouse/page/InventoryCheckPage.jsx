import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  ChartBarIcon,
  PlusIcon,
  ArrowLeftIcon,
  MagnifyingGlassIcon,
  DocumentIcon,
  ClipboardDocumentCheckIcon,
  CurrencyDollarIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  CheckIcon,
  BuildingOfficeIcon,
  UserIcon
} from "@heroicons/react/24/outline";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const InventoryCheckPage = () => {
  const currentDate = "2025-10-02";
  const [viewMode, setViewMode] = useState("list"); // "list" or "create"
  const [records] = useState([
    {
      id: 1,
      code: "INVCHK001",
      warehouse: "Kho Hà Nội",
      checker: "Nguyễn Văn A",
      date: currentDate,
      status: "Hoàn tất",
      differenceRate: 2.5,
      differenceValue: -500000
    },
    {
      id: 2,
      code: "INVCHK002",
      warehouse: "Kho TP.HCM",
      checker: "Trần Thị B",
      date: "2025-09-30",
      status: "Chờ duyệt",
      differenceRate: 1.2,
      differenceValue: 200000
    },
    {
      id: 3,
      code: "INVCHK003",
      warehouse: "Kho Đà Nẵng",
      checker: "Lê Văn C",
      date: "2025-09-29",
      status: "Nháp",
      differenceRate: 0.8,
      differenceValue: -150000
    }
  ]);

  const [filteredRecords, setFilteredRecords] = useState(records);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWarehouse, setSelectedWarehouse] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");

  const warehouses = ["Kho Hà Nội", "Kho TP.HCM", "Kho Đà Nẵng"];
  const statuses = ["Nháp", "Chờ duyệt", "Hoàn tất"];

  // For create form
  const [formData, setFormData] = useState({
    warehouse: "",
    date: currentDate,
    notes: "",
    status: "Nháp",
    products: [
      {
        sku: "SKU001",
        name: "Áo thun",
        systemQty: 100,
        actualQty: "",
        difference: 0,
        note: ""
      },
      {
        sku: "SKU002",
        name: "Quần jeans",
        systemQty: 50,
        actualQty: "",
        difference: 0,
        note: ""
      },
      {
        sku: "SKU003",
        name: "Giày sneaker",
        systemQty: 75,
        actualQty: "",
        difference: 0,
        note: ""
      }
    ]
  });

  const handleFilterChange = () => {
    const filtered = records.filter((r) => {
      const matchesSearch =
        r.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.checker.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesWarehouse =
        !selectedWarehouse || r.warehouse === selectedWarehouse;
      const matchesStatus = !selectedStatus || r.status === selectedStatus;
      return matchesSearch && matchesWarehouse && matchesStatus;
    });
    setFilteredRecords(filtered);
  };

  React.useEffect(() => {
    handleFilterChange();
  }, [searchTerm, selectedWarehouse, selectedStatus]);

  const totalChecks = records.length;
  const avgDifferenceRate = (
    records.reduce((sum, r) => sum + r.differenceRate, 0) / records.length
  ).toFixed(2);
  const totalDifferenceValue = records.reduce(
    (sum, r) => sum + r.differenceValue,
    0
  );

  const chartData = {
    labels: filteredRecords.map((r) => r.warehouse),
    datasets: [
      {
        label: "Chênh lệch (%)",
        data: filteredRecords.map((r) => r.differenceRate),
        backgroundColor: [
          "rgba(59, 130, 246, 0.5)",
          "rgba(34, 197, 94, 0.5)",
          "rgba(251, 191, 36, 0.5)"
        ],
        borderColor: [
          "rgba(59, 130, 246, 1)",
          "rgba(34, 197, 94, 1)",
          "rgba(251, 191, 36, 1)"
        ],
        borderWidth: 1
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Nháp":
        return "bg-gray-50 text-gray-700 border border-gray-200";
      case "Chờ duyệt":
        return "bg-yellow-50 text-yellow-700 border border-yellow-200";
      case "Hoàn tất":
        return "bg-green-50 text-green-700 border border-green-200";
      default:
        return "bg-gray-50 text-gray-700 border border-gray-200";
    }
  };

  const getDifferenceColor = (difference) => {
    if (difference > 0) return "text-green-600";
    if (difference < 0) return "text-red-600";
    return "text-gray-600";
  };

  const handleActualQtyChange = (index, value) => {
    const updatedProducts = [...formData.products];
    const actual = parseInt(value) || 0;
    const system = updatedProducts[index].systemQty;
    updatedProducts[index].actualQty = value;
    updatedProducts[index].difference = actual - system;
    setFormData({ ...formData, products: updatedProducts });
  };

  const handleProductNoteChange = (index, note) => {
    const updatedProducts = [...formData.products];
    updatedProducts[index].note = note;
    setFormData({ ...formData, products: updatedProducts });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate save and update inventory
    console.log("Submit form:", formData);
    setViewMode("list");
  };

  const handleApprove = (id) => {
    // Simulate approve and log
    console.log("Approve record:", id);
  };

  const handleExport = () => {
    // Simulate export
    console.log("Export to Excel/PDF");
  };

  if (viewMode === "create") {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setViewMode("list")}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-semibold text-gray-900">
              Tạo biên bản kiểm kê mới
            </h1>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kho kiểm kê
                  </label>
                  <select
                    value={formData.warehouse}
                    onChange={(e) =>
                      setFormData({ ...formData, warehouse: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  >
                    <option value="">Chọn kho</option>
                    {warehouses.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ngày kiểm kê
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng thái
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  >
                    <option value="Nháp">Nháp</option>
                    <option value="Chờ duyệt">Chờ duyệt</option>
                    <option value="Hoàn tất">Hoàn tất</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ghi chú chung
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  rows={3}
                  placeholder="Ghi chú thêm về buổi kiểm kê..."
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <DocumentIcon className="w-5 h-5 text-gray-500" />
                  Danh sách sản phẩm kiểm kê
                </h3>
                <div className="overflow-x-auto border border-gray-200 rounded-lg">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          SKU
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Tên sản phẩm
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Số lượng hệ thống
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Số lượng thực tế
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Chênh lệch
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Ghi chú
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {formData.products.map((p, index) => (
                        <tr key={index}>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {p.sku}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {p.name}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900">
                            {p.systemQty}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            <input
                              type="number"
                              value={p.actualQty}
                              onChange={(e) =>
                                handleActualQtyChange(index, e.target.value)
                              }
                              className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                          </td>
                          <td
                            className={`px-4 py-3 text-sm ${getDifferenceColor(
                              p.difference
                            )}`}
                          >
                            {p.difference}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            <input
                              type="text"
                              value={p.note}
                              onChange={(e) =>
                                handleProductNoteChange(index, e.target.value)
                              }
                              placeholder="Lý do chênh lệch..."
                              className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Lưu biên bản
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">
            Quản lý kiểm kê kho
          </h1>
          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors shadow-sm"
            >
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Xuất báo cáo
            </button>
            <button
              onClick={() => setViewMode("create")}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <PlusIcon className="w-4 h-4 text-white" />
              Tạo biên bản mới
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-center">
              <DocumentIcon className="w-8 h-8 text-blue-500 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Số lần kiểm kê trong kỳ
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalChecks}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-center">
              <ClipboardDocumentCheckIcon className="w-8 h-8 text-indigo-500 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Tỷ lệ chênh lệch trung bình
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {avgDifferenceRate}%
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-center">
              <CurrencyDollarIcon className="w-8 h-8 text-green-500 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Giá trị chênh lệch
                </p>
                <p
                  className={`text-2xl font-bold ${getDifferenceColor(
                    totalDifferenceValue
                  )}`}
                >
                  {totalDifferenceValue.toLocaleString()} VNĐ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Search */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex-1 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg focus-within:ring-1 focus-within:ring-blue-500">
              <MagnifyingGlassIcon className="w-4 h-4 text-blue-500" />
              <input
                type="text"
                placeholder="Tìm theo mã, người kiểm kê..."
                className="flex-1 px-2 py-1 border-0 focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              value={selectedWarehouse}
              onChange={(e) => setSelectedWarehouse(e.target.value)}
            >
              <option value="">Tất cả kho</option>
              {warehouses.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              {statuses.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Bảng danh sách */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  Danh sách biên bản kiểm kê
                </h3>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 text-gray-700 rounded text-sm hover:bg-gray-200 transition-colors"
                >
                  <ArrowDownTrayIcon className="w-4 h-4" />
                  Xuất
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Mã biên bản
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Kho
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Người kiểm kê
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ngày kiểm kê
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
                    {filteredRecords.map((r) => (
                      <tr
                        key={r.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {r.code}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <BuildingOfficeIcon className="w-4 h-4 text-blue-500" />
                            {r.warehouse}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex items-center gap-2">
                            <UserIcon className="w-4 h-4 text-green-500" />
                            {r.checker}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {r.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                              r.status
                            )}`}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          {r.status === "Chờ duyệt" && (
                            <button
                              onClick={() => handleApprove(r.id)}
                              className="flex items-center gap-1 text-green-600 hover:text-green-900 px-2 py-1 rounded hover:bg-green-50 transition-colors"
                            >
                              <CheckIcon className="w-3 h-3" />
                              Duyệt
                            </button>
                          )}
                          <button className="flex items-center gap-1 text-indigo-600 hover:text-indigo-900 px-2 py-1 rounded hover:bg-indigo-50 transition-colors">
                            <EyeIcon className="w-3 h-3" />
                            Chi tiết
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {filteredRecords.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  Không có biên bản kiểm kê phù hợp với bộ lọc
                </div>
              )}
            </div>
          </div>

          {/* Biểu đồ báo cáo */}
          <div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 h-96">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 flex items-center gap-2">
                <ChartBarIcon className="w-5 h-5 text-gray-500" />
                Thống kê chênh lệch theo kho
              </h3>
              <Bar
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { position: "top" },
                    title: { display: false }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      grid: { color: "rgba(0,0,0,0.05)" },
                      ticks: { color: "gray" }
                    },
                    x: { grid: { display: false } }
                  }
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InventoryCheckPage;
