import React, { useState, useEffect } from "react";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ClipboardIcon,
  PlayIcon,
  PauseIcon
} from "@heroicons/react/24/outline";

const VoucherForm = ({ voucher, onSave, onBack }) => {
  const isEdit = !!voucher;
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessView, setShowSuccessView] = useState(false);
  const [savedVoucher, setSavedVoucher] = useState(null);

  const [formData, setFormData] = useState({
    code: voucher?.code || "",
    description: voucher?.description || "",
    promotionType: voucher?.promotionType || "order_discount",
    type: voucher?.type || "%",
    value: voucher?.value || "",
    minOrder: voucher?.minOrder || "",
    maxUsesSystem: voucher?.maxUsesSystem || "",
    maxUsesPerUser: voucher?.maxUsesPerUser || "",
    customerGroup: voucher?.customerGroup || "",
    brand: voucher?.brand || "",
    productCategory: voucher?.productCategory || "",
    startDate: voucher?.startDate || "2025-10-04",
    startTime: voucher?.startTime || "09:00",
    endDate: voucher?.endDate || "2025-10-11",
    endTime: voucher?.endTime || "23:59",
    limitSchedule: voucher?.limitSchedule || false,
    weeklySchedule: voucher?.weeklySchedule || {
      monday: { active: false, startTime: "", endTime: "" },
      tuesday: { active: false, startTime: "", endTime: "" },
      wednesday: { active: false, startTime: "", endTime: "" },
      thursday: { active: false, startTime: "", endTime: "" },
      friday: { active: false, startTime: "", endTime: "" },
      saturday: { active: false, startTime: "", endTime: "" },
      sunday: { active: false, startTime: "", endTime: "" }
    },
    status: voucher?.status || "Nháp",
    benefits: voucher?.benefits || "",
    minCondition: voucher?.minCondition || "none",
    minQuantity: voucher?.minQuantity || "",
    discountAmount: voucher?.discountAmount || 0,
    customerTarget: voucher?.customerTarget || "all",
    customerGroupValue: voucher?.customerGroupValue || "",
    applicableChannels: voucher?.applicableChannels || "all",
    applicableChannelsValue: voucher?.applicableChannelsValue || "",
    applicableBranches: voucher?.applicableBranches || "all",
    applicableBranchesValue: voucher?.applicableBranchesValue || "",
    deliveryAreas: voucher?.deliveryAreas || "nationwide",
    deliveryAreasValue: voucher?.deliveryAreasValue || "",
    applicableWithOtherPromos: voucher?.applicableWithOtherPromos || false,
    applicableWithPrograms: voucher?.applicableWithPrograms || false
  });

  useEffect(() => {
    if (voucher) {
      setFormData({
        code: voucher.code || "",
        description: voucher.description || "",
        promotionType: voucher.promotionType || "order_discount",
        type: voucher.type || "%",
        value: voucher.value || "",
        minOrder: voucher.minOrder || "",
        maxUsesSystem: voucher.maxUsesSystem || "",
        maxUsesPerUser: voucher.maxUsesPerUser || "",
        customerGroup: voucher.customerGroup || "",
        brand: voucher.brand || "",
        productCategory: voucher.productCategory || "",
        startDate: voucher.startDate || "2025-10-04",
        startTime: voucher.startTime || "09:00",
        endDate: voucher.endDate || "2025-10-11",
        endTime: voucher.endTime || "23:59",
        limitSchedule: voucher.limitSchedule || false,
        weeklySchedule: voucher.weeklySchedule || {
          monday: { active: false, startTime: "", endTime: "" },
          tuesday: { active: false, startTime: "", endTime: "" },
          wednesday: { active: false, startTime: "", endTime: "" },
          thursday: { active: false, startTime: "", endTime: "" },
          friday: { active: false, startTime: "", endTime: "" },
          saturday: { active: false, startTime: "", endTime: "" },
          sunday: { active: false, startTime: "", endTime: "" }
        },
        status: voucher.status || "Nháp",
        benefits: voucher.benefits || "",
        minCondition: voucher.minCondition || "none",
        minQuantity: voucher.minQuantity || "",
        discountAmount: voucher.discountAmount || 0,
        customerTarget: voucher.customerTarget || "all",
        customerGroupValue: voucher.customerGroupValue || "",
        applicableChannels: voucher.applicableChannels || "all",
        applicableChannelsValue: voucher.applicableChannelsValue || "",
        applicableBranches: voucher.applicableBranches || "all",
        applicableBranchesValue: voucher.applicableBranchesValue || "",
        deliveryAreas: voucher.deliveryAreas || "nationwide",
        deliveryAreasValue: voucher.deliveryAreasValue || "",
        applicableWithOtherPromos: voucher.applicableWithOtherPromos || false,
        applicableWithPrograms: voucher.applicableWithPrograms || false
      });
    }
  }, [voucher]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currentStep < totalSteps) {
      console.warn("Submit bị chặn vì chưa hoàn tất các bước");
      return;
    }
    setIsLoading(true);
    try {
      const updatedVoucher = {
        ...(isEdit ? { id: voucher.id } : { id: Date.now() }),
        code: formData.code,
        description: formData.description,
        promotionType: formData.promotionType,
        type: formData.type,
        value: parseFloat(formData.value) || 0,
        minOrder:
          formData.minCondition === "value"
            ? parseFloat(formData.minOrder) || 0
            : null,
        maxUsesSystem: formData.maxUsesSystem
          ? parseInt(formData.maxUsesSystem)
          : null,
        maxUsesPerUser: parseInt(formData.maxUsesPerUser) || 1,
        customerGroup: formData.customerGroup,
        brand: formData.brand,
        productCategory: formData.productCategory,
        startDate: formData.startDate,
        startTime: formData.startTime,
        endDate: formData.endDate,
        endTime: formData.endTime,
        limitSchedule: formData.limitSchedule,
        weeklySchedule: formData.limitSchedule ? formData.weeklySchedule : null,
        status: formData.status,
        benefits: formData.benefits,
        minCondition: formData.minCondition,
        minQuantity:
          formData.minCondition === "quantity"
            ? parseInt(formData.minQuantity) || 0
            : null,
        discountAmount: parseFloat(formData.discountAmount) || 0,
        customerTarget: formData.customerTarget,
        customerGroupValue: formData.customerGroupValue,
        applicableChannels: formData.applicableChannels,
        applicableChannelsValue: formData.applicableChannelsValue,
        applicableBranches: formData.applicableBranches,
        applicableBranchesValue: formData.applicableBranchesValue,
        deliveryAreas: formData.deliveryAreas,
        deliveryAreasValue: formData.deliveryAreasValue,
        applicableWithOtherPromos: formData.applicableWithOtherPromos,
        applicableWithPrograms: formData.applicableWithPrograms,
        usedCount: isEdit ? voucher.usedCount : 0,
        history: isEdit ? voucher.history : []
      };
      await onSave(updatedVoucher);
      setSavedVoucher(updatedVoucher);
      setShowSuccessView(true);
      setCurrentStep(0); // Ẩn steps
    } catch (error) {
      console.error("Lỗi khi lưu voucher:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    const newStatus =
      savedVoucher.status === "Kích hoạt" ? "Nháp" : "Kích hoạt";
    const updated = { ...savedVoucher, status: newStatus };
    try {
      await onSave(updated);
      setSavedVoucher(updated);
    } catch (error) {
      console.error("Lỗi khi cập nhật trạng thái:", error);
      alert("Có lỗi xảy ra!");
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(savedVoucher.code);
    alert("Đã sao chép mã: " + savedVoucher.code);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox" && name.startsWith("weeklySchedule.")) {
      const day = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        weeklySchedule: {
          ...prev.weeklySchedule,
          [day]: {
            ...prev.weeklySchedule[day],
            active: checked,
            ...(checked && {
              startTime: prev.weeklySchedule[day].startTime || "00:00",
              endTime: prev.weeklySchedule[day].endTime || "23:59"
            })
          }
        }
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value
      }));
    }
  };

  const handleWeeklyTimeChange = (day, field, value) => {
    setFormData((prev) => ({
      ...prev,
      weeklySchedule: {
        ...prev.weeklySchedule,
        [day]: {
          ...prev.weeklySchedule[day],
          [field]: value
        }
      }
    }));
  };

  const generateCode = () => {
    const newCode =
      "SAVE" + Math.random().toString(36).substr(2, 6).toUpperCase();
    setFormData((prev) => ({ ...prev, code: newCode }));
  };

  const nextStep = () => {
    if (currentStep === 1 && !formData.code) return;
    if (currentStep === 2 && (!formData.startDate || !formData.endDate)) return;
    if (currentStep === 3 && !formData.promotionType) return;
    if (
      currentStep === 4 &&
      formData.promotionType === "order_discount" &&
      (!formData.type || !formData.value)
    )
      return;
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const isOrderDiscount = formData.promotionType === "order_discount";
  const isProductDiscount = formData.promotionType === "product_discount";
  const isShippingDiscount = formData.promotionType === "shipping_discount";
  const isFixedPrice = formData.promotionType === "fixed_price";

  const steps = [
    { number: 1, title: "Mã khuyến mãi", description: "Tạo mã và mô tả" },
    { number: 2, title: "Thời gian hiệu lực", description: "Lịch trình" },
    { number: 3, title: "Loại khuyến mãi", description: "Chọn loại" },
    {
      number: 4,
      title: "Cấu hình khuyến mãi",
      description: "Mức giảm hoặc đồng giá"
    },
    {
      number: 5,
      title: "Giới hạn sử dụng",
      description: "Điều kiện tối thiểu"
    },
    {
      number: 6,
      title: "Đối tượng khách hàng",
      description: "Giới hạn đối tượng"
    },
    { number: 7, title: "Trạng thái & Lợi ích", description: "Hoàn tất" }
  ];

  const daysOfWeek = [
    { key: "monday", label: "Thứ 2" },
    { key: "tuesday", label: "Thứ 3" },
    { key: "wednesday", label: "Thứ 4" },
    { key: "thursday", label: "Thứ 5" },
    { key: "friday", label: "Thứ 6" },
    { key: "saturday", label: "Thứ 7" },
    { key: "sunday", label: "Chủ Nhật" }
  ];

  const InputField = ({
    label,
    name,
    value,
    onChange,
    placeholder,
    type = "text",
    required = false,
    className = ""
  }) => {
    const commonClasses = `w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-200 ${className}`;

    if (type === "textarea") {
      return (
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
          <textarea
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={commonClasses}
            required={required}
            rows={4}
          />
        </div>
      );
    }

    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={commonClasses}
          required={required}
        />
      </div>
    );
  };

  const SelectField = ({
    label,
    name,
    value,
    onChange,
    children,
    required = false,
    disabled = false
  }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm bg-white disabled:bg-gray-100"
      >
        {children}
      </select>
    </div>
  );

  const DateTimeField = ({ label, value, onChange, required = false }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type="datetime-local"
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
        required={required}
      />
    </div>
  );

  const RadioGroup = ({
    label,
    name,
    value,
    onChange,
    options,
    inline = false
  }) => (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div
        className={`space-y-${inline ? "0" : "2"} ${
          inline ? "flex flex-wrap gap-4" : ""
        }`}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={`flex items-center space-x-2 ${
              inline ? "w-full sm:w-auto" : ""
            }`}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={onChange}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
            />
            <span className="text-sm text-gray-700">{option.label}</span>
          </label>
        ))}
      </div>
    </div>
  );

  // Preview data for form
  const previewData = {
    benefits: [
      isOrderDiscount
        ? formData.type === "%"
          ? `${formData.value}% giảm giá đơn hàng`
          : `${formData.value.toLocaleString()}₫ giảm`
        : isProductDiscount
        ? "Giảm giá sản phẩm"
        : isShippingDiscount
        ? "Giảm giá vận chuyển"
        : isFixedPrice
        ? "Đồng giá"
        : "Other type",
      `Mã: ${formData.code || "Tự động"}`
    ],
    details: [
      `Đơn hàng tối thiểu: ${
        formData.minCondition === "none"
          ? "Không"
          : formData.minOrder
          ? formData.minOrder.toLocaleString() + "₫"
          : "Không"
      }`,
      `Số lượng tối thiểu: ${
        formData.minCondition === "quantity" && formData.minQuantity
          ? formData.minQuantity
          : "Không"
      }`,
      `Sử dụng: Không giới hạn lần toàn hệ thống`,
      `Mỗi khách: Không giới hạn lần`,
      `Nhóm KH: ${formData.customerGroup || "Tất cả"}`,
      `Brand: ${formData.brand || "Tất cả"}`,
      `Danh mục: ${formData.productCategory || "Tất cả"}`,
      `Hiệu lực: ${formData.startDate} ${formData.startTime} - ${formData.endDate} ${formData.endTime}`
    ]
  };

  if (showSuccessView && savedVoucher) {
    return (
      <SuccessView
        voucher={savedVoucher}
        onToggleStatus={handleToggleStatus}
        onCopyCode={handleCopyCode}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Sidebar - Step Indicator */}
      <aside className="w-64 bg-white border-r border-gray-200 p-4 overflow-y-auto">
        <div className="space-y-4">
          <h2 className="text-sm font-medium text-gray-900 mb-4">Các bước</h2>
          {steps.map((step) => (
            <div
              key={step.number}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                currentStep >= step.number
                  ? "bg-blue-50 text-blue-700 border border-blue-200"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  currentStep > step.number
                    ? "bg-green-500 text-white"
                    : currentStep === step.number
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {currentStep > step.number ? (
                  <CheckIcon className="w-3 h-3" />
                ) : (
                  step.number
                )}
              </div>
              <div>
                <p className="text-sm font-medium">{step.title}</p>
                <p className="text-xs text-gray-500">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Center Main Form */}
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              disabled={isLoading}
              className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                {isEdit ? "Chỉnh sửa" : "Tạo mới"} Voucher
              </h1>
              <p className="text-sm text-gray-500">
                Bước {currentStep} / {totalSteps}
              </p>
            </div>
          </div>
          <div className="w-64 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-6"
        >
          {/* Step 1: Mã khuyến mãi */}
          {currentStep === 1 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Mã khuyến mãi</h3>
              <div className="space-y-3">
                <InputField
                  label="Nhập mã khuyến mãi"
                  name="code"
                  value={formData.code}
                  onChange={handleFormChange}
                  placeholder="Nhập mã khuyến mãi..."
                  required
                />
                <button
                  type="button"
                  onClick={generateCode}
                  disabled={isLoading}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Tạo mã tự động
                </button>
                <p className="text-xs text-gray-500">
                  Nhập mã khuyến mãi hoặc để trống để tạo tự động
                </p>
              </div>
              <InputField
                label="Mô tả"
                name="description"
                value={formData.description}
                onChange={handleFormChange}
                placeholder="Nhập mô tả voucher..."
                type="textarea"
                className="resize-none"
              />
            </div>
          )}

          {/* Step 2: Thời gian hiệu lực */}
          {currentStep === 2 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Thời gian hiệu lực</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <DateTimeField
                    label="Từ ngày"
                    value={`${formData.startDate}T${formData.startTime}`}
                    onChange={(e) => {
                      const date = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        startDate: date.slice(0, 10),
                        startTime: date.slice(11, 16)
                      }));
                    }}
                    required
                  />
                  <DateTimeField
                    label="Đến ngày"
                    value={`${formData.endDate}T${formData.endTime}`}
                    onChange={(e) => {
                      const date = e.target.value;
                      setFormData((prev) => ({
                        ...prev,
                        endDate: date.slice(0, 10),
                        endTime: date.slice(11, 16)
                      }));
                    }}
                    required
                  />
                </div>
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    name="limitSchedule"
                    checked={formData.limitSchedule}
                    onChange={handleFormChange}
                    disabled={isLoading}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4 disabled:opacity-50"
                  />
                  <span className="text-sm text-gray-700">
                    Giới hạn ngày và giờ áp dụng trong tuần
                  </span>
                </label>
                {formData.limitSchedule && (
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Giới hạn ngày và giờ áp dụng trong tuần
                    </label>
                    {daysOfWeek.map((day) => (
                      <div
                        key={day.key}
                        className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg"
                      >
                        <input
                          type="checkbox"
                          name={`weeklySchedule.${day.key}.active`}
                          checked={formData.weeklySchedule[day.key].active}
                          onChange={handleFormChange}
                          disabled={isLoading}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4 disabled:opacity-50"
                        />
                        <span className="text-sm text-gray-700 min-w-0 flex-1">
                          {day.label}
                        </span>
                        <input
                          type="time"
                          value={formData.weeklySchedule[day.key].startTime}
                          onChange={(e) =>
                            handleWeeklyTimeChange(
                              day.key,
                              "startTime",
                              e.target.value
                            )
                          }
                          disabled={
                            !formData.weeklySchedule[day.key].active ||
                            isLoading
                          }
                          className="w-28 min-w-[7rem] px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm disabled:bg-gray-100 text-center"
                        />
                        <span className="text-xs text-gray-500"> - </span>
                        <input
                          type="time"
                          value={formData.weeklySchedule[day.key].endTime}
                          onChange={(e) =>
                            handleWeeklyTimeChange(
                              day.key,
                              "endTime",
                              e.target.value
                            )
                          }
                          disabled={
                            !formData.weeklySchedule[day.key].active ||
                            isLoading
                          }
                          className="w-28 min-w-[7rem] px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm disabled:bg-gray-100 text-center"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 3: Loại khuyến mãi */}
          {currentStep === 3 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Loại khuyến mãi</h3>
              <SelectField
                label="Chọn loại khuyến mãi"
                name="promotionType"
                value={formData.promotionType}
                onChange={handleFormChange}
                required
              >
                <option value="order_discount">Giảm giá đơn hàng</option>
                <option value="product_discount">Giảm giá sản phẩm</option>
                <option value="shipping_discount">Giảm giá vận chuyển</option>
                <option value="fixed_price">Đồng giá</option>
              </SelectField>
            </div>
          )}

          {/* Step 4: Cấu hình khuyến mãi */}
          {currentStep === 4 && (
            <div>
              {isOrderDiscount && (
                <>
                  <h3 className="text-lg font-semibold mb-4">
                    Giảm giá đơn hàng
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <SelectField
                        label="Loại giảm"
                        name="type"
                        value={formData.type}
                        onChange={handleFormChange}
                        required
                      >
                        <option value="%">% giảm giá</option>
                        <option value="₫">Giảm tiền cố định</option>
                      </SelectField>
                      <InputField
                        label="Mức giảm"
                        name="value"
                        value={formData.value}
                        onChange={handleFormChange}
                        placeholder="0"
                        type="number"
                        required
                        className="text-right"
                      />
                    </div>
                  </div>
                </>
              )}
              {isProductDiscount && (
                <>
                  <h3 className="text-lg font-semibold mb-4">
                    Giảm giá sản phẩm
                  </h3>
                  <div className="space-y-4">
                    <SelectField
                      label="Loại giảm"
                      name="type"
                      value={formData.type}
                      onChange={handleFormChange}
                      required
                    >
                      <option value="%">% giảm giá</option>
                      <option value="₫">Giảm tiền cố định</option>
                    </SelectField>
                    <InputField
                      label="Mức giảm cho sản phẩm"
                      name="value"
                      value={formData.value}
                      onChange={handleFormChange}
                      placeholder="0"
                      type="number"
                      required
                    />
                    <InputField
                      label="Sản phẩm áp dụng"
                      name="productCategory"
                      value={formData.productCategory}
                      onChange={handleFormChange}
                      placeholder="VD: Điện tử"
                    />
                  </div>
                </>
              )}
              {isShippingDiscount && (
                <>
                  <h3 className="text-lg font-semibold mb-4">
                    Giảm giá vận chuyển
                  </h3>
                  <div className="space-y-4">
                    <InputField
                      label="Mức giảm vận chuyển"
                      name="value"
                      value={formData.value}
                      onChange={handleFormChange}
                      placeholder="0"
                      type="number"
                      required
                    />
                  </div>
                </>
              )}
              {isFixedPrice && (
                <>
                  <h3 className="text-lg font-semibold mb-4">Đồng giá</h3>
                  <div className="space-y-4">
                    <InputField
                      label="Giá đồng giá"
                      name="value"
                      value={formData.value}
                      onChange={handleFormChange}
                      placeholder="0"
                      type="number"
                      required
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {/* Step 5: Giới hạn sử dụng */}
          {currentStep === 5 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Giới hạn sử dụng</h3>
              <div className="space-y-4">
                <RadioGroup
                  label="Điều kiện tối thiểu"
                  name="minCondition"
                  value={formData.minCondition}
                  onChange={handleFormChange}
                  options={[
                    { value: "none", label: "Không yêu cầu" },
                    { value: "value", label: "Giá trị mua tối thiểu" },
                    { value: "quantity", label: "Số lượng sản phẩm tối thiểu" }
                  ]}
                />
                {formData.minCondition === "value" && (
                  <div className="space-y-2">
                    <InputField
                      label="Giá trị mua tối thiểu (₫)"
                      name="minOrder"
                      value={formData.minOrder}
                      onChange={handleFormChange}
                      type="number"
                      placeholder="VD: 500000"
                      className="text-right"
                    />
                    <p className="text-xs text-gray-500 pl-6">
                      Áp dụng cho tất cả sản phẩm
                    </p>
                  </div>
                )}
                {formData.minCondition === "quantity" && (
                  <div className="space-y-2">
                    <InputField
                      label="Số lượng sản phẩm tối thiểu"
                      name="minQuantity"
                      value={formData.minQuantity}
                      onChange={handleFormChange}
                      type="number"
                      placeholder="VD: 2"
                    />
                    <p className="text-xs text-gray-500 pl-6">
                      Áp dụng cho tất cả sản phẩm
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 6: Đối tượng khách hàng */}
          {currentStep === 6 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Đối tượng khách hàng
              </h3>
              <div className="space-y-4">
                <RadioGroup
                  label="Đối tượng khách hàng"
                  name="customerTarget"
                  value={formData.customerTarget}
                  onChange={handleFormChange}
                  options={[
                    { value: "all", label: "Không giới hạn khách hàng" },
                    { value: "group", label: "Nhóm khách hàng" },
                    { value: "custom", label: "Tùy chọn khách hàng" }
                  ]}
                />
                {(formData.customerTarget === "group" ||
                  formData.customerTarget === "custom") && (
                  <InputField
                    label={
                      formData.customerTarget === "group"
                        ? "Nhóm khách hàng"
                        : "Tùy chọn khách hàng"
                    }
                    name="customerGroupValue"
                    value={formData.customerGroupValue}
                    onChange={handleFormChange}
                    placeholder="VD: VIP, Mới"
                  />
                )}
                {isOrderDiscount && (
                  <>
                    <RadioGroup
                      label="Kênh áp dụng"
                      name="applicableChannels"
                      value={formData.applicableChannels}
                      onChange={handleFormChange}
                      options={[
                        { value: "all", label: "Tất cả kênh" },
                        { value: "select", label: "Tùy chọn kênh" }
                      ]}
                    />
                    {formData.applicableChannels === "select" && (
                      <InputField
                        label="Tùy chọn kênh"
                        name="applicableChannelsValue"
                        value={formData.applicableChannelsValue}
                        onChange={handleFormChange}
                        placeholder="VD: Web, App"
                      />
                    )}
                    <RadioGroup
                      label="Chi nhánh áp dụng"
                      name="applicableBranches"
                      value={formData.applicableBranches}
                      onChange={handleFormChange}
                      options={[
                        { value: "all", label: "Tất cả chi nhánh" },
                        { value: "select", label: "Tùy chọn chi nhánh" }
                      ]}
                    />
                    {formData.applicableBranches === "select" && (
                      <InputField
                        label="Tùy chọn chi nhánh"
                        name="applicableBranchesValue"
                        value={formData.applicableBranchesValue}
                        onChange={handleFormChange}
                        placeholder="VD: Hà Nội, TP.HCM"
                      />
                    )}
                    <RadioGroup
                      label="Khu vực giao hàng"
                      name="deliveryAreas"
                      value={formData.deliveryAreas}
                      onChange={handleFormChange}
                      options={[
                        { value: "nationwide", label: "Toàn quốc" },
                        { value: "select", label: "Tùy chọn thành phố" }
                      ]}
                    />
                    {formData.deliveryAreas === "select" && (
                      <InputField
                        label="Tùy chọn thành phố"
                        name="deliveryAreasValue"
                        value={formData.deliveryAreasValue}
                        onChange={handleFormChange}
                        placeholder="VD: Nội thành"
                      />
                    )}
                  </>
                )}
                <div className="space-y-3">
                  <p className="text-sm text-gray-600 font-medium">
                    Khuyến mãi áp dụng chung
                  </p>
                  <p className="text-sm text-gray-600">
                    Mã khuyến mãi có thể áp dụng chung với:
                  </p>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="applicableWithOtherPromos"
                      checked={formData.applicableWithOtherPromos}
                      onChange={handleFormChange}
                      disabled={isLoading}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4 disabled:opacity-50"
                    />
                    <span className="text-sm text-gray-700">
                      Khuyến mãi khác
                    </span>
                  </label>
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      name="applicableWithPrograms"
                      checked={formData.applicableWithPrograms}
                      onChange={handleFormChange}
                      disabled={isLoading}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4 disabled:opacity-50"
                    />
                    <span className="text-sm text-gray-700">
                      Chương trình khuyến mãi khác
                    </span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Trạng thái & Lợi ích */}
          {currentStep === 7 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Trạng thái & Lợi ích
              </h3>
              <div className="space-y-4">
                <div className="space-y-3">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={formData.status === "Kích hoạt"}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          status: e.target.checked ? "Kích hoạt" : "Nháp"
                        }))
                      }
                      disabled={isLoading}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4 disabled:opacity-50"
                    />
                    <span className="text-sm text-gray-700">
                      Hiển thị voucher khuyến mãi
                    </span>
                  </label>
                </div>
                <SelectField
                  label="Chọn loại lợi ích"
                  name="benefits"
                  value={formData.benefits}
                  onChange={handleFormChange}
                  disabled={isLoading}
                >
                  <option value="">Chọn loại...</option>
                  <option value="Giảm giá trực tiếp">Giảm giá trực tiếp</option>
                  <option value="Tích điểm">Tích điểm</option>
                  <option value="Quà tặng">Quà tặng</option>
                </SelectField>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-8 border-t border-gray-200">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1 || isLoading}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Quay lại
            </button>
            <div className="flex gap-3">
              {currentStep === totalSteps ? (
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Đang lưu...
                    </>
                  ) : (
                    <>
                      <CalendarIcon className="w-4 h-4" />
                      {isEdit ? "Cập nhật" : "Tạo mã"}
                    </>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={isLoading}
                  className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Tiếp theo
                  <CheckIcon className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </form>
      </main>

      {/* Right Sidebar - Preview/Summary */}
      <aside className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Tổng quan</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {previewData.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Chi tiết</h3>
            <ul className="space-y-2 text-xs text-gray-500">
              {previewData.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Cài đặt</h3>
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={formData.status === "Kích hoạt"}
                  onChange={() => {}} // Preview only
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                />
                <span className="text-sm text-gray-700">
                  Hiển thị voucher khuyến mãi
                </span>
              </label>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

const SuccessView = ({ voucher, onToggleStatus, onCopyCode, onBack }) => {
  const isActive = voucher.status === "Kích hoạt";
  const promotionTypeLabel =
    voucher.promotionType === "order_discount"
      ? "Giảm giá đơn hàng"
      : voucher.promotionType === "product_discount"
      ? "Giảm giá sản phẩm"
      : voucher.promotionType === "shipping_discount"
      ? "Giảm giá vận chuyển"
      : "Đồng giá";
  const discountLabel =
    voucher.type === "%"
      ? `${voucher.value}%`
      : `${voucher.value.toLocaleString()}₫`;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header with Back Button */}
      <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
        <button
          onClick={onBack}
          className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <ArrowLeftIcon className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-semibold text-gray-900">
          Voucher đã tạo thành công
        </h1>
        <div className="w-32"></div> {/* Spacer for alignment */}
      </div>

      {/* Main Content - Centered */}
      <div className="flex-1 flex items-start justify-center p-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm w-full max-w-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {voucher.code}
              </h2>
              <p className="text-sm text-gray-500">Mã voucher</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onCopyCode}
                className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <ClipboardIcon className="w-5 h-5" />
              </button>
              <button
                onClick={onToggleStatus}
                className={`px-4 py-2 rounded-lg transition-colors font-medium flex items-center gap-1 ${
                  isActive
                    ? "bg-red-100 text-red-600 hover:bg-red-200"
                    : "bg-green-100 text-green-600 hover:bg-green-200"
                }`}
              >
                {isActive ? (
                  <PauseIcon className="w-4 h-4" />
                ) : (
                  <PlayIcon className="w-4 h-4" />
                )}
                {isActive ? "Dừng" : "Kích hoạt"}
              </button>
            </div>
          </div>

          {/* Mô tả */}
          {voucher.description && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Mô tả
              </label>
              <p className="text-sm text-gray-900">{voucher.description}</p>
            </div>
          )}

          {/* Thời gian hiệu lực */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Thời gian hiệu lực
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Từ ngày
                </label>
                <p className="text-sm text-gray-900">
                  {voucher.startDate} {voucher.startTime}
                </p>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Đến ngày
                </label>
                <p className="text-sm text-gray-900">
                  {voucher.endDate} {voucher.endTime}
                </p>
              </div>
            </div>
            {voucher.limitSchedule && (
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Lịch trình
                </label>
                <p className="text-xs text-gray-500">
                  Giới hạn ngày/giờ trong tuần
                </p>
              </div>
            )}
          </div>

          {/* Loại khuyến mãi */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Loại khuyến mãi
            </label>
            <p className="text-sm text-gray-900">{promotionTypeLabel}</p>
          </div>

          {/* Cấu hình khuyến mãi */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Cấu hình
            </label>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {discountLabel}
              </span>
              {voucher.productCategory && (
                <span className="text-sm text-gray-600">
                  cho {voucher.productCategory}
                </span>
              )}
            </div>
          </div>

          {/* Điều kiện tối thiểu */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Điều kiện tối thiểu
            </label>
            <p className="text-sm text-gray-900">
              {voucher.minCondition === "none"
                ? "Không yêu cầu"
                : voucher.minCondition === "value"
                ? `Đơn hàng từ ${voucher.minOrder.toLocaleString()}₫`
                : `Tối thiểu ${voucher.minQuantity} sản phẩm`}
            </p>
          </div>

          {/* Đối tượng khách hàng */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Đối tượng
            </label>
            <p className="text-sm text-gray-900">
              {voucher.customerTarget === "all"
                ? "Tất cả khách hàng"
                : voucher.customerGroupValue || "Tùy chọn"}
            </p>
          </div>

          {/* Lợi ích */}
          {voucher.benefits && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Lợi ích
              </label>
              <p className="text-sm text-gray-900">{voucher.benefits}</p>
            </div>
          )}

          {/* Trạng thái */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Trạng thái
            </label>
            <span
              className={`px-3 py-1 rounded-full text-sm font-medium ${
                isActive
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {voucher.status}
            </span>
          </div>

          {/* Back Button */}
          <div className="pt-4 border-t border-gray-200">
            <button
              onClick={onBack}
              className="w-full px-6 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
            >
              Quay lại danh sách
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoucherForm;
