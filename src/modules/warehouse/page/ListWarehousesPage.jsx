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
  ArrowLeftIcon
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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">Thêm kho mới</h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-2xl mx-auto space-y-6">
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

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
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
      code: "WH001",
      name: "Kho Hà Nội",
      address: "123 Đường ABC, Hà Nội",
      manager: "Nguyễn Văn A",
      numSKUs: 150,
      inventory: "1,250 / 2,000",
      status: "Trung bình",
      region: "Hà Nội"
    },
    {
      id: 2,
      code: "WH002",
      name: "Kho TP.HCM",
      address: "456 Đường XYZ, TP.HCM",
      manager: "Trần Thị B",
      numSKUs: 200,
      inventory: "3,500 / 4,000",
      status: "Đầy",
      region: "TP.HCM"
    },
    {
      id: 3,
      code: "WH003",
      name: "Kho Đà Nẵng",
      address: "789 Đường DEF, Đà Nẵng",
      manager: "Lê Văn C",
      numSKUs: 100,
      inventory: "500 / 3,000",
      status: "Trống",
      region: "Đà Nẵng"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState(null);

  // Filter and sort logic (same as before)
  let filteredWarehouses = warehouses.filter((wh) => {
    const matchesSearch =
      wh.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wh.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wh.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wh.manager.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = !selectedRegion || wh.region === selectedRegion;
    const matchesStatus = !selectedStatus || wh.status === selectedStatus;
    return matchesSearch && matchesRegion && matchesStatus;
  });

  filteredWarehouses.sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    if (sortBy === "numSKUs") {
      aVal = parseInt(aVal);
      bVal = parseInt(bVal);
    } else if (sortBy === "inventory") {
      aVal = parseInt(a.inventory.split(" / ")[0].replace(/,/g, ""));
      bVal = parseInt(b.inventory.split(" / ")[0].replace(/,/g, ""));
    }
    if (aVal < bVal) return sortOrder === "asc" ? -1 : 1;
    if (aVal > bVal) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredWarehouses.length / itemsPerPage);
  const paginatedWarehouses = filteredWarehouses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // KPI (same)
  const totalWarehousesCount = warehouses.length;
  const totalSKUs = warehouses.reduce((sum, wh) => sum + wh.numSKUs, 0);
  const totalInventoryValue = 12500000;

  // Chart data with colors
  const chartData = {
    labels: filteredWarehouses.map((wh) => wh.name),
    datasets: [
      {
        label: "Tồn kho",
        data: filteredWarehouses.map((wh) =>
          parseInt(wh.inventory.split(" / ")[0].replace(/,/g, ""))
        ),
        backgroundColor: [
          "rgba(239, 68, 68, 0.6)", // Red for full
          "rgba(245, 158, 11, 0.6)", // Amber for medium
          "rgba(34, 197, 94, 0.6)" // Green for empty
          // Repeat or adjust based on data
        ],
        borderColor: [
          "rgba(239, 68, 68, 1)",
          "rgba(245, 158, 11, 1)",
          "rgba(34, 197, 94, 1)"
        ],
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

  // Handlers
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
    alert(`Xem chi tiết kho ${warehouse.name} (Mock)`);
  };

  const handleEdit = (warehouse) => {
    setEditingWarehouse(warehouse);
  };

  // Delete Confirm Modal (keep for now)
  const DeleteConfirmModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl max-w-sm w-full">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Xác nhận xóa
          </h3>
          <p className="text-gray-600 mb-4">
            Bạn có chắc chắn muốn xóa kho này? Hành động này không thể hoàn tác.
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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-900">
            Quản lý kho hàng
          </h1>
          <div className="flex gap-3">
            <button
              onClick={handleExportReport}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-colors shadow-sm"
            >
              <ArrowDownTrayIcon className="w-4 h-4 text-green-600" />
              Xuất báo cáo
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

        {/* KPI Cards - with colored icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-center">
              <BuildingOfficeIcon className="w-8 h-8 text-blue-500 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-500">Tổng số kho</p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalWarehousesCount}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-center">
              <CubeIcon className="w-8 h-8 text-indigo-500 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-500">Tổng SKU</p>
                <p className="text-2xl font-bold text-gray-900">{totalSKUs}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center justify-center">
              <ChartBarIcon className="w-8 h-8 text-green-500 mr-3" />
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Tổng giá trị hàng tồn
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {totalInventoryValue.toLocaleString()} VNĐ
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters & Sort - with colored search icon */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="flex-1 flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg focus-within:ring-1 focus-within:ring-blue-500">
              <MagnifyingGlassIcon className="w-4 h-4 text-blue-500" />
              <input
                type="text"
                placeholder="Tìm theo tên, mã, địa chỉ, quản lý..."
                className="flex-1 px-2 py-1 border-0 focus:outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              <option value="">Tất cả khu vực</option>
              <option value="Hà Nội">Hà Nội</option>
              <option value="TP.HCM">TP.HCM</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
            </select>
            <select
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
            >
              <option value="">Tất cả trạng thái</option>
              <option value="Đầy">Kho đầy</option>
              <option value="Trung bình">Kho trung bình</option>
              <option value="Trống">Kho trống</option>
            </select>
          </div>
        </div>

        {/* Main content - table with colored icons */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Warehouse table */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  Danh sách kho hàng
                </h3>
                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => handleSort("name")}
                    className={`px-2 py-1 rounded ${
                      sortBy === "name"
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-500"
                    }`}
                  >
                    Tên {sortBy === "name" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                  <button
                    onClick={() => handleSort("numSKUs")}
                    className={`px-2 py-1 rounded ${
                      sortBy === "numSKUs"
                        ? "bg-blue-100 text-blue-700"
                        : "text-gray-500"
                    }`}
                  >
                    SKU{" "}
                    {sortBy === "numSKUs" && (sortOrder === "asc" ? "↑" : "↓")}
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Mã kho
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tên kho
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Địa chỉ
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Quản lý
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SKU
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tồn kho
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
                    {paginatedWarehouses.map((wh) => (
                      <tr
                        key={wh.id}
                        className="hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {wh.code}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {wh.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate">
                          <div className="flex items-center">
                            <MapPinIcon className="w-4 h-4 mr-2 text-red-500" />
                            {wh.address}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div className="flex items-center">
                            <UserIcon className="w-4 h-4 mr-2 text-blue-500" />
                            {wh.manager}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {wh.numSKUs}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {wh.inventory}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                              wh.status
                            )}`}
                          >
                            {wh.status === "Đầy" && (
                              <ExclamationTriangleIcon className="w-3 h-3 mr-1 text-red-500" />
                            )}
                            {wh.status === "Trung bình" && (
                              <CheckIcon className="w-3 h-3 mr-1 text-yellow-500" />
                            )}
                            {wh.status === "Trống" && (
                              <CheckIcon className="w-3 h-3 mr-1 text-green-500" />
                            )}
                            {wh.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button
                            onClick={() => handleEdit(wh)}
                            className="text-indigo-600 hover:text-indigo-900 p-1 rounded hover:bg-indigo-50 transition-colors"
                            title="Sửa"
                          >
                            <PencilIcon className="w-4 h-4 text-indigo-600" />
                          </button>
                          <button
                            onClick={() => handleView(wh)}
                            className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors"
                            title="Xem"
                          >
                            <EyeIcon className="w-4 h-4 text-blue-600" />
                          </button>
                          <button
                            onClick={() => handleDeleteConfirm(wh.id)}
                            className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors"
                            title="Xóa"
                          >
                            <TrashIcon className="w-4 h-4 text-red-600" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Pagination - same */}
              {totalPages > 1 && (
                <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-700">
                      Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{" "}
                      {Math.min(
                        currentPage * itemsPerPage,
                        filteredWarehouses.length
                      )}{" "}
                      của {filteredWarehouses.length} kết quả
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() =>
                          setCurrentPage((p) => Math.max(p - 1, 1))
                        }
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
                </div>
              )}
              {filteredWarehouses.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  Không có kho hàng phù hợp với bộ lọc
                </div>
              )}
            </div>
          </div>

          {/* Chart with colors */}
          <div>
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 h-96">
              <h3 className="text-lg font-semibold mb-4 text-gray-900">
                Phân bổ tồn kho theo kho
              </h3>
              <Bar
                data={chartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false }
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

      {deleteConfirm && <DeleteConfirmModal />}
    </div>
  );
};

export default ListWarehousesPage;
