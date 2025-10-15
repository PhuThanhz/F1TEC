import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { ChartBarIcon } from "@heroicons/react/24/outline";
import {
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
  UserIcon,
  PrinterIcon,
  XMarkIcon,
  FunnelIcon,
  ChevronDownIcon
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
  const currentDate = "2025-10-06";
  const [viewMode, setViewMode] = useState("list"); // "list" or "create"
  const [records, setRecords] = useState([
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
      date: "2025-10-04",
      status: "Chờ duyệt",
      differenceRate: 1.2,
      differenceValue: 200000
    },
    {
      id: 3,
      code: "INVCHK003",
      warehouse: "Kho Đà Nẵng",
      checker: "Lê Văn C",
      date: "2025-10-03",
      status: "Nháp",
      differenceRate: 0.8,
      differenceValue: -150000
    }
  ]);

  const [filteredRecords, setFilteredRecords] = useState(records);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWarehouse, setSelectedWarehouse] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const warehouses = ["Kho Hà Nội", "Kho TP.HCM", "Kho Đà Nẵng"];
  const statuses = ["Nháp", "Chờ duyệt", "Hoàn tất"];

  // For create form
  const [formData, setFormData] = useState({
    code: "",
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
        note: "",
        price: 10000
      },
      {
        sku: "SKU002",
        name: "Quần jeans",
        systemQty: 50,
        actualQty: "",
        difference: 0,
        note: "",
        price: 20000
      },
      {
        sku: "SKU003",
        name: "Giày sneaker",
        systemQty: 75,
        actualQty: "",
        difference: 0,
        note: "",
        price: 15000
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
      const matchesFromDate =
        !fromDate || new Date(r.date) >= new Date(fromDate);
      const matchesToDate = !toDate || new Date(r.date) <= new Date(toDate);
      return (
        matchesSearch &&
        matchesWarehouse &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    });
    setFilteredRecords(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [
    searchTerm,
    selectedWarehouse,
    selectedStatus,
    fromDate,
    toDate,
    records
  ]);

  const totalChecks = records.length;

  // Aggregate chart data by warehouse (average difference rate)
  const uniqueWarehouses = [
    ...new Set(filteredRecords.map((r) => r.warehouse))
  ];
  const chartData = {
    labels: uniqueWarehouses,
    datasets: [
      {
        label: "Chênh lệch (%)",
        data: uniqueWarehouses.map((warehouse) => {
          const warehouseRecords = filteredRecords.filter(
            (r) => r.warehouse === warehouse
          );
          return warehouseRecords.length > 0
            ? warehouseRecords.reduce((sum, r) => sum + r.differenceRate, 0) /
                warehouseRecords.length
            : 0;
        }),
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
    const totalSystem = formData.products.reduce(
      (sum, p) => sum + p.systemQty,
      0
    );
    const totalActual = formData.products.reduce(
      (sum, p) => sum + (parseInt(p.actualQty) || 0),
      0
    );
    const diffQty = totalActual - totalSystem;
    const totalValue = formData.products.reduce(
      (sum, p) => sum + p.systemQty * p.price,
      0
    );
    const avgUnitPrice = totalSystem ? totalValue / totalSystem : 0;
    const differenceValue = diffQty * avgUnitPrice;
    const differenceRate = totalSystem
      ? Math.abs((diffQty / totalSystem) * 100)
      : 0;
    const newRecord = {
      id: Date.now(),
      code: formData.code || `INVCHK${Date.now().toString().slice(-6)}`,
      warehouse: formData.warehouse,
      checker: "User Current",
      date: formData.date,
      status: formData.status,
      differenceRate,
      differenceValue
    };
    setRecords([...records, newRecord]);
    setViewMode("list");
  };

  const handleApprove = (id) => {
    setRecords(
      records.map((r) => (r.id === id ? { ...r, status: "Hoàn tất" } : r))
    );
  };

  const handlePrint = (id) => {
    const record = records.find((r) => r.id === id);
    alert(`In biên bản ${record.code} (Mock)`);
  };

  const handleExport = () => {
    alert("Xuất Excel/PDF (Mock)");
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedWarehouse("");
    setSelectedStatus("");
    setFromDate("");
    setToDate("");
  };

  if (viewMode === "create") {
    return (
      <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
        <div className="max-w-4xl mx-auto">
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
                    Mã biên bản
                  </label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) =>
                      setFormData({ ...formData, code: e.target.value })
                    }
                    placeholder="Tự động hoặc nhập thủ công"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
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

  // List view
  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <h1 className="text-3xl font-bold text-gray-900">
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
                type="text"
                placeholder="Tìm theo mã, người kiểm kê..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filters - Collapsible */}
          {showFilters && (
            <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="warehouse-filter"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Kho
                  </label>
                  <select
                    id="warehouse-filter"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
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
                </div>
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
                <div className="space-y-2">
                  <label
                    htmlFor="from-date"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Từ ngày
                  </label>
                  <input
                    id="from-date"
                    type="date"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="to-date"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Đến ngày
                  </label>
                  <input
                    id="to-date"
                    type="date"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                  />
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Bảng danh sách */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
                <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Danh sách biên bản kiểm kê ({filteredRecords.length})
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
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Mã biên bản
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Kho
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Người kiểm kê
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Ngày kiểm kê
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Trạng thái
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Chênh lệch (%)
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Giá trị chênh lệch
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Hành động
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredRecords.map((r) => (
                        <tr
                          key={r.id}
                          className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {r.code}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <BuildingOfficeIcon className="w-4 h-4 text-blue-500" />
                              {r.warehouse}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <UserIcon className="w-4 h-4 text-green-500" />
                              {r.checker}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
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
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {r.differenceRate}%
                          </td>
                          <td
                            className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${getDifferenceColor(
                              r.differenceValue
                            )}`}
                          >
                            {r.differenceValue.toLocaleString()} VNĐ
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2 text-right">
                            {r.status === "Chờ duyệt" && (
                              <button
                                onClick={() => handleApprove(r.id)}
                                className="flex items-center gap-1 text-green-600 hover:text-green-900 px-2 py-1 rounded hover:bg-green-50 transition-colors"
                              >
                                <CheckIcon className="w-3 h-3" />
                                Duyệt
                              </button>
                            )}
                            <button
                              onClick={() => handlePrint(r.id)}
                              className="flex items-center gap-1 text-blue-600 hover:text-blue-900 px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                            >
                              <PrinterIcon className="w-3 h-3" />
                              In
                            </button>
                            <button
                              onClick={() =>
                                alert(`Chi tiết biên bản ${r.code} (Mock)`)
                              }
                              className="flex items-center gap-1 text-indigo-600 hover:text-indigo-900 px-2 py-1 rounded hover:bg-indigo-50 transition-colors"
                            >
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
                  <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
                    <DocumentIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Không có biên bản kiểm kê nào
                    </h3>
                    <p className="text-gray-500">
                      Hãy thử thay đổi bộ lọc hoặc tạo biên bản mới để bắt đầu.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Biểu đồ báo cáo */}
            <div>
              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 h-96">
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
    </div>
  );
};

export default InventoryCheckPage;
