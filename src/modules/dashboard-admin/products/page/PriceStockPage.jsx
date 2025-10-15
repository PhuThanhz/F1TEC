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
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import PriceTablesManagement from "../components/PriceTablesManagement";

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
      history: ["2025-10-01: Giá gốc 250k", "2025-09-30: Thêm KM 20%"],
      createdAt: "2025-10-01"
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
      history: ["2025-10-01: Tồn kho +50"],
      createdAt: "2025-10-02"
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
      history: ["2025-10-02: Giá KM 25%"],
      createdAt: "2025-10-03"
    }
  ]);

  const [priceTables, setPriceTables] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedStockLevel, setSelectedStockLevel] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [editingField, setEditingField] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedForDelete, setSelectedForDelete] = useState([]);

  // Simplified view state: 'main' or 'price-tables'
  const [currentView, setCurrentView] = useState("main");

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

  const stockLevels = [
    "Tất cả",
    "Thấp (<20)",
    "Trung bình (20-100)",
    "Cao (>100)"
  ];

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProducts.length]);

  useEffect(() => {
    let filtered = products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase());
      let matchesStatus = true;
      if (selectedStatus === "promo" && !p.promoPrice) matchesStatus = false;
      if (selectedStatus === "lowstock" && p.stock >= p.lowStockThreshold)
        matchesStatus = false;
      const matchesStockLevel =
        !selectedStockLevel ||
        (selectedStockLevel === "Thấp (<20)" && p.stock < 20) ||
        (selectedStockLevel === "Trung bình (20-100)" &&
          p.stock >= 20 &&
          p.stock <= 100) ||
        (selectedStockLevel === "Cao (>100)" && p.stock > 100);
      const matchesFromDate =
        !fromDate || new Date(p.createdAt) >= new Date(fromDate);
      const matchesToDate =
        !toDate || new Date(p.createdAt) <= new Date(toDate);
      return (
        matchesSearch &&
        matchesStatus &&
        matchesStockLevel &&
        matchesFromDate &&
        matchesToDate
      );
    });
    setFilteredProducts(filtered);
  }, [
    searchTerm,
    selectedStatus,
    selectedStockLevel,
    fromDate,
    toDate,
    products
  ]);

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

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedStatus("");
    setSelectedStockLevel("");
    setFromDate("");
    setToDate("");
  };

  // Main Product Management View
  const MainView = () => (
    <div className="p-4 sm:p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">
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
              placeholder="Tìm sản phẩm..."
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
                  {statuses.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label
                  htmlFor="stock-level-filter"
                  className="text-xs font-semibold text-gray-500 uppercase tracking-wide"
                >
                  Mức tồn kho
                </label>
                <select
                  id="stock-level-filter"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white shadow-sm"
                  value={selectedStockLevel}
                  onChange={(e) => setSelectedStockLevel(e.target.value)}
                >
                  {stockLevels.map((level) => (
                    <option key={level} value={level}>
                      {level}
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

        {selectedProducts.length > 0 && (
          <div className="bg-blue-50 rounded-2xl border border-blue-200 p-4 flex justify-between items-center">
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
        )}

        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gradient-to-r from-gray-50 to-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">
              Danh sách sản phẩm ({filteredProducts.length})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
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
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Sản phẩm
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    SKU
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Giá gốc
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Giá KM
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Giá sỉ
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Tồn kho
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Trạng thái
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
                      className={`hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 ${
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
                              handleUpdateField(
                                product.id,
                                "stock",
                                e.target.value
                              )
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
                              setEditingField({
                                id: product.id,
                                field: "stock"
                              })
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
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
              <CheckCircleIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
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
    </div>
  );

  // Render based on current view
  if (currentView === "price-tables") {
    return (
      <PriceTablesManagement
        priceTables={priceTables}
        setPriceTables={setPriceTables}
        onBack={() => setCurrentView("main")}
      />
    );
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
