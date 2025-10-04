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
  DocumentCheckIcon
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
        seo: category.seo || {
          metaTitle: "",
          metaDescription: ""
        },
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
        seo: {
          metaTitle: "",
          metaDescription: ""
        },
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
      conditions: formData.conditions,
      seo: formData.seo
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

  const handleSeoChange = (field, value) => {
    setFormData({
      ...formData,
      seo: { ...formData.seo, [field]: value }
    });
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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Quay lại"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">
            {isEdit ? "Chỉnh sửa nhóm sản phẩm" : "Thêm nhóm sản phẩm mới"}
          </h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Thông tin chung */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Thông tin chung
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên nhóm sản phẩm{" "}
                    <span className="text-gray-500">(Ví dụ: Nhóm Apple)</span>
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
                    Mô tả
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    rows={3}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    placeholder="Mô tả ngắn gọn về nhóm sản phẩm..."
                  />
                </div>
              </div>
            </div>

            {/* Hình ảnh */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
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

            {/* Các điều kiện */}
            <div className="border-b border-gray-200 pb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Các điều kiện
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Các sản phẩm sẽ được tự động đưa vào danh mục này dựa vào các
                điều kiện bên dưới.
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
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Các sản phẩm phải phù hợp:
                      </label>
                      {formData.conditions.map((condition, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 mb-3 p-3 bg-white rounded-lg border border-gray-200"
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
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                              className="p-1 text-red-600 hover:text-red-900"
                            >
                              <DocumentCheckIcon className="w-4 h-4" />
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

            {/* Tối ưu SEO */}
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Tối ưu SEO
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Thiết lập các thẻ mô tả giúp khách hàng dễ dàng tìm thấy danh
                mục này trên công cụ tìm kiếm như Google.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tiêu đề SEO (Meta Title)
                  </label>
                  <input
                    type="text"
                    value={formData.seo.metaTitle}
                    onChange={(e) =>
                      handleSeoChange("metaTitle", e.target.value)
                    }
                    placeholder="Tiêu đề hiển thị trên Google (tối đa 60 ký tự)"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.seo.metaTitle.length}/60
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mô tả SEO (Meta Description)
                  </label>
                  <textarea
                    value={formData.seo.metaDescription}
                    onChange={(e) =>
                      handleSeoChange("metaDescription", e.target.value)
                    }
                    rows={3}
                    placeholder="Mô tả ngắn gọn cho kết quả tìm kiếm (tối đa 160 ký tự)"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                  <p className="mt-1 text-xs text-gray-500">
                    {formData.seo.metaDescription.length}/160
                  </p>
                </div>
              </div>
            </div>

            {/* Trạng thái */}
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
                <option value="Hiển thị">Hiển thị</option>
                <option value="Ẩn">Ẩn</option>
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
      conditions: [{ field: "brand", operator: "exact", value: "Hakubaku" }],
      seo: { metaTitle: "", metaDescription: "" }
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
      conditions: [{ field: "brand", operator: "exact", value: "Chuchubaby" }],
      seo: { metaTitle: "", metaDescription: "" }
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
      conditions: [{ field: "brand", operator: "exact", value: "Kobayashi" }],
      seo: { metaTitle: "", metaDescription: "" }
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
      conditions: [
        { field: "brand", operator: "exact", value: "Popin Cookin" }
      ],
      seo: { metaTitle: "", metaDescription: "" }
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
      conditions: [{ field: "brand", operator: "exact", value: "Nissui" }],
      seo: { metaTitle: "", metaDescription: "" }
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
      conditions: [{ field: "brand", operator: "exact", value: "ReFa" }],
      seo: { metaTitle: "", metaDescription: "" }
    }
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectAll, setSelectAll] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const filters = [
    { value: "all", label: "Tất cả" },
    { value: "active", label: "Hiển thị" },
    { value: "inactive", label: "Ẩn" }
  ];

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
          if (selectedFilter === "all") return true;
          return selectedFilter === "active"
            ? cat.status === "Hiển thị"
            : cat.status === "Ẩn";
        }),
    [categories, searchTerm, selectedFilter]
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

  const Button = ({
    children,
    variant = "primary",
    size = "md",
    onClick,
    className = "",
    ...props
  }) => {
    const baseClasses =
      "inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2";
    const sizeClasses =
      size === "sm" ? "px-3 py-1.5 text-sm" : "px-4 py-2 text-sm";
    let variantClasses;

    switch (variant) {
      case "primary":
        variantClasses =
          "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500";
        break;
      case "secondary":
        variantClasses =
          "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-blue-500";
        break;
      case "destructive":
        variantClasses =
          "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500";
        break;
      case "ghost":
        variantClasses = "text-gray-700 hover:bg-gray-100 hover:text-gray-900";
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
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  };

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
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-semibold text-gray-900">
            Danh sách nhóm sản phẩm
          </h1>
          <Button onClick={() => setIsAdding(true)}>
            <PlusIcon className="w-4 h-4 mr-2" />
            Thêm nhóm sản phẩm
          </Button>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <div className="relative flex-1">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm kiếm"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <FunnelIcon className="w-4 h-4 text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {filters.map((filter) => (
                <option key={filter.value} value={filter.value}>
                  {filter.label}
                </option>
              ))}
            </select>
            <ChevronUpDownIcon className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Table or Empty State */}
      {filteredCategories.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-gray-200 shadow-sm">
          <CheckCircleIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-500 text-lg">
            Không tìm thấy nhóm sản phẩm nào.
          </p>
          <Button onClick={() => setIsAdding(true)} className="mt-4">
            Thêm nhóm đầu tiên
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <input
                    type="checkbox"
                    checked={selectAll}
                    onChange={toggleSelectAll}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hình ảnh
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tên nhóm
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Số sản phẩm
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Điều kiện nhóm
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedCategories.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4 whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={selectedIds.has(cat.id)}
                      onChange={() => toggleSelect(cat.id)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {cat.name}
                  </td>
                  <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500">
                    {cat.productCount}
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-500 max-w-xs">
                    {getConditionsSummary(cat.conditions, cat.conditionLogic)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Bulk Actions if selected */}
          {selectedIds.size > 0 && (
            <div className="bg-blue-50 px-4 py-3 border-t border-blue-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-blue-700">
                  Đã chọn {selectedIds.size} mục
                </span>
                <div className="space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete()}
                  >
                    Xóa đã chọn
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Hiển thị {(currentPage - 1) * itemsPerPage + 1} đến{" "}
                {Math.min(
                  currentPage * itemsPerPage,
                  filteredCategories.length
                )}{" "}
                của {filteredCategories.length} kết quả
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
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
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
    </div>
  );
};

export default GroupsPage;
