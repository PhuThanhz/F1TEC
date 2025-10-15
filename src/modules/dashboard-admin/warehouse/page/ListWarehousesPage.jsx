import React, { useState } from "react";
import { Bar } from "react-chartjs-2";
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
  ArrowDownTrayIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  UserIcon,
  BuildingOfficeIcon,
  CubeIcon,
  ChartBarIcon,
  PencilIcon,
  EyeIcon,
  TrashIcon,
  CheckIcon,
  ExclamationTriangleIcon,
  ArrowLeftIcon,
  FunnelIcon,
  ChevronDownIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Add Warehouse Page Component
const AddWarehousePage = ({ onAddWarehouse, onBack }) => {
  const [formData, setFormData] = useState({
    code: "",
    name: "",
    address: "",
    manager: "",
    numSKUs: "",
    capacity: "",
    status: "Trung bình",
    region: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newInventory = `${formData.numSKUs} / ${formData.capacity}`;
    const newWarehouse = {
      id: Date.now(),
      code: formData.code,
      name: formData.name,
      address: formData.address,
      manager: formData.manager,
      numSKUs: parseInt(formData.numSKUs),
      inventory: newInventory,
      status: formData.status,
      region: formData.region
    };
    onAddWarehouse(newWarehouse);
    onBack();
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Thêm kho mới</h1>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mã kho
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên kho
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Địa chỉ
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quản lý
              </label>
              <input
                type="text"
                value={formData.manager}
                onChange={(e) =>
                  setFormData({ ...formData, manager: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số SKU
                </label>
                <input
                  type="number"
                  value={formData.numSKUs}
                  onChange={(e) =>
                    setFormData({ ...formData, numSKUs: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dung lượng
                </label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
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
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="Trống">Trống</option>
                <option value="Trung bình">Trung bình</option>
                <option value="Đầy">Đầy</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Khu vực
              </label>
              <select
                value={formData.region}
                onChange={(e) =>
                  setFormData({ ...formData, region: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="Hà Nội">Hà Nội</option>
                <option value="TP.HCM">TP.HCM</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <PlusIcon className="w-4 h-4 text-white" />
                Thêm kho
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

// Edit Warehouse Page Component (similar to Add, but prefilled)
const EditWarehousePage = ({ warehouse, onUpdate, onBack }) => {
  const [formData, setFormData] = useState({
    code: warehouse.code,
    name: warehouse.name,
    address: warehouse.address,
    manager: warehouse.manager,
    numSKUs: warehouse.numSKUs,
    capacity: warehouse.inventory.split(" / ")[1],
    status: warehouse.status,
    region: warehouse.region
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newInventory = `${formData.numSKUs} / ${formData.capacity}`;
    const updatedWarehouse = {
      ...warehouse,
      code: formData.code,
      name: formData.name,
      address: formData.address,
      manager: formData.manager,
      numSKUs: parseInt(formData.numSKUs),
      inventory: newInventory,
      status: formData.status,
      region: formData.region
    };
    onUpdate(updatedWarehouse);
    onBack();
  };

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">
            Sửa kho {warehouse.name}
          </h1>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mã kho
              </label>
              <input
                type="text"
                value={formData.code}
                onChange={(e) =>
                  setFormData({ ...formData, code: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tên kho
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Địa chỉ
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quản lý
              </label>
              <input
                type="text"
                value={formData.manager}
                onChange={(e) =>
                  setFormData({ ...formData, manager: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số SKU
                </label>
                <input
                  type="number"
                  value={formData.numSKUs}
                  onChange={(e) =>
                    setFormData({ ...formData, numSKUs: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dung lượng
                </label>
                <input
                  type="number"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                  className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  required
                />
              </div>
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
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="Trống">Trống</option>
                <option value="Trung bình">Trung bình</option>
                <option value="Đầy">Đầy</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Khu vực
              </label>
              <select
                value={formData.region}
                onChange={(e) =>
                  setFormData({ ...formData, region: e.target.value })
                }
                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                <option value="Hà Nội">Hà Nội</option>
                <option value="TP.HCM">TP.HCM</option>
                <option value="Đà Nẵng">Đà Nẵng</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <PencilIcon className="w-4 h-4 text-white" />
                Cập nhật
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const ListWarehousesPage = () => {
  const [warehouses, setWarehouses] = useState([
    {
      id: 1,
      location: "Kho trung gian",
      product: "Tã dán cạp Gr 7 - XL - 38 miếng - Default Title",
      group: "",
      size: "7 - XL",
      color: "38 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 0,
      add: 0,
      input: 0,
      price: 0,
      total: 0
    },
    {
      id: 2,
      location: "Kho trung gian",
      product: "Bình xịt PSU cốr 240ml - Default Title",
      group: "",
      size: "",
      color: "",
      sku: "",
      barcode: "",
      beginningInventory: 1,
      add: 0,
      input: 1,
      price: 0,
      total: 0
    },
    {
      id: 3,
      location: "Kho trung gian",
      product: "Bình xịt PSU cốr 240ml - Default Title",
      group: "",
      size: "",
      color: "",
      sku: "",
      barcode: "",
      beginningInventory: 0,
      add: 0,
      input: 0,
      price: 0,
      total: 0
    },
    {
      id: 4,
      location: "Kho trung gian",
      product: "Tã dán cạp Gr 7 - S - 38 miếng - Default Title",
      group: "",
      size: "7 - S",
      color: "38 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 0,
      add: 0,
      input: 0,
      price: 0,
      total: 0
    },
    {
      id: 5,
      location: "Kho Khách Hàng Đông",
      product: "Tã dán cạp Gr 7 - XL - 38 miếng - Default Title",
      group: "",
      size: "7 - XL",
      color: "38 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 0,
      add: 0,
      input: 0,
      price: 0,
      total: 0
    },
    {
      id: 6,
      location: "Kho Khách Hàng Đông",
      product: "Tã quần cạp Gr 7 - XL - 32 miếng - Default Title",
      group: "",
      size: "7 - XL",
      color: "32 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 201,
      add: 3,
      input: 198,
      price: 0,
      total: 0
    },
    {
      id: 7,
      location: "Kho Khách Hàng Đông",
      product: "Tã quần cạp Gr 7 - XL - 38 miếng - Default Title",
      group: "",
      size: "7 - XL",
      color: "38 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 200,
      add: 1,
      input: 199,
      price: 0,
      total: 0
    },
    {
      id: 8,
      location: "Kho Khách Hàng Đông",
      product: "Tã quần cạp Gr 7 - L - 42 miếng - Default Title",
      group: "",
      size: "7 - L",
      color: "42 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 200,
      add: 0,
      input: 200,
      price: 0,
      total: 0
    },
    {
      id: 9,
      location: "Kho Khách Hàng Đông",
      product: "Tã quần cạp Gr 7 - S - M - 48 miếng - Default Title",
      group: "",
      size: "7 - S - M",
      color: "48 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 200,
      add: 0,
      input: 200,
      price: 0,
      total: 0
    },
    {
      id: 10,
      location: "Kho Khách Hàng Đông",
      product: "Tã dán cạp Gr 7 - XL - 38 miếng - Default Title",
      group: "",
      size: "7 - XL",
      color: "38 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 201,
      add: 0,
      input: 201,
      price: 0,
      total: 0
    },
    {
      id: 11,
      location: "Kho Khách Hàng Đông",
      product: "Tã dán cạp Gr 7 - L - 42 miếng - Default Title",
      group: "",
      size: "7 - L",
      color: "42 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 200,
      add: 0,
      input: 200,
      price: 0,
      total: 0
    },
    {
      id: 12,
      location: "Kho Khách Hàng Đông",
      product: "Tã dán cạp Gr 7 - S - M - 46 miếng - Default Title",
      group: "",
      size: "7 - S - M",
      color: "46 miếng",
      sku: "",
      barcode: "",
      beginningInventory: 200,
      add: 0,
      input: 200,
      price: 0,
      total: 0
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("product");
  const [sortOrder, setSortOrder] = useState("asc");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Summary stats
  const totalQuantity = warehouses.reduce(
    (sum, item) => sum + item.beginningInventory,
    0
  );
  const totalSalesPrice = 8218940000;
  const totalValue = 2000000;
  const totalError = 8135940000;

  // Filter and sort logic
  let filteredWarehouses = warehouses.filter((wh) => {
    const matchesSearch =
      wh.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wh.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation =
      !selectedLocation || wh.location === selectedLocation;
    const matchesStatus = !selectedStatus || wh.status === selectedStatus;
    return matchesSearch && matchesLocation && matchesStatus;
  });

  filteredWarehouses.sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    if (
      sortBy === "beginningInventory" ||
      sortBy === "add" ||
      sortBy === "input" ||
      sortBy === "total"
    ) {
      aVal = parseInt(aVal);
      bVal = parseInt(bVal);
    }
    if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
    if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredWarehouses.length / itemsPerPage);
  const paginatedWarehouses = filteredWarehouses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Chart data
  const chartData = {
    labels: ["Kho trung gian", "Kho Khách Hàng Đông"],
    datasets: [
      {
        label: "Tồn kho",
        data: [5, 1200], // Mock data based on sums
        backgroundColor: ["rgba(239, 68, 68, 0.6)", "rgba(245, 158, 11, 0.6)"],
        borderColor: ["rgba(239, 68, 68, 1)", "rgba(245, 158, 11, 1)"],
        borderWidth: 1
      }
    ]
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Đầy":
        return "bg-red-50 text-red-700 border border-red-200";
      case "Trung bình":
        return "bg-yellow-50 text-yellow-700 border border-yellow-200";
      case "Trống":
        return "bg-green-50 text-green-700 border border-green-200";
      default:
        return "bg-gray-50 text-gray-700 border border-gray-200";
    }
  };

  // Handlers (simplified for inventory view)
  const handleAddWarehouse = (newWarehouse) => {
    setWarehouses([...warehouses, newWarehouse]);
    setIsAdding(false);
  };

  const handleUpdateWarehouse = (updatedWarehouse) => {
    setWarehouses(
      warehouses.map((wh) =>
        wh.id === updatedWarehouse.id ? updatedWarehouse : wh
      )
    );
    setEditingWarehouse(null);
  };

  const handleDeleteConfirm = (id) => {
    setDeleteConfirm(id);
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      setWarehouses(warehouses.filter((wh) => wh.id !== deleteConfirm));
    }
    setDeleteConfirm(null);
  };

  const handleSort = (key) => {
    if (sortBy === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(key);
      setSortOrder("asc");
    }
  };

  const handleExportReport = () => {
    alert("Xuất báo cáo tồn kho (Mock)");
  };

  const handleView = (warehouse) => {
    alert(`Xem chi tiết ${warehouse.product} (Mock)`);
  };

  const handleEdit = (warehouse) => {
    setEditingWarehouse(warehouse);
  };

  // Reset filters
  const resetFilters = () => {
    setSearchTerm("");
    setSelectedLocation("");
    setSelectedStatus("");
    setCurrentPage(1);
  };

  // Delete Confirm Modal
  const DeleteConfirmModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-sm w-full">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Xác nhận xóa
          </h3>
          <p className="text-gray-600 mb-4">
            Bạn có chắc chắn muốn xóa sản phẩm này? Hành động này không thể hoàn
            tác.
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => setDeleteConfirm(null)}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Hủy
            </button>
            <button
              onClick={confirmDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <TrashIcon className="w-4 h-4 inline mr-1" />
              Xóa
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  if (isAdding) {
    return (
      <AddWarehousePage
        onAddWarehouse={handleAddWarehouse}
        onBack={() => setIsAdding(false)}
      />
    );
  }

  if (editingWarehouse) {
    return (
      <EditWarehousePage
        warehouse={editingWarehouse}
        onUpdate={handleUpdateWarehouse}
        onBack={() => setEditingWarehouse(null)}
      />
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <h1 className="text-3xl font-bold text-gray-900">
              Chi tiết tồn kho
            </h1>
            <div className="flex gap-3">
              <button
                onClick={handleExportReport}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors shadow-sm"
              >
                <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
                Xuất file
              </button>
              <button
                onClick={() => setIsAdding(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
              >
                <PlusIcon className="w-4 h-4 text-white" />
                Thêm kho mới
              </button>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl font-bold text-gray-900">28.214</div>
              <div className="text-sm text-gray-500">TỔNG LƯỢNG TỒN</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl font-bold text-gray-900">
                8.218.940.000 ₫
              </div>
              <div className="text-sm text-gray-500">TỔNG GIÁ BÁN</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl font-bold text-gray-900">
                2.000.000 ₫
              </div>
              <div className="text-sm text-gray-500">TỔNG GIÁ TRỊ</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm text-center">
              <div className="text-2xl font-bold text-gray-900">
                8.135.940.000 ₫
              </div>
              <div className="text-sm text-gray-500">TỔNG LỖI NHẬN</div>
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
                placeholder="Tìm theo sản phẩm, kho..."
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filters - Collapsible */}
          {showFilters && (
            <div className="space-y-4 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="location-filter"
                    className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                  >
                    Kho
                  </label>
                  <select
                    id="location-filter"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                  >
                    <option value="">Tất cả kho</option>
                    <option value="Kho trung gian">Kho trung gian</option>
                    <option value="Kho Khách Hàng Đông">
                      Kho Khách Hàng Đông
                    </option>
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
                    <option value="Đầy">Kho đầy</option>
                    <option value="Trung bình">Kho trung bình</option>
                    <option value="Trống">Kho trống</option>
                  </select>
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
                    value={sortBy}
                    onChange={(e) => {
                      handleSort(e.target.value);
                    }}
                  >
                    <option value="product">Sản phẩm</option>
                    <option value="beginningInventory">Tồn đầu kỳ</option>
                    <option value="input">Nhập</option>
                    <option value="total">Tổng</option>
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

          {/* Main content - table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100">
              <h3 className="text-lg font-semibold text-gray-900">
                Danh sách sản phẩm tồn kho ({filteredWarehouses.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kho
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sản phẩm
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Gr
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Size
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Màu
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      SKU
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Barcode
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tồn đầu kỳ
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Cộng
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nhập
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Giá
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tổng
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {paginatedWarehouses.map((wh) => (
                    <tr
                      key={wh.id}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200"
                    >
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {wh.location}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-900 max-w-xs truncate">
                        {wh.product}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {wh.group}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {wh.size}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {wh.color}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {wh.sku}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {wh.barcode}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {wh.beginningInventory}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {wh.add}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {wh.input}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                        {wh.price} ₫
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {wh.total}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-sm text-gray-600">
                  Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{" "}
                  {Math.min(
                    currentPage * itemsPerPage,
                    filteredWarehouses.length
                  )}{" "}
                  của {filteredWarehouses.length} kết quả
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-2 border border-gray-300 text-gray-500 bg-white disabled:opacity-50 rounded hover:bg-gray-50 transition-colors"
                  >
                    Trước
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-2 border border-gray-300 text-sm font-medium rounded ${
                        currentPage === i + 1
                          ? "bg-gray-900 text-white"
                          : "bg-white text-gray-700 hover:bg-gray-50"
                      } transition-colors`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(p + 1, totalPages))
                    }
                    disabled={currentPage === totalPages}
                    className="px-3 py-2 border border-gray-300 text-gray-500 bg-white disabled:opacity-50 rounded hover:bg-gray-50 transition-colors"
                  >
                    Sau
                  </button>
                </div>
              </div>
            )}
            {filteredWarehouses.length === 0 && (
              <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
                <CubeIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Không có sản phẩm tồn kho nào
                </h3>
                <p className="text-gray-500">
                  Hãy thử thay đổi bộ lọc để bắt đầu.
                </p>
              </div>
            )}
          </div>
        </div>

        {deleteConfirm && <DeleteConfirmModal />}
      </div>
    </div>
  );
};

export default ListWarehousesPage;
