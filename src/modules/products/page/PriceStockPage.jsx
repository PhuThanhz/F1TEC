import React, { useState, useEffect } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  ChevronUpDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FunnelIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  DocumentPlusIcon,
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  ChartBarIcon,
  FireIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  BoltIcon,
  CalendarIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  UserGroupIcon,
  UsersIcon,
  DocumentTextIcon,
  XMarkIcon,
  TableCellsIcon
} from "@heroicons/react/24/outline";

const PriceStockPage = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Bộ sushi hỗn hợp",
      sku: "SUSHI001",
      originalPrice: 250000,
      promoPrice: 200000,
      wholesalePrice: 180000,
      stock: 150,
      lowStockThreshold: 20,
      promoStart: "2025-10-05",
      promoEnd: "2025-10-12",
      history: ["2025-10-01: Giá gốc 250k", "2025-09-30: Thêm KM 20%"]
    },
    {
      id: 2,
      name: "Mì ramen tôm",
      sku: "RAMEN001",
      originalPrice: 45000,
      promoPrice: null,
      wholesalePrice: 35000,
      stock: 20,
      lowStockThreshold: 10,
      promoStart: null,
      promoEnd: null,
      history: ["2025-10-01: Tồn kho +50"]
    },
    {
      id: 3,
      name: "Đậu edamame đông lạnh",
      sku: "EDAM001",
      originalPrice: 120000,
      promoPrice: 90000,
      wholesalePrice: 75000,
      stock: 5,
      lowStockThreshold: 10,
      promoStart: "2025-10-10",
      promoEnd: "2025-10-20",
      history: ["2025-10-02: Giá KM 25%"]
    }
  ]);

  const [priceTables, setPriceTables] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [editingField, setEditingField] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedForDelete, setSelectedForDelete] = useState([]);

  // View state: 'main', 'price-tables', 'create-price-table'
  const [currentView, setCurrentView] = useState("main");
  const [editingPriceTable, setEditingPriceTable] = useState(null);

  const [bulkModalOpen, setBulkModalOpen] = useState(false);
  const [bulkType, setBulkType] = useState("");
  const [bulkValue, setBulkValue] = useState("");

  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedHistoryProduct, setSelectedHistoryProduct] = useState(null);

  const statuses = [
    { value: "", label: "Tất cả" },
    { value: "promo", label: "Đang KM" },
    { value: "lowstock", label: "Sắp hết" }
  ];

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  React.useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts.length]);

  React.useEffect(() => {
    let filtered = products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase());
      let matchesStatus = true;
      if (selectedStatus === "promo" && !p.promoPrice) matchesStatus = false;
      if (selectedStatus === "lowstock" && p.stock >= p.lowStockThreshold)
        matchesStatus = false;
      return matchesSearch && matchesStatus;
    });
    setFilteredProducts(filtered);
  }, [searchTerm, selectedStatus, products]);

  const totalProducts = products.length;
  const promoProducts = products.filter((p) => p.promoPrice).length;
  const lowStockProducts = products.filter(
    (p) => p.stock < p.lowStockThreshold
  ).length;

  const handleUpdateField = (id, field, value) => {
    const parsedValue =
      field === "promoPrice" && !value ? null : parseInt(value) || 0;
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: parsedValue } : p))
    );
    setEditingField(null);
  };

  const handleBulkAction = (type) => {
    if (selectedProducts.length === 0) return;
    setBulkType(type);
    setBulkValue("");
    setBulkModalOpen(true);
  };

  const handleImport = () => {
    console.log("Import file...");
  };

  const handleExport = () => {
    console.log("Export CSV...");
  };

  const handleBulkUpdate = () => {
    if (!bulkValue || selectedProducts.length === 0) return;
    const numValue = parseInt(bulkValue);
    if (numValue <= 0) return;
    let updateField = {};
    switch (bulkType) {
      case "price":
        updateField = { originalPrice: numValue };
        break;
      case "stock":
        updateField = { stock: numValue };
        break;
      case "wholesale":
        updateField = { wholesalePrice: numValue };
        break;
      default:
        return;
    }
    setProducts((prev) =>
      prev.map((p) =>
        selectedProducts.includes(p.id) ? { ...p, ...updateField } : p
      )
    );
    setBulkModalOpen(false);
    setBulkValue("");
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedProducts(paginatedProducts.map((p) => p.id));
    } else {
      setSelectedProducts([]);
    }
  };

  const handleSelectProduct = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const handleDelete = (product = null) => {
    if (product) {
      setSelectedForDelete([product]);
    } else {
      setSelectedForDelete(
        products.filter((p) => selectedProducts.includes(p.id))
      );
    }
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    const deleteIds = selectedForDelete.map((p) => p.id);
    setProducts((prev) => prev.filter((p) => !deleteIds.includes(p.id)));
    setShowDeleteConfirm(false);
    setSelectedForDelete([]);
    setSelectedProducts([]);
  };

  const showHistory = (product) => {
    setSelectedHistoryProduct(product);
    setShowHistoryModal(true);
  };

  const formatPrice = (price) =>
    price ? price.toLocaleString() + " VNĐ" : "N/A";
  const getStatusColor = (product) => {
    if (product.promoPrice)
      return "bg-purple-100 text-purple-800 border-purple-200";
    if (product.stock < product.lowStockThreshold)
      return "bg-red-100 text-red-800 border-red-200";
    return "bg-gray-100 text-gray-800 border-gray-200";
  };

  const Button = ({
    children,
    variant = "primary",
    size = "md",
    onClick,
    disabled = false,
    className = "",
    ...props
  }) => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    const sizeClasses =
      size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2.5 text-sm";
    let variantClasses;

    switch (variant) {
      case "primary":
        variantClasses =
          "bg-blue-600 text-white hover:bg-blue-700 shadow-sm hover:shadow focus:ring-blue-500";
        break;
      case "secondary":
        variantClasses =
          "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 hover:border-gray-400 focus:ring-blue-500";
        break;
      case "destructive":
        variantClasses =
          "bg-red-600 text-white hover:bg-red-700 shadow-sm hover:shadow focus:ring-red-500";
        break;
      case "ghost":
        variantClasses = "text-gray-600 hover:bg-gray-100 hover:text-gray-900";
        break;
      case "outline":
        variantClasses =
          "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-blue-500";
        break;
      default:
        variantClasses = "bg-gray-200 text-gray-800 hover:bg-gray-300";
    }

    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

  // Price Table Form Component
  const PriceTableForm = ({ onSubmit, onBack, editingTable = null }) => {
    const [form, setForm] = useState({
      name: "",
      description: "",
      startDate: "",
      startTime: "00:00",
      endDate: "",
      endTime: "23:59",
      endDateEnabled: false,
      applyProductsLater: false,
      customerScope: "all",
      branchScope: "all",
      areaScope: "all",
      employeeScope: "all"
    });

    useEffect(() => {
      const now = new Date();
      const today = now.toISOString().split("T")[0];
      const currentTime = now.toTimeString().split(" ")[0].slice(0, 5);

      if (editingTable) {
        setForm({
          name: editingTable.name,
          description: editingTable.description || "",
          startDate: editingTable.startDateTime.split(" ")[0],
          startTime:
            editingTable.startDateTime.split(" ")[1]?.slice(0, 5) ||
            currentTime,
          endDate: editingTable.endDateTime
            ? editingTable.endDateTime.split(" ")[0]
            : today,
          endTime: editingTable.endDateTime
            ? editingTable.endDateTime.split(" ")[1]?.slice(0, 5)
            : "23:59",
          endDateEnabled: !!editingTable.endDateTime,
          applyProductsLater: editingTable.applyProductsLater || false,
          customerScope: editingTable.customerScope || "all",
          branchScope: editingTable.branchScope || "all",
          areaScope: editingTable.areaScope || "all",
          employeeScope: editingTable.employeeScope || "all"
        });
      } else {
        setForm((prev) => ({
          ...prev,
          startDate: today,
          startTime: currentTime,
          endDate: today,
          name: "",
          description: ""
        }));
      }
    }, [editingTable]);

    const handleChange = (e) => {
      const { name, value, type, checked } = e.target;
      setForm((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value
      }));
    };

    const handleSubmit = () => {
      if (!form.name || !form.startDate) return;
      const newTable = {
        id: editingTable ? editingTable.id : Date.now(),
        ...form,
        startDateTime: `${form.startDate} ${form.startTime}`,
        endDateTime: form.endDateEnabled
          ? `${form.endDate} ${form.endTime}`
          : null,
        products: []
      };
      onSubmit(newTable);
    };

    const title = editingTable ? "Chỉnh sửa bảng giá" : "Tạo bảng giá mới";

    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Thông tin cơ bản */}
                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Thông tin cơ bản
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tên bảng giá <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="VD: Bảng giá mùa hè 2025"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mô tả
                      </label>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows={3}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        placeholder="Mô tả..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Thời gian bắt đầu{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          name="startDate"
                          value={form.startDate}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                        <label className="block text-sm font-medium text-gray-700 mt-2">
                          Giờ bắt đầu
                        </label>
                        <input
                          type="time"
                          name="startTime"
                          value={form.startTime}
                          onChange={handleChange}
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                        />
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between mb-2">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              name="endDateEnabled"
                              checked={form.endDateEnabled}
                              onChange={handleChange}
                              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <span className="text-sm font-medium text-gray-700">
                              Đặt thời gian kết thúc
                            </span>
                          </label>
                        </div>

                        {form.endDateEnabled ? (
                          <>
                            <input
                              type="date"
                              name="endDate"
                              value={form.endDate}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                            <label className="block text-sm font-medium text-gray-700 mt-2">
                              Giờ kết thúc
                            </label>
                            <input
                              type="time"
                              name="endTime"
                              value={form.endTime}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                          </>
                        ) : (
                          <div className="h-32 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
                            <p className="text-sm text-gray-500">
                              Không giới hạn thời gian
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sản phẩm áp dụng */}
                <div className="border-b border-gray-200 pb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-4">
                    Sản phẩm áp dụng
                  </h2>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="applyProductsLater"
                        checked={form.applyProductsLater}
                        onChange={handleChange}
                        className="mt-1 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <div>
                        <span className="text-sm font-medium text-gray-700">
                          Thêm sản phẩm sau
                        </span>
                        <p className="text-xs text-gray-500 mt-1">
                          Bạn có thể thêm và cấu hình sản phẩm sau khi tạo bảng
                          giá
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Phạm vi áp dụng header */}
                <div className="text-center bg-blue-50 p-4 rounded-lg">
                  <h3 className="text-sm font-medium text-blue-900 mb-2">
                    Phạm vi áp dụng
                  </h3>
                  <p className="text-xs text-blue-700">Tùy chọn</p>
                </div>

                {/* Khách hàng */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                    <UserGroupIcon className="w-4 h-4" />
                    <span>Khách hàng</span>
                  </div>
                  <div className="space-y-2 pl-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="customerScope"
                        value="all"
                        checked={form.customerScope === "all"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Tất cả khách hàng
                      </span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="customerScope"
                        value="selected"
                        checked={form.customerScope === "selected"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Chọn khách hàng cụ thể
                      </span>
                    </label>
                  </div>
                </div>

                {/* Chi nhánh */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                    <BuildingOfficeIcon className="w-4 h-4" />
                    <span>Chi nhánh</span>
                  </div>
                  <div className="space-y-2 pl-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="branchScope"
                        value="all"
                        checked={form.branchScope === "all"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Tất cả chi nhánh
                      </span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="branchScope"
                        value="selected"
                        checked={form.branchScope === "selected"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Chọn chi nhánh cụ thể
                      </span>
                    </label>
                  </div>
                </div>

                {/* Khu vực */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                    <MapPinIcon className="w-4 h-4" />
                    <span>Khu vực</span>
                  </div>
                  <div className="space-y-2 pl-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="areaScope"
                        value="all"
                        checked={form.areaScope === "all"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Tất cả khu vực
                      </span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="areaScope"
                        value="selected"
                        checked={form.areaScope === "selected"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Chọn khu vực cụ thể
                      </span>
                    </label>
                  </div>
                </div>

                {/* Nhân viên */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                    <UsersIcon className="w-4 h-4" />
                    <span>Nhân viên</span>
                  </div>
                  <div className="space-y-2 pl-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="employeeScope"
                        value="all"
                        checked={form.employeeScope === "all"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Tất cả nhân viên
                      </span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="employeeScope"
                        value="selected"
                        checked={form.employeeScope === "selected"}
                        onChange={handleChange}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        Chọn nhân viên cụ thể
                      </span>
                    </label>
                  </div>
                </div>
              </div>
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
                type="button"
                onClick={handleSubmit}
                disabled={!form.name || !form.startDate}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <DocumentTextIcon className="w-4 h-4" />
                {editingTable ? "Cập nhật bảng giá" : "Tạo bảng giá"}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Price Tables List Component
  const PriceTablesList = () => {
    const handleEdit = (table) => {
      setEditingPriceTable(table);
      setCurrentView("create-price-table");
    };

    const handleDeletePriceTable = (table) => {
      const confirm = window.confirm("Bạn có chắc chắn muốn xóa bảng giá này?");
      if (confirm) {
        setPriceTables((prev) => prev.filter((t) => t.id !== table.id));
      }
    };

    const formatDateTime = (dateTime) => {
      if (!dateTime) return "Không giới hạn";
      const [date, time] = dateTime.split(" ");
      return (
        <div className="flex flex-col">
          <span className="font-medium">{date}</span>
          <span className="text-xs text-gray-500">{time}</span>
        </div>
      );
    };

    return (
      <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => setCurrentView("main")}
                size="sm"
              >
                <ArrowLeftIcon className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-semibold text-gray-900">
                  Quản lý bảng giá
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Tạo và quản lý các bảng giá cho sản phẩm của bạn
                </p>
              </div>
            </div>
            <Button
              onClick={() => setCurrentView("create-price-table")}
              variant="primary"
            >
              <PlusIcon className="w-5 h-5 mr-2" />
              Tạo bảng giá mới
            </Button>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            {priceTables.length === 0 ? (
              <div className="text-center py-12">
                <CheckCircleIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-gray-500 text-lg mb-4">
                  Chưa có bảng giá nào
                </p>
                <Button onClick={() => setCurrentView("create-price-table")}>
                  Tạo bảng giá đầu tiên
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tên bảng giá
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Thời gian áp dụng
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Phạm vi áp dụng
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {priceTables.map((table) => (
                      <tr key={table.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                              <DocumentTextIcon className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {table.name}
                              </div>
                              <div className="text-xs text-gray-500">
                                ID: {table.id}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-gray-500">Từ:</span>
                              {formatDateTime(table.startDateTime)}
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <span className="text-gray-500">Đến:</span>
                              {table.endDateTime ? (
                                formatDateTime(table.endDateTime)
                              ) : (
                                <span className="text-green-600 font-medium">
                                  Không giới hạn
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex flex-wrap gap-2">
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                table.customerScope === "all"
                                  ? "bg-blue-100 text-blue-700"
                                  : "bg-orange-100 text-orange-700"
                              }`}
                            >
                              KH:{" "}
                              {table.customerScope === "all"
                                ? "Tất cả"
                                : "Tùy chọn"}
                            </span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                table.branchScope === "all"
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-orange-100 text-orange-700"
                              }`}
                            >
                              CN:{" "}
                              {table.branchScope === "all"
                                ? "Tất cả"
                                : "Tùy chọn"}
                            </span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs font-medium ${
                                table.areaScope === "all"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-orange-100 text-orange-700"
                              }`}
                            >
                              KV:{" "}
                              {table.areaScope === "all"
                                ? "Tất cả"
                                : "Tùy chọn"}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(table)}
                            >
                              <PencilIcon className="w-4 h-4 text-blue-600" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeletePriceTable(table)}
                            >
                              <TrashIcon className="w-4 h-4 text-red-600" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Main Product Management View
  const MainView = () => (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            Quản lý giá & tồn kho
          </h1>
          <div className="flex gap-3">
            <Button
              onClick={() => setCurrentView("price-tables")}
              variant="secondary"
            >
              <TableCellsIcon className="w-4 h-4 mr-2" />
              Quản lý bảng giá
            </Button>
            <Button variant="outline" onClick={handleImport}>
              <DocumentPlusIcon className="w-4 h-4 mr-2" />
              Nhập dữ liệu
            </Button>
            <Button variant="outline" onClick={handleExport}>
              <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
              Xuất dữ liệu
            </Button>
            <Button onClick={() => setBulkModalOpen(true)}>
              <PlusIcon className="w-4 h-4 mr-2" />
              Cập nhật hàng loạt
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm sản phẩm..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            {statuses.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ChartBarIcon className="w-6 h-6 text-blue-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">Tổng sản phẩm</p>
              <p className="text-2xl font-bold text-gray-900">
                {totalProducts}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <FireIcon className="w-6 h-6 text-purple-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">
                Đang khuyến mãi
              </p>
              <p className="text-2xl font-bold text-purple-600">
                {promoProducts}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="w-6 h-6 text-red-500 mr-3" />
            <div>
              <p className="text-sm font-medium text-gray-500">Sắp hết hàng</p>
              <p className="text-2xl font-bold text-red-600">
                {lowStockProducts}
              </p>
            </div>
          </div>
        </div>
      </div>

      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              Đã chọn {selectedProducts.length} sản phẩm
            </span>
            <div className="space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleBulkAction("price")}
              >
                Cập nhật giá
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleBulkAction("stock")}
              >
                Cập nhật kho
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDelete()}
              >
                Xóa đã chọn
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                <input
                  type="checkbox"
                  checked={
                    selectedProducts.length === paginatedProducts.length &&
                    paginatedProducts.length > 0
                  }
                  onChange={handleSelectAll}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sản phẩm
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                SKU
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giá gốc
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giá KM
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Giá sỉ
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
            {paginatedProducts.map((product) => {
              const isEditingOriginalPrice =
                editingField?.id === product.id &&
                editingField?.field === "originalPrice";
              const isEditingPromoPrice =
                editingField?.id === product.id &&
                editingField?.field === "promoPrice";
              const isEditingStock =
                editingField?.id === product.id &&
                editingField?.field === "stock";
              const isEditingWholesalePrice =
                editingField?.id === product.id &&
                editingField?.field === "wholesalePrice";
              const isEditing =
                isEditingOriginalPrice ||
                isEditingPromoPrice ||
                isEditingStock ||
                isEditingWholesalePrice;
              return (
                <tr
                  key={product.id}
                  className={`hover:bg-gray-50 ${
                    isEditing ? "bg-blue-50" : ""
                  }`}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedProducts.includes(product.id)}
                      onChange={() => handleSelectProduct(product.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img
                        className="h-10 w-10 rounded-full object-cover mr-4"
                        src="https://via.placeholder.com/40"
                        alt=""
                      />
                      <div className="text-sm font-medium text-gray-900">
                        {product.name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {product.sku}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {isEditingOriginalPrice ? (
                      <input
                        type="number"
                        defaultValue={product.originalPrice || ""}
                        onBlur={(e) =>
                          handleUpdateField(
                            product.id,
                            "originalPrice",
                            e.target.value
                          )
                        }
                        className="w-24 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        autoFocus
                      />
                    ) : (
                      <span
                        className="text-sm font-medium text-gray-900 cursor-pointer hover:text-blue-600"
                        onDoubleClick={() =>
                          setEditingField({
                            id: product.id,
                            field: "originalPrice"
                          })
                        }
                      >
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {isEditingPromoPrice ? (
                      <input
                        type="number"
                        defaultValue={product.promoPrice || ""}
                        onBlur={(e) =>
                          handleUpdateField(
                            product.id,
                            "promoPrice",
                            e.target.value
                          )
                        }
                        className="w-24 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        autoFocus
                      />
                    ) : (
                      <div>
                        <span
                          className={`text-sm font-medium cursor-pointer hover:text-purple-600 ${
                            product.promoPrice
                              ? "text-purple-600"
                              : "text-gray-500"
                          }`}
                          onDoubleClick={() =>
                            setEditingField({
                              id: product.id,
                              field: "promoPrice"
                            })
                          }
                        >
                          {formatPrice(product.promoPrice)}
                        </span>
                        {product.promoStart && (
                          <span className="text-xs text-gray-400 block">
                            {product.promoStart} - {product.promoEnd}
                          </span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {isEditingWholesalePrice ? (
                      <input
                        type="number"
                        defaultValue={product.wholesalePrice || ""}
                        onBlur={(e) =>
                          handleUpdateField(
                            product.id,
                            "wholesalePrice",
                            e.target.value
                          )
                        }
                        className="w-24 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        autoFocus
                      />
                    ) : (
                      <span
                        className="text-sm font-medium text-gray-900 cursor-pointer hover:text-green-600"
                        onDoubleClick={() =>
                          setEditingField({
                            id: product.id,
                            field: "wholesalePrice"
                          })
                        }
                      >
                        {formatPrice(product.wholesalePrice)}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {isEditingStock ? (
                      <input
                        type="number"
                        defaultValue={product.stock || ""}
                        onBlur={(e) =>
                          handleUpdateField(product.id, "stock", e.target.value)
                        }
                        className="w-16 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        autoFocus
                      />
                    ) : (
                      <span
                        className={`text-sm font-medium cursor-pointer hover:text-green-600 ${
                          product.stock < product.lowStockThreshold
                            ? "text-red-600"
                            : "text-gray-900"
                        }`}
                        onDoubleClick={() =>
                          setEditingField({ id: product.id, field: "stock" })
                        }
                      >
                        {product.stock}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                        product
                      )}`}
                    >
                      {product.promoPrice
                        ? "KM"
                        : product.stock < product.lowStockThreshold
                        ? "Thấp"
                        : "OK"}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => showHistory(product)}
                    >
                      <ClockIcon
                        className="w-4 h-4 text-gray-600"
                        title="Lịch sử"
                      />
                    </Button>
                    <Button variant="ghost" size="sm" className="p-1">
                      <BoltIcon
                        className="w-4 h-4 text-green-600"
                        title="Flash Sale"
                      />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <CheckCircleIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 text-lg">
              Không tìm thấy sản phẩm nào.
            </p>
          </div>
        )}

        {totalPages > 1 && (
          <div className="px-6 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{" "}
              {Math.min(currentPage * itemsPerPage, filteredProducts.length)}{" "}
              của {filteredProducts.length} kết quả
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeftIcon className="w-4 h-4 mr-1" />
                Trước
              </Button>
              <div className="flex space-x-1">
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i + 1}
                    variant={currentPage === i + 1 ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Sau
                <ChevronRightIcon className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Render based on current view
  if (currentView === "create-price-table") {
    return (
      <PriceTableForm
        onSubmit={(newTable) => {
          if (editingPriceTable) {
            setPriceTables((prev) =>
              prev.map((t) => (t.id === newTable.id ? newTable : t))
            );
          } else {
            setPriceTables((prev) => [...prev, newTable]);
          }
          setEditingPriceTable(null);
          setCurrentView("price-tables");
        }}
        onBack={() => {
          setEditingPriceTable(null);
          setCurrentView("price-tables");
        }}
        editingTable={editingPriceTable}
      />
    );
  }

  if (currentView === "price-tables") {
    return <PriceTablesList />;
  }

  return (
    <>
      <MainView />

      {bulkModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Cập nhật hàng loạt
            </h3>
            <p className="text-gray-600 mb-6">
              {selectedProducts.length > 0
                ? `Áp dụng cho ${selectedProducts.length} sản phẩm đã chọn.`
                : "Vui lòng chọn sản phẩm trước."}
            </p>
            {selectedProducts.length > 0 && (
              <>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Loại cập nhật
                  </label>
                  <select
                    value={bulkType}
                    onChange={(e) => setBulkType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">-- Chọn loại --</option>
                    <option value="price">Giá gốc</option>
                    <option value="stock">Tồn kho</option>
                    <option value="wholesale">Giá sỉ</option>
                  </select>
                </div>
                {bulkType && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Giá trị mới
                    </label>
                    <input
                      type="number"
                      value={bulkValue}
                      onChange={(e) => setBulkValue(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder={
                        bulkType === "price" || bulkType === "wholesale"
                          ? "Ví dụ: 100000"
                          : "Ví dụ: 50"
                      }
                    />
                  </div>
                )}
              </>
            )}
            <div className="flex justify-end gap-3">
              <Button
                variant="secondary"
                onClick={() => {
                  setBulkModalOpen(false);
                  setBulkType("");
                  setBulkValue("");
                }}
              >
                Hủy
              </Button>
              <Button
                onClick={handleBulkUpdate}
                disabled={
                  !bulkValue || !bulkType || selectedProducts.length === 0
                }
              >
                Cập nhật
              </Button>
            </div>
          </div>
        </div>
      )}

      {showHistoryModal && selectedHistoryProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Lịch sử {selectedHistoryProduct.name}
            </h3>
            <ul className="space-y-2 mb-6">
              {selectedHistoryProduct.history.map((item, idx) => (
                <li key={idx} className="text-sm text-gray-600">
                  {item}
                </li>
              ))}
            </ul>
            <div className="flex justify-end">
              <Button
                variant="secondary"
                onClick={() => {
                  setShowHistoryModal(false);
                  setSelectedHistoryProduct(null);
                }}
              >
                Đóng
              </Button>
            </div>
          </div>
        </div>
      )}

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Xác nhận xóa
            </h3>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn xóa{" "}
              {selectedForDelete.length > 1
                ? `${selectedForDelete.length} sản phẩm`
                : `sản phẩm "${selectedForDelete[0]?.name}"`}
              ?
              <br />
              <span className="text-sm text-red-600">
                Hành động này không thể hoàn tác.
              </span>
            </p>
            <div className="flex justify-end gap-3">
              <Button
                variant="secondary"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Hủy
              </Button>
              <Button variant="destructive" onClick={confirmDelete}>
                Xóa
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PriceStockPage;
