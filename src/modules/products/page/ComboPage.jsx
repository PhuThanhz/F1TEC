import React, { useState } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  DocumentPlusIcon,
  ArrowDownTrayIcon,
  EyeIcon,
  ChartBarIcon,
  FireIcon,
  ExclamationTriangleIcon,
  ChevronUpDownIcon,
  PencilIcon,
  TrashIcon,
  UserGroupIcon,
  UsersIcon,
  ArrowLeftOnRectangleIcon,
  DocumentTextIcon,
  CogIcon,
  CalendarIcon,
  CheckIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";

const ComboPage = () => {
  const [combos] = useState([
    {
      id: 1,
      name: "Combo Sushi Hè",
      description: "Sushi hỗn hợp + Mì ramen + Đậu edamame",
      image:
        "https://product.hstatic.net/200000790433/product/ljm_avt_shinshu_9_f4d81742bc8b4116b41bb15fe02c8ce9_master.jpg",
      products: [
        { name: "Bộ sushi hỗn hợp", quantity: 1, price: 250000 },
        { name: "Mì ramen tôm", quantity: 2, price: 45000 },
        { name: "Đậu edamame", quantity: 1, price: 120000 }
      ],
      originalPrice: 419000,
      comboPrice: 350000,
      status: "Hiển thị",
      stock: 15, // Based on lowest product stock
      startDate: "2025-10-05",
      endDate: "2025-10-12",
      revenue: 5250000
    },
    {
      id: 2,
      name: "Combo Bánh Kẹo",
      description: "Bánh mochi + Kẹo Pocky",
      image:
        "https://product.hstatic.net/200000790433/product/ljm_avt_shinshu_9_f4d81742bc8b4116b41bb15fe02c8ce9_master.jpg",
      products: [
        { name: "Bánh mochi matcha", quantity: 1, price: 80000 },
        { name: "Kẹo Pocky", quantity: 3, price: 25000 }
      ],
      originalPrice: 130000,
      comboPrice: 100000,
      status: "Ẩn",
      stock: 8,
      startDate: null,
      endDate: null,
      revenue: 800000
    }
  ]);

  const [filteredCombos, setFilteredCombos] = useState(combos);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [selectedProducts, setSelectedProducts] = useState([]);

  const statuses = ["all", "Hiển thị", "Ẩn"];

  React.useEffect(() => {
    let filtered = combos.filter((combo) => {
      const matchesSearch =
        combo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        combo.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "all" || combo.status === selectedStatus;
      return matchesSearch && matchesStatus;
    });
    setFilteredCombos(filtered);
  }, [searchTerm, selectedStatus]);

  const totalCombos = combos.length;
  const activeCombos = combos.filter((c) => c.status === "Hiển thị").length;
  const lowStockCombos = combos.filter((c) => c.stock < 10).length;
  const topCombo = combos.reduce(
    (max, c) => (c.revenue > max.revenue ? c : max),
    { revenue: 0 }
  );

  const toggleStatus = (id) => {
    console.log("Toggle status for combo:", id);
  };

  const handleBulkAction = (action) => {
    if (selectedProducts.length === 0) return;
    console.log(`Bulk ${action}:`, selectedProducts);
  };

  const handleSelectCombo = (id) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  const formatPrice = (price) =>
    price ? price.toLocaleString() + " VNĐ" : "N/A";
  const getStatusColor = (status) =>
    status === "Hiển thị"
      ? "bg-green-100 text-green-800 border-green-200"
      : "bg-gray-100 text-gray-800 border-gray-200";

  const handleCreateNew = () => {
    console.log("Tạo combo mới - Chuyển hướng hoặc xử lý logic khác");
    // Có thể thêm logic chuyển trang hoặc hiển thị form inline ở đây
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
      "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
    const sizeClasses =
      size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2 text-sm";
    let variantClasses;

    switch (variant) {
      case "primary":
        variantClasses =
          "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 disabled:bg-gray-400";
        break;
      case "secondary":
        variantClasses =
          "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500 disabled:bg-gray-100";
        break;
      case "destructive":
        variantClasses =
          "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 disabled:bg-gray-400";
        break;
      case "ghost":
        variantClasses =
          "text-gray-700 hover:bg-gray-100 hover:text-gray-900 disabled:text-gray-300";
        break;
      case "outline":
        variantClasses =
          "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-blue-500 disabled:bg-white";
        break;
      default:
        variantClasses =
          "bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:bg-gray-100";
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

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            Quản lý Combo
          </h1>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => console.log("Import")}>
              <DocumentPlusIcon className="w-4 h-4 mr-2" />
              Import
            </Button>
            <Button variant="outline" onClick={() => console.log("Export")}>
              <ArrowDownTrayIcon className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button
              onClick={() => handleBulkAction("update")}
              disabled={selectedProducts.length === 0}
            >
              Bulk ({selectedProducts.length})
            </Button>
            <Button onClick={handleCreateNew} variant="primary">
              <PlusIcon className="w-4 h-4 mr-2" />
              Tạo Combo Mới
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm combo theo tên hoặc mô tả..."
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
              <option key={s} value={s}>
                {s === "all" ? "Tất cả" : s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bulk Actions */}
      {selectedProducts.length > 0 && (
        <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-blue-700">
              Đã chọn {selectedProducts.length} combo
            </span>
            <div className="space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleBulkAction("update")}
              >
                Cập nhật
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => console.log("Delete selected")}
              >
                Xóa đã chọn
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Combos Grid */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
          {filteredCombos.map((combo) => (
            <div
              key={combo.id}
              className={`rounded-lg shadow-sm overflow-hidden border ${
                combo.stock < 10 ? "border-orange-300" : "border-gray-200"
              } hover:shadow-md transition-all`}
            >
              <div className="relative">
                <img
                  src={combo.image}
                  alt={combo.name}
                  className="w-full h-40 object-cover"
                />
                <div className="absolute top-2 right-2">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(
                      combo.status
                    )}`}
                  >
                    {combo.status}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-base text-gray-900 mb-2 line-clamp-1">
                  {combo.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {combo.description}
                </p>
                <div className="space-y-1 mb-3">
                  {combo.products.slice(0, 2).map((prod, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-700">
                        {prod.name} ×{prod.quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice(prod.price)}
                      </span>
                    </div>
                  ))}
                  {combo.products.length > 2 && (
                    <p className="text-xs text-gray-500">
                      +{combo.products.length - 2} sản phẩm khác
                    </p>
                  )}
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm text-gray-500 line-through">
                    {formatPrice(combo.originalPrice)}
                  </span>
                  <span className="text-lg font-bold text-red-600">
                    {formatPrice(combo.comboPrice)}
                  </span>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`text-sm font-medium ${
                      combo.stock < 10 ? "text-orange-600" : "text-green-600"
                    }`}
                  >
                    Tồn: {combo.stock}
                  </span>
                  {combo.startDate && (
                    <span className="text-sm text-gray-500">
                      <CalendarIcon className="w-4 h-4 inline mr-1" />
                      {combo.startDate} - {combo.endDate}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(combo.id)}
                    onChange={() => handleSelectCombo(combo.id)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <div className="flex items-center space-x-2">
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={combo.status === "Hiển thị"}
                        onChange={() => toggleStatus(combo.id)}
                      />
                      <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => console.log("Edit combo", combo.id)}
                    >
                      <PencilIcon
                        className="w-4 h-4 text-blue-600"
                        title="Sửa"
                      />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="p-1"
                      onClick={() => console.log("Delete", combo.id)}
                    >
                      <TrashIcon className="w-4 h-4 text-red-600" title="Xóa" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCombos.length === 0 && (
          <div className="text-center py-12">
            <DocumentTextIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-500 text-lg">Không tìm thấy combo nào.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComboPage;
