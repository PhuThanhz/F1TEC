import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { ChartBarIcon } from "@heroicons/react/24/outline";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";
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
  DocumentIcon,
  MapPinIcon,
  UserIcon,
  TruckIcon,
  XMarkIcon,
  PencilIcon,
  FunnelIcon,
  ChevronDownIcon
} from "@heroicons/react/24/outline";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Sub-component for Create Import Form
const CreateImportForm = ({
  onSubmit,
  onCancel,
  formData,
  setFormData,
  newProduct,
  setNewProduct,
  addProduct,
  removeProduct,
  calculateTotal
}) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
      <form onSubmit={onSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mã phiếu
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
              Kho nhập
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
              {["Kho Hà Nội", "Kho TP.HCM", "Kho Đà Nẵng"].map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nhà cung cấp
            </label>
            <select
              value={formData.supplier}
              onChange={(e) =>
                setFormData({ ...formData, supplier: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              required
            >
              <option value="">Chọn NCC</option>
              {["NCC A", "NCC B", "NCC C"].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ngày nhập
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
            Ghi chú
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) =>
              setFormData({ ...formData, notes: e.target.value })
            }
            className="w-full border border-gray-300 rounded-lg p-3 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
            rows={3}
            placeholder="Ghi chú thêm về lô hàng..."
          />
        </div>
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <DocumentIcon className="w-5 h-5 text-gray-500" />
            Danh sách sản phẩm
          </h3>
          <div className="space-y-4">
            {/* Add new product form - Fixed alignment with consistent structure */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
              <h4 className="text-sm font-medium text-gray-700 mb-3">
                Thêm sản phẩm mới
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                <div className="md:col-span-1">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    SKU
                  </label>
                  <input
                    type="text"
                    placeholder="Mã SKU"
                    value={newProduct.sku}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, sku: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Tên sản phẩm
                  </label>
                  <input
                    type="text"
                    placeholder="Tên hàng hóa"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Số lượng
                  </label>
                  <input
                    type="number"
                    placeholder="SL"
                    value={newProduct.quantity}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, quantity: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Đơn vị
                  </label>
                  <input
                    type="text"
                    placeholder="Cái/kg/hộp"
                    value={newProduct.unit}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, unit: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                </div>
                <div className="flex gap-2 md:col-span-1">
                  <input
                    type="number"
                    placeholder="Đơn giá (VNĐ)"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, price: e.target.value })
                    }
                    className="flex-1 border border-gray-300 rounded p-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={addProduct}
                    className="bg-blue-600 text-white px-3 py-2 rounded hover:bg-blue-700 transition-colors whitespace-nowrap"
                  >
                    Thêm
                  </button>
                </div>
              </div>
            </div>
            {/* Products table */}
            {formData.products.length > 0 && (
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SKU
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tên
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SL
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        ĐVT
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Đơn giá
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Thành tiền
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hành động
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
                          {p.quantity}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {p.unit}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {p.price.toLocaleString()} VNĐ
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900 font-medium">
                          {(p.quantity * p.price).toLocaleString()} VNĐ
                        </td>
                        <td className="px-4 py-3 text-sm">
                          <button
                            onClick={() => removeProduct(index)}
                            className="text-red-600 hover:text-red-900 flex items-center gap-1"
                          >
                            <XMarkIcon className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
          <div className="mt-6 text-right">
            <p className="text-xl font-bold text-gray-900">
              Tổng giá trị: {calculateTotal().toLocaleString()} VNĐ
            </p>
          </div>
        </div>
        <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Hủy
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Lưu phiếu
          </button>
        </div>
      </form>
    </div>
  );
};

const ImportPage = () => {
  const [viewMode, setViewMode] = useState("list"); // "list" or "create"
  const [vouchers, setVouchers] = useState([
    {
      id: 1,
      code: "INV001",
      date: "2025-10-01",
      warehouse: "Kho Hà Nội",
      supplier: "NCC A",
      creator: "Nguyễn Văn A",
      status: "Hoàn tất",
      totalValue: 5000000,
      notes: "Nhập hàng mùa vụ"
    },
    {
      id: 2,
      code: "INV002",
      date: "2025-09-30",
      warehouse: "Kho TP.HCM",
      supplier: "NCC B",
      creator: "Trần Thị B",
      status: "Chờ duyệt",
      totalValue: 7500000,
      notes: "Hàng dễ vỡ"
    },
    {
      id: 3,
      code: "INV003",
      date: "2025-09-29",
      warehouse: "Kho Đà Nẵng",
      supplier: "NCC C",
      creator: "Lê Văn C",
      status: "Nháp",
      totalValue: 3000000,
      notes: ""
    }
  ]);

  const [filteredVouchers, setFilteredVouchers] = useState(vouchers);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWarehouse, setSelectedWarehouse] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const warehouses = ["Kho Hà Nội", "Kho TP.HCM", "Kho Đà Nẵng"];
  const suppliers = ["NCC A", "NCC B", "NCC C"];
  const statuses = ["Nháp", "Chờ duyệt", "Hoàn tất"];

  // For create form
  const [formData, setFormData] = useState({
    code: "", // Mã phiếu (tự động generate hoặc manual)
    warehouse: "",
    supplier: "",
    date: new Date().toISOString().split("T")[0],
    notes: "",
    products: [],
    status: "Nháp"
  });
  const [newProduct, setNewProduct] = useState({
    sku: "",
    name: "",
    quantity: "",
    unit: "", // Đơn vị tính (e.g., cái, kg)
    price: "" // Đơn giá
  });

  const handleFilterChange = () => {
    const filtered = vouchers.filter((v) => {
      const matchesSearch =
        v.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.supplier.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.creator.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.notes.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesWarehouse =
        !selectedWarehouse || v.warehouse === selectedWarehouse;
      const matchesSupplier =
        !selectedSupplier || v.supplier === selectedSupplier;
      const matchesStatus = !selectedStatus || v.status === selectedStatus;
      const matchesFromDate =
        !fromDate || new Date(v.date) >= new Date(fromDate);
      const matchesToDate = !toDate || new Date(v.date) <= new Date(toDate);
      return (
        matchesSearch &&
        matchesWarehouse &&
        matchesSupplier &&
        matchesStatus &&
        matchesFromDate &&
        matchesToDate
      );
    });
    setFilteredVouchers(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [
    searchTerm,
    selectedWarehouse,
    selectedSupplier,
    selectedStatus,
    fromDate,
    toDate,
    vouchers
  ]);

  const totalVouchers = vouchers.length;
  const totalValue = vouchers.reduce((sum, v) => sum + v.totalValue, 0);
  const topProducts = [
    "Sản phẩm A: 1000 cái",
    "Sản phẩm B: 800 kg",
    "Sản phẩm C: 600 hộp"
  ]; // Sample

  const chartData = {
    labels: filteredVouchers.map((v) => v.supplier),
    datasets: [
      {
        label: "Giá trị nhập (VNĐ)",
        data: filteredVouchers.map((v) => v.totalValue),
        backgroundColor: [
          "rgba(59, 130, 246, 0.6)",
          "rgba(34, 197, 94, 0.6)",
          "rgba(251, 191, 36, 0.6)"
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

  const addProduct = () => {
    if (
      newProduct.sku &&
      newProduct.name &&
      newProduct.quantity &&
      newProduct.unit &&
      newProduct.price
    ) {
      const product = {
        ...newProduct,
        quantity: parseInt(newProduct.quantity),
        price: parseFloat(newProduct.price)
      };
      setFormData({ ...formData, products: [...formData.products, product] });
      setNewProduct({ sku: "", name: "", quantity: "", unit: "", price: "" });
    }
  };

  const removeProduct = (index) => {
    const updatedProducts = formData.products.filter((_, i) => i !== index);
    setFormData({ ...formData, products: updatedProducts });
  };

  const calculateTotal = () => {
    return formData.products.reduce((sum, p) => sum + p.quantity * p.price, 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newVoucher = {
      ...formData,
      id: Date.now(),
      code: formData.code || `INV${Date.now().toString().slice(-6)}`,
      creator: "User Current", // Giả lập
      totalValue: calculateTotal(),
      date: formData.date
    };
    setVouchers([...vouchers, newVoucher]);
    setViewMode("list");
  };

  const handleApprove = (id) => {
    setVouchers(
      vouchers.map((v) => (v.id === id ? { ...v, status: "Hoàn tất" } : v))
    );
  };

  const handlePrint = (id) => {
    const voucher = vouchers.find((v) => v.id === id);
    alert(`In phiếu ${voucher.code} (Mock)`);
  };

  const handleExport = () => {
    alert("Xuất Excel/PDF (Mock)");
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedWarehouse("");
    setSelectedSupplier("");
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
              Tạo phiếu nhập kho mới
            </h1>
          </div>
          <CreateImportForm
            onSubmit={handleSubmit}
            onCancel={() => setViewMode("list")}
            formData={formData}
            setFormData={setFormData}
            newProduct={newProduct}
            setNewProduct={setNewProduct}
            addProduct={addProduct}
            removeProduct={removeProduct}
            calculateTotal={calculateTotal}
          />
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
              Quản lý nhập kho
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
                Tạo phiếu mới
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
                placeholder="Tìm theo mã, NCC, người lập, ghi chú..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filters - Collapsible */}
          {showFilters && (
            <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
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
                    htmlFor="supplier-filter"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Nhà cung cấp
                  </label>
                  <select
                    id="supplier-filter"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={selectedSupplier}
                    onChange={(e) => setSelectedSupplier(e.target.value)}
                  >
                    <option value="">Tất cả NCC</option>
                    {suppliers.map((s) => (
                      <option key={s} value={s}>
                        {s}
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
                    Danh sách phiếu nhập ({filteredVouchers.length})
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
                          Mã phiếu
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Ngày nhập
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Kho
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          NCC
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Người lập
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Trạng thái
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Giá trị
                        </th>
                        <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                          Hành động
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredVouchers.map((v) => (
                        <tr
                          key={v.id}
                          className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {v.code}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            {v.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <BuildingOfficeIcon className="w-4 h-4 text-blue-500" />
                              {v.warehouse}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <TruckIcon className="w-4 h-4 text-indigo-500" />
                              {v.supplier}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <UserIcon className="w-4 h-4 text-green-500" />
                              {v.creator}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                                v.status
                              )}`}
                            >
                              {v.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                            {v.totalValue.toLocaleString()} VNĐ
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2 text-right">
                            {v.status === "Chờ duyệt" && (
                              <button
                                onClick={() => handleApprove(v.id)}
                                className="flex items-center gap-1 text-green-600 hover:text-green-900 px-2 py-1 rounded hover:bg-green-50 transition-colors"
                              >
                                <CheckIcon className="w-3 h-3" />
                                Duyệt
                              </button>
                            )}
                            <button
                              onClick={() => handlePrint(v.id)}
                              className="flex items-center gap-1 text-blue-600 hover:text-blue-900 px-2 py-1 rounded hover:bg-blue-50 transition-colors"
                            >
                              <PrinterIcon className="w-3 h-3" />
                              In
                            </button>
                            <button
                              onClick={() =>
                                alert(`Chi tiết phiếu ${v.code} (Mock)`)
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
                {filteredVouchers.length === 0 && (
                  <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
                    <DocumentIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Không có phiếu nhập nào
                    </h3>
                    <p className="text-gray-500">
                      Hãy thử thay đổi bộ lọc hoặc tạo phiếu mới để bắt đầu.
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
                  Báo cáo theo NCC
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

export default ImportPage;
