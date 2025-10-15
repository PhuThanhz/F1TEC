import React, { useState, useMemo } from "react";
import {
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronUpDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FunnelIcon,
  CheckCircleIcon,
  ArrowLeftIcon,
  PhotoIcon,
  DocumentCheckIcon,
  XMarkIcon,
  TrashIcon
} from "@heroicons/react/24/outline";

const ProductCategoryForm = ({ category, onSave, onBack }) => {
  const isEdit = !!category;
  const initialFormData = isEdit
    ? {
        name: category.name || "",
        description: category.description || "",
        image: category.image || null,
        selectionMode: category.selectionMode || "automatic",
        conditionLogic: category.conditionLogic || "all",
        conditions: category.conditions || [
          {
            field: "productName",
            operator: "exact",
            value: ""
          }
        ],
        status: category.status || "Hiển thị"
      }
    : {
        name: "",
        description: "",
        image: null,
        selectionMode: "automatic",
        conditionLogic: "all",
        conditions: [
          {
            field: "productName",
            operator: "exact",
            value: ""
          }
        ],
        status: "Hiển thị"
      };

  const [formData, setFormData] = useState(initialFormData);

  const handleSubmit = (e) => {
    e.preventDefault();
    let imageUrl = formData.image;
    if (formData.image && typeof formData.image === "object") {
      imageUrl = URL.createObjectURL(formData.image);
    }
    const updatedCategory = {
      ...(isEdit ? category : { id: Date.now() }),
      name: formData.name,
      description: formData.description,
      image: imageUrl,
      productCount: isEdit ? category.productCount : 0,
      status: formData.status,
      selectionMode: formData.selectionMode,
      conditionLogic: formData.conditionLogic,
      conditions: formData.conditions
    };
    onSave(updatedCategory);
  };

  const handleConditionChange = (index, field, value) => {
    const newConditions = [...formData.conditions];
    newConditions[index] = { ...newConditions[index], [field]: value };
    setFormData({ ...formData, conditions: newConditions });
  };

  const addCondition = () => {
    setFormData({
      ...formData,
      conditions: [
        ...formData.conditions,
        { field: "productName", operator: "exact", value: "" }
      ]
    });
  };

  const removeCondition = (index) => {
    const newConditions = formData.conditions.filter((_, i) => i !== index);
    setFormData({ ...formData, conditions: newConditions });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const fields = [
    { value: "productName", label: "Tên sản phẩm" },
    { value: "category", label: "Danh mục" },
    { value: "brand", label: "Thương hiệu" },
    { value: "price", label: "Giá" }
  ];

  const operators = [
    { value: "exact", label: "bằng" },
    { value: "contains", label: "chứa" },
    { value: "starts_with", label: "bắt đầu bằng" },
    { value: "greater_than", label: "lớn hơn" },
    { value: "less_than", label: "nhỏ hơn" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onBack}
            className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? "Chỉnh sửa nhóm sản phẩm" : "Thêm nhóm sản phẩm mới"}
          </h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main content - left */}
              <div className="lg:col-span-2 space-y-6">
                {/* Thông tin chung */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Thông tin chung
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tên nhóm sản phẩm
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                        placeholder="Ví dụ: Nhóm Apple"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mô tả
                      </label>
                      <textarea
                        value={formData.description}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            description: e.target.value
                          })
                        }
                        rows={4}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        placeholder="Mô tả ngắn gọn về nhóm sản phẩm..."
                      />
                    </div>
                  </div>
                </div>

                {/* Các điều kiện - full width below sidebar */}
                <div className="space-y-4">
                  <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                    Các điều kiện
                  </h2>
                  <p className="text-sm text-gray-600">
                    Các sản phẩm sẽ được tự động đưa vào danh mục này dựa vào
                    các điều kiện bên dưới.
                  </p>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                    {/* Selection Mode */}
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Chế độ chọn sản phẩm
                      </label>
                      <div className="flex items-center space-x-6">
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            value="manual"
                            checked={formData.selectionMode === "manual"}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                selectionMode: e.target.value
                              })
                            }
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">
                            Tự chọn sản phẩm
                          </span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input
                            type="radio"
                            value="automatic"
                            checked={formData.selectionMode === "automatic"}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                selectionMode: e.target.value
                              })
                            }
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-sm text-gray-700">
                            Sản phẩm tự động cập nhật dựa trên điều kiện
                          </span>
                        </label>
                      </div>
                    </div>

                    {formData.selectionMode === "automatic" && (
                      <>
                        {/* Condition Logic */}
                        <div className="space-y-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Logic điều kiện
                          </label>
                          <div className="flex items-center space-x-6">
                            <label className="flex items-center space-x-2">
                              <input
                                type="radio"
                                value="all"
                                checked={formData.conditionLogic === "all"}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    conditionLogic: e.target.value
                                  })
                                }
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="text-sm text-gray-700">
                                Tất cả các điều kiện
                              </span>
                            </label>
                            <label className="flex items-center space-x-2">
                              <input
                                type="radio"
                                value="any"
                                checked={formData.conditionLogic === "any"}
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    conditionLogic: e.target.value
                                  })
                                }
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="text-sm text-gray-700">
                                Bất kỳ điều kiện nào
                              </span>
                            </label>
                          </div>
                        </div>

                        {/* Conditions List */}
                        <div className="space-y-3">
                          <label className="block text-sm font-medium text-gray-700">
                            Các sản phẩm phải phù hợp:
                          </label>
                          {formData.conditions.map((condition, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200"
                            >
                              <select
                                value={condition.field}
                                onChange={(e) =>
                                  handleConditionChange(
                                    index,
                                    "field",
                                    e.target.value
                                  )
                                }
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex-shrink-0"
                              >
                                {fields.map((f) => (
                                  <option key={f.value} value={f.value}>
                                    {f.label}
                                  </option>
                                ))}
                              </select>
                              <select
                                value={condition.operator}
                                onChange={(e) =>
                                  handleConditionChange(
                                    index,
                                    "operator",
                                    e.target.value
                                  )
                                }
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex-shrink-0"
                              >
                                {operators.map((op) => (
                                  <option key={op.value} value={op.value}>
                                    {op.label}
                                  </option>
                                ))}
                              </select>
                              <input
                                type="text"
                                value={condition.value}
                                onChange={(e) =>
                                  handleConditionChange(
                                    index,
                                    "value",
                                    e.target.value
                                  )
                                }
                                placeholder="Nhập giá trị"
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              />
                              {formData.conditions.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => removeCondition(index)}
                                  className="p-1 text-red-600 hover:text-red-900 flex-shrink-0"
                                >
                                  <XMarkIcon className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={addCondition}
                            className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-blue-300 text-blue-700 rounded-lg hover:bg-blue-50 transition-colors"
                          >
                            <PlusIcon className="w-4 h-4" />
                            Thêm điều kiện khác
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Sidebar - right */}
              <div className="lg:col-span-1 space-y-6">
                {/* Hình ảnh */}
                <div className="space-y-3">
                  <label className="block text-sm font-medium text-gray-700">
                    Hình ảnh đại diện
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                    <input
                      type="file"
                      className="hidden"
                      id="image-upload"
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                    <label
                      htmlFor="image-upload"
                      className="cursor-pointer flex flex-col items-center gap-2"
                    >
                      <PhotoIcon className="w-8 h-8 text-gray-400" />
                      <p className="text-sm text-gray-500">
                        Upload hình ảnh (Khuyến nghị: 40x40px)
                      </p>
                    </label>
                    {formData.image && (
                      <div className="mt-4">
                        <img
                          src={
                            typeof formData.image === "string"
                              ? formData.image
                              : URL.createObjectURL(formData.image)
                          }
                          alt="Preview"
                          className="w-20 h-20 object-cover rounded-lg mx-auto"
                        />
                        <p className="mt-2 text-xs text-green-600">
                          {typeof formData.image === "object"
                            ? `Đã chọn: ${formData.image.name}`
                            : "Hình ảnh hiện tại"}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Trạng thái */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Trạng thái
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Hiển thị">Hiển thị</option>
                    <option value="Ẩn">Ẩn</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Buttons */}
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
                <DocumentCheckIcon className="w-4 h-4" />
                {isEdit ? "Cập nhật" : "Tạo nhóm sản phẩm"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const GroupsPage = () => {
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: "Hakubaku",
      image:
        "https://www.bobby.com.vn/content/dam/sites/www_bobby_com_vn/images/mamatips/ta-quan-cho-be-30kg.jpg",
      productCount: 10,
      description: "Thống kê bán HAKUBAKU",
      status: "Hiển thị",
      selectionMode: "automatic",
      conditionLogic: "all",
      conditions: [{ field: "brand", operator: "exact", value: "Hakubaku" }]
    },
    {
      id: 2,
      name: "Chuchubaby",
      image:
        "https://www.bobby.com.vn/content/dam/sites/www_bobby_com_vn/images/mamatips/ta-quan-cho-be-30kg.jpg",
      productCount: 28,
      description: "Thống kê bán CHUCHUBABY",
      status: "Hiển thị",
      selectionMode: "automatic",
      conditionLogic: "all",
      conditions: [{ field: "brand", operator: "exact", value: "Chuchubaby" }]
    },
    {
      id: 3,
      name: "Kobayashi",
      image:
        "https://www.bobby.com.vn/content/dam/sites/www_bobby_com_vn/images/mamatips/ta-quan-cho-be-30kg.jpg",
      productCount: 2,
      description: "Thống kê bán KOBAYASHI",
      status: "Ẩn",
      selectionMode: "automatic",
      conditionLogic: "all",
      conditions: [{ field: "brand", operator: "exact", value: "Kobayashi" }]
    },
    {
      id: 4,
      name: "Popin Cookin",
      image:
        "https://www.bobby.com.vn/content/dam/sites/www_bobby_com_vn/images/mamatips/ta-quan-cho-be-30kg.jpg",
      productCount: 9,
      description: "Thống kê bán POPIN COOKIN",
      status: "Hiển thị",
      selectionMode: "automatic",
      conditionLogic: "all",
      conditions: [{ field: "brand", operator: "exact", value: "Popin Cookin" }]
    },
    {
      id: 5,
      name: "Nissui",
      image:
        "https://www.bobby.com.vn/content/dam/sites/www_bobby_com_vn/images/mamatips/ta-quan-cho-be-30kg.jpg",
      productCount: 5,
      description: "Thống kê bán NISSUI",
      status: "Ẩn",
      selectionMode: "automatic",
      conditionLogic: "all",
      conditions: [{ field: "brand", operator: "exact", value: "Nissui" }]
    },
    {
      id: 6,
      name: "ReFa",
      image:
        "https://www.bobby.com.vn/content/dam/sites/www_bobby_com_vn/images/mamatips/ta-quan-cho-be-30kg.jpg",
      productCount: 7,
      description: "Thống kê bán ReFa",
      status: "Hiển thị",
      selectionMode: "automatic",
      conditionLogic: "all",
      conditions: [{ field: "brand", operator: "exact", value: "ReFa" }]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedProductCount, setSelectedProductCount] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectAll, setSelectAll] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const statuses = ["Tất cả", "Hiển thị", "Ẩn"];
  const productCounts = ["Tất cả", "Dưới 25", "25-50", "Trên 50"];

  const itemsPerPage = 10;

  const filteredCategories = useMemo(
    () =>
      categories
        .filter(
          (cat) =>
            cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            cat.description.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .filter((cat) => {
          const matchesStatus =
            !selectedStatus || cat.status === selectedStatus;
          const matchesProductCount =
            !selectedProductCount ||
            (selectedProductCount === "Dưới 25" && cat.productCount < 25) ||
            (selectedProductCount === "25-50" &&
              cat.productCount >= 25 &&
              cat.productCount <= 50) ||
            (selectedProductCount === "Trên 50" && cat.productCount > 50);
          return matchesStatus && matchesProductCount;
        }),
    [categories, searchTerm, selectedStatus, selectedProductCount]
  );

  const paginatedCategories = useMemo(
    () =>
      filteredCategories.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
      ),
    [filteredCategories, currentPage]
  );

  const totalPages = useMemo(
    () => Math.ceil(filteredCategories.length / itemsPerPage),
    [filteredCategories.length]
  );

  const toggleSelectAll = () => {
    if (selectAll) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedCategories.map((cat) => cat.id)));
    }
    setSelectAll(!selectAll);
  };

  const toggleSelect = (id) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
    setSelectAll(
      newSelected.size === paginatedCategories.length &&
        paginatedCategories.length > 0
    );
  };

  const handleDelete = (category = null) => {
    if (category) {
      setSelectedCategories([category]);
    } else {
      setSelectedCategories(
        filteredCategories.filter((cat) => selectedIds.has(cat.id))
      );
    }
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setCategories((prev) =>
      prev.filter((cat) => !selectedCategories.some((sc) => sc.id === cat.id))
    );
    setShowDeleteConfirm(false);
    setSelectedCategories([]);
    setSelectedIds(new Set());
    setSelectAll(false);
  };

  const handleSaveCategory = (updatedCategory) => {
    if (editingCategory) {
      setCategories((prev) =>
        prev.map((c) => (c.id === updatedCategory.id ? updatedCategory : c))
      );
      setEditingCategory(null);
    } else {
      setCategories((prev) => [...prev, updatedCategory]);
      setIsAdding(false);
    }
  };

  const handleBack = () => {
    setEditingCategory(null);
    setIsAdding(false);
  };

  const resetFilters = () => {
    setSearchTerm("");
    setSelectedStatus("");
    setSelectedProductCount("");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Hiển thị":
        return "bg-green-100 text-green-800";
      case "Ẩn":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getConditionsSummary = (conditions, conditionLogic) => {
    if (!conditions || conditions.length === 0) return "Không có điều kiện";
    const logicText = conditionLogic === "all" ? "Tất cả" : "Bất kỳ";
    const condSummaries = conditions.map((cond) => {
      const fieldLabel =
        fields.find((f) => f.value === cond.field)?.label || cond.field;
      const opLabel =
        operators.find((o) => o.value === cond.operator)?.label ||
        cond.operator;
      return `${fieldLabel} ${opLabel} "${cond.value}"`;
    });
    return `${logicText}: ${condSummaries.join(", ")}`;
  };

  const fields = [
    { value: "productName", label: "Tên sản phẩm" },
    { value: "category", label: "Danh mục" },
    { value: "brand", label: "Thương hiệu" },
    { value: "price", label: "Giá" }
  ];

  const operators = [
    { value: "exact", label: "bằng" },
    { value: "contains", label: "chứa" },
    { value: "starts_with", label: "bắt đầu bằng" },
    { value: "greater_than", label: "lớn hơn" },
    { value: "less_than", label: "nhỏ hơn" }
  ];

  if (isAdding || editingCategory) {
    return (
      <ProductCategoryForm
        category={editingCategory}
        onSave={handleSaveCategory}
        onBack={handleBack}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl font-bold text-gray-900">
              Danh sách nhóm sản phẩm
            </h1>
            <button
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <PlusIcon className="w-4 h-4" />
              Thêm nhóm sản phẩm
            </button>
          </div>

          {/* Search and Filter Toggle */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            >
              <FunnelIcon className="w-4 h-4 mr-2" />
              {showFilters ? "Ẩn bộ lọc" : "Bộ lọc"}
              <ChevronUpDownIcon
                className={`w-4 h-4 ml-2 transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              />
            </button>
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm theo tên nhóm sản phẩm..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Filters - Collapsible */}
          {showFilters && (
            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase">
                    Trạng thái
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase">
                    Số sản phẩm
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={selectedProductCount}
                    onChange={(e) => setSelectedProductCount(e.target.value)}
                  >
                    {productCounts.map((count) => (
                      <option key={count} value={count}>
                        {count}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4">
                <button
                  onClick={resetFilters}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <XMarkIcon className="w-4 h-4" />
                  Reset
                </button>
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Áp dụng
                </button>
              </div>
            </div>
          )}

          {/* Bulk Actions */}
          {selectedIds.size > 0 && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex justify-between items-center mb-6">
              <span className="text-sm text-gray-600">
                Đã chọn {selectedIds.size} nhóm sản phẩm
              </span>
              <button
                onClick={() => handleDelete()}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
              >
                <TrashIcon className="w-4 h-4" />
                Xóa
              </button>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">
                Danh sách ({filteredCategories.length})
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-12">
                      <input
                        type="checkbox"
                        className="rounded border-gray-300"
                        onChange={toggleSelectAll}
                        checked={selectAll}
                      />
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-16">
                      Hình ảnh
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tên nhóm
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Số sản phẩm
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Trạng thái
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Điều kiện
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {paginatedCategories.map((cat) => (
                    <tr key={cat.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 whitespace-nowrap">
                        <input
                          type="checkbox"
                          className="rounded border-gray-300"
                          checked={selectedIds.has(cat.id)}
                          onChange={() => toggleSelect(cat.id)}
                        />
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="w-10 h-10 object-cover rounded"
                        />
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">
                          {cat.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {cat.description}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {cat.productCount}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
                            cat.status
                          )}`}
                        >
                          {cat.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
                        <div className="line-clamp-2">
                          {getConditionsSummary(
                            cat.conditions,
                            cat.conditionLogic
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredCategories.length === 0 && (
              <div className="text-center py-12">
                <CheckCircleIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Không có nhóm sản phẩm nào
                </h3>
                <p className="text-gray-500">
                  Hãy thử thay đổi bộ lọc để bắt đầu.
                </p>
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Trước
              </button>
              <span className="px-3 py-2 text-sm text-gray-700">
                {currentPage} / {totalPages}
              </span>
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="px-3 py-2 border border-gray-300 text-sm rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Sau
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Xác nhận xóa
            </h3>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn xóa{" "}
              {selectedCategories.length > 1
                ? `${selectedCategories.length} nhóm`
                : `nhóm "${selectedCategories[0]?.name}"`}
              ?
              <br />
              <span className="text-sm text-red-600">
                Hành động này không thể hoàn tác.
              </span>
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GroupsPage;
