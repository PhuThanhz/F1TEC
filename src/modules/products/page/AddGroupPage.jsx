import React, { useState } from "react";
import {
  ArrowLeftIcon,
  PhotoIcon,
  XMarkIcon,
  PlusIcon,
  TagIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  InformationCircleIcon,
  CheckCircleIcon
} from "@heroicons/react/24/outline";

const AddGroupPage = ({ onAddCategory, onBack }) => {
  const [activeTab, setActiveTab] = useState("basic");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image: null,
    selectionMode: "automatic",
    conditionLogic: "all",
    conditions: [
      {
        field: "productName",
        operator: "contains",
        value: ""
      }
    ],
    seo: {
      metaTitle: "",
      metaDescription: "",
      slug: ""
    },
    status: "active"
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCategory = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      image: formData.image ? URL.createObjectURL(formData.image) : null,
      productCount: 0,
      status: formData.status,
      selectionMode: formData.selectionMode,
      conditionLogic: formData.conditionLogic,
      conditions: formData.conditions,
      seo: formData.seo
    };
    onAddCategory(newCategory);
    onBack();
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
        { field: "productName", operator: "contains", value: "" }
      ]
    });
  };

  const removeCondition = (index) => {
    if (formData.conditions.length > 1) {
      const newConditions = formData.conditions.filter((_, i) => i !== index);
      setFormData({ ...formData, conditions: newConditions });
    }
  };

  const handleImageRemove = () => {
    setFormData({ ...formData, image: null });
  };

  const fields = [
    { value: "productName", label: "Tên sản phẩm" },
    { value: "category", label: "Danh mục" },
    { value: "brand", label: "Thương hiệu" },
    { value: "tag", label: "Tag" },
    { value: "price", label: "Giá" },
    { value: "stock", label: "Tồn kho" }
  ];

  const operators = {
    text: [
      { value: "contains", label: "chứa" },
      { value: "exact", label: "bằng chính xác" },
      { value: "starts_with", label: "bắt đầu bằng" },
      { value: "ends_with", label: "kết thúc bằng" }
    ],
    number: [
      { value: "equals", label: "bằng" },
      { value: "greater_than", label: "lớn hơn" },
      { value: "less_than", label: "nhỏ hơn" },
      { value: "between", label: "trong khoảng" }
    ]
  };

  const getOperatorsForField = (field) => {
    if (field === "price" || field === "stock") {
      return operators.number;
    }
    return operators.text;
  };

  const tabs = [
    { id: "basic", label: "Thông tin cơ bản", icon: InformationCircleIcon },
    { id: "conditions", label: "Điều kiện", icon: Cog6ToothIcon },
    { id: "seo", label: "SEO", icon: MagnifyingGlassIcon }
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Thêm nhóm sản phẩm mới
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Tạo nhóm sản phẩm để tổ chức và quản lý dễ dàng hơn
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          {/* Tabs */}
          <div className="border-b border-gray-200">
            <div className="flex gap-1 p-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {/* Basic Info Tab */}
            {activeTab === "basic" && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên nhóm sản phẩm <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="VD: Sản phẩm Apple, Thực phẩm Nhật Bản..."
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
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
                    rows={4}
                    placeholder="Mô tả ngắn gọn về nhóm sản phẩm này..."
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hình ảnh đại diện
                  </label>
                  {!formData.image ? (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all">
                      <input
                        type="file"
                        className="hidden"
                        id="image-upload"
                        accept="image/*"
                        onChange={(e) =>
                          setFormData({ ...formData, image: e.target.files[0] })
                        }
                      />
                      <label
                        htmlFor="image-upload"
                        className="cursor-pointer flex flex-col items-center gap-3"
                      >
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                          <PhotoIcon className="w-8 h-8 text-gray-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700">
                            Nhấn để tải ảnh lên
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            PNG, JPG tối đa 5MB (Khuyến nghị: 400x400px)
                          </p>
                        </div>
                      </label>
                    </div>
                  ) : (
                    <div className="relative inline-block">
                      <img
                        src={URL.createObjectURL(formData.image)}
                        alt="Preview"
                        className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200"
                      />
                      <button
                        type="button"
                        onClick={handleImageRemove}
                        className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                      >
                        <XMarkIcon className="w-4 h-4" />
                      </button>
                      <p className="mt-2 text-xs text-gray-600">
                        {formData.image.name}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng thái
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, status: "active" })
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.status === "active"
                          ? "border-green-500 bg-green-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <CheckCircleIcon className="w-5 h-5 text-green-600" />
                        <span className="font-medium text-gray-900">
                          Hiển thị
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Nhóm sẽ hiển thị công khai
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, status: "hidden" })
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.status === "hidden"
                          ? "border-gray-500 bg-gray-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <XMarkIcon className="w-5 h-5 text-gray-600" />
                        <span className="font-medium text-gray-900">Ẩn</span>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Chỉ admin có thể xem
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Conditions Tab */}
            {activeTab === "conditions" && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex gap-3">
                    <InformationCircleIcon className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-blue-900 font-medium">
                        Cách hoạt động
                      </p>
                      <p className="text-sm text-blue-700 mt-1">
                        Sản phẩm sẽ tự động được thêm vào nhóm nếu đáp ứng các
                        điều kiện bạn đặt ra bên dưới.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Chế độ chọn sản phẩm
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, selectionMode: "automatic" })
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.selectionMode === "automatic"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="font-medium text-gray-900">Tự động</div>
                      <div className="text-sm text-gray-500 mt-1">
                        Sản phẩm tự động cập nhật theo điều kiện
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, selectionMode: "manual" })
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        formData.selectionMode === "manual"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="font-medium text-gray-900">Thủ công</div>
                      <div className="text-sm text-gray-500 mt-1">
                        Bạn tự chọn từng sản phẩm
                      </div>
                    </button>
                  </div>
                </div>

                {formData.selectionMode === "automatic" && (
                  <>
                    <div className="border-t border-gray-200 pt-6">
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Logic điều kiện
                      </label>
                      <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50">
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
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                          />
                          <div>
                            <span className="text-sm font-medium text-gray-900">
                              Tất cả điều kiện (AND)
                            </span>
                            <p className="text-xs text-gray-500">
                              Phải đáp ứng tất cả
                            </p>
                          </div>
                        </label>
                        <label className="flex items-center gap-2 px-4 py-3 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50">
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
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                          />
                          <div>
                            <span className="text-sm font-medium text-gray-900">
                              Bất kỳ điều kiện (OR)
                            </span>
                            <p className="text-xs text-gray-500">
                              Chỉ cần 1 điều kiện
                            </p>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">
                            Điều kiện lọc sản phẩm
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">
                            Sản phẩm phải phù hợp với các điều kiện sau:
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={addCondition}
                          className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <PlusIcon className="w-4 h-4" />
                          Thêm điều kiện
                        </button>
                      </div>

                      <div className="space-y-3">
                        {formData.conditions.map((condition, index) => (
                          <div
                            key={index}
                            className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-3">
                              <select
                                value={condition.field}
                                onChange={(e) => {
                                  handleConditionChange(
                                    index,
                                    "field",
                                    e.target.value
                                  );
                                  // Reset operator when field changes
                                  handleConditionChange(
                                    index,
                                    "operator",
                                    getOperatorsForField(e.target.value)[0]
                                      .value
                                  );
                                }}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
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
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                              >
                                {getOperatorsForField(condition.field).map(
                                  (op) => (
                                    <option key={op.value} value={op.value}>
                                      {op.label}
                                    </option>
                                  )
                                )}
                              </select>
                              <input
                                type={
                                  condition.field === "price" ||
                                  condition.field === "stock"
                                    ? "number"
                                    : "text"
                                }
                                value={condition.value}
                                onChange={(e) =>
                                  handleConditionChange(
                                    index,
                                    "value",
                                    e.target.value
                                  )
                                }
                                placeholder="Nhập giá trị..."
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                              />
                            </div>
                            {formData.conditions.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeCondition(index)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              >
                                <XMarkIcon className="w-5 h-5" />
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      {formData.conditions.length > 0 && (
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                          <p className="text-xs text-gray-600">
                            <strong>Ví dụ:</strong>{" "}
                            {formData.conditionLogic === "all"
                              ? "Tất cả"
                              : "Bất kỳ"}{" "}
                            sản phẩm mà{" "}
                            {formData.conditions.map((c, i) => {
                              const field = fields.find(
                                (f) => f.value === c.field
                              )?.label;
                              const op = getOperatorsForField(c.field).find(
                                (o) => o.value === c.operator
                              )?.label;
                              return (
                                <span key={i}>
                                  {i > 0 &&
                                    ` ${
                                      formData.conditionLogic === "all"
                                        ? "VÀ"
                                        : "HOẶC"
                                    } `}
                                  <strong>{field}</strong> {op} "
                                  <strong>{c.value || "..."}</strong>"
                                </span>
                              );
                            })}
                          </p>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {formData.selectionMode === "manual" && (
                  <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-lg">
                    <TagIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 mb-2">Chế độ thủ công</p>
                    <p className="text-sm text-gray-400">
                      Bạn sẽ chọn sản phẩm sau khi tạo nhóm này
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* SEO Tab */}
            {activeTab === "seo" && (
              <div className="space-y-6">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <p className="text-sm text-gray-600">
                    Tối ưu hóa nhóm sản phẩm cho công cụ tìm kiếm như Google để
                    tăng khả năng hiển thị.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tiêu đề SEO (Meta Title)
                  </label>
                  <input
                    type="text"
                    value={formData.seo.metaTitle}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        seo: { ...formData.seo, metaTitle: e.target.value }
                      })
                    }
                    placeholder={formData.name || "Tự động lấy từ tên nhóm"}
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-500">
                      Độ dài tối ưu: 50-60 ký tự
                    </p>
                    <p
                      className={`text-xs ${
                        (formData.seo.metaTitle || formData.name || "").length >
                        60
                          ? "text-red-500"
                          : "text-gray-400"
                      }`}
                    >
                      {(formData.seo.metaTitle || formData.name || "").length}
                      /60
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mô tả SEO (Meta Description)
                  </label>
                  <textarea
                    value={formData.seo.metaDescription}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        seo: {
                          ...formData.seo,
                          metaDescription: e.target.value
                        }
                      })
                    }
                    rows={4}
                    placeholder="Mô tả ngắn gọn cho kết quả tìm kiếm..."
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  />
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-xs text-gray-500">
                      Độ dài tối ưu: 150-160 ký tự
                    </p>
                    <p
                      className={`text-xs ${
                        formData.seo.metaDescription.length > 160
                          ? "text-red-500"
                          : "text-gray-400"
                      }`}
                    >
                      {formData.seo.metaDescription.length}/160
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    URL Slug
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-500">/nhom/</span>
                    <input
                      type="text"
                      value={formData.seo.slug}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          seo: { ...formData.seo, slug: e.target.value }
                        })
                      }
                      placeholder="san-pham-apple"
                      className="flex-1 border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Sử dụng chữ thường và gạch ngang
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h5 className="text-sm font-semibold text-gray-900 mb-3">
                    📱 Xem trước kết quả tìm kiếm
                  </h5>
                  <div className="space-y-1">
                    <div className="text-blue-600 text-lg hover:underline cursor-pointer">
                      {formData.seo.metaTitle ||
                        formData.name ||
                        "Tên nhóm sản phẩm"}
                    </div>
                    <div className="text-green-700 text-xs">
                      https://example.com/nhom/
                      {formData.seo.slug || "url-nhom"}
                    </div>
                    <div className="text-sm text-gray-600">
                      {formData.seo.metaDescription ||
                        formData.description ||
                        "Mô tả sẽ hiển thị ở đây..."}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-between items-center gap-3 pt-6 border-t border-gray-200 mt-8">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <CheckCircleIcon className="w-5 h-5" />
                Tạo nhóm sản phẩm
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddGroupPage;
