import React, { useState, useEffect } from "react";
import {
  ArrowLeftIcon,
  CalendarIcon,
  CheckIcon,
  ClipboardIcon,
  PlayIcon,
  PauseIcon
} from "@heroicons/react/24/outline";

const PromotionForm = ({ campaign, onSave, onBack }) => {
  const isEdit = !!campaign;
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessView, setShowSuccessView] = useState(false);
  const [savedCampaign, setSavedCampaign] = useState(null);

  const [formData, setFormData] = useState({
    name: campaign?.name || "",
    description: campaign?.description || "",
    banner: campaign?.banner || "",
    type: campaign?.type || "Flash Sale",
    products: campaign?.products ? campaign.products.join(", ") : "",
    budget: campaign?.budget || "",
    quantityLimit: campaign?.quantityLimit || "",
    startDate: campaign?.startDate || "",
    endDate: campaign?.endDate || "",
    priority: campaign?.priority || "",
    status: campaign?.status || "Sắp diễn ra"
  });

  useEffect(() => {
    if (campaign) {
      setFormData({
        name: campaign.name || "",
        description: campaign.description || "",
        banner: campaign.banner || "",
        type: campaign.type || "Flash Sale",
        products: campaign.products ? campaign.products.join(", ") : "",
        budget: campaign.budget || "",
        quantityLimit: campaign.quantityLimit || "",
        startDate: campaign.startDate || "",
        endDate: campaign.endDate || "",
        priority: campaign.priority || "",
        status: campaign.status || "Sắp diễn ra"
      });
    }
  }, [campaign]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currentStep < totalSteps) {
      console.warn("Submit bị chặn vì chưa hoàn tất các bước");
      return;
    }
    setIsLoading(true);
    try {
      const updatedCampaign = {
        ...(isEdit ? { id: campaign.id } : { id: Date.now() }),
        name: formData.name,
        description: formData.description,
        banner: formData.banner,
        type: formData.type,
        products: formData.products.split(",").map((p) => p.trim()),
        budget: parseInt(formData.budget) || 0,
        quantityLimit: formData.quantityLimit
          ? parseInt(formData.quantityLimit)
          : null,
        startDate: formData.startDate,
        endDate: formData.endDate,
        priority: parseInt(formData.priority) || 1,
        status: formData.status,
        revenue: isEdit ? campaign.revenue : 0,
        ordersCount: isEdit ? campaign.ordersCount : 0,
        customersCount: isEdit ? campaign.customersCount : 0,
        topProducts: isEdit ? campaign.topProducts : [],
        history: isEdit ? campaign.history : []
      };
      await onSave(updatedCampaign);
      setSavedCampaign(updatedCampaign);
      setShowSuccessView(true);
      setCurrentStep(0); // Ẩn steps
    } catch (error) {
      console.error("Lỗi khi lưu chương trình:", error);
      alert("Có lỗi xảy ra, vui lòng thử lại!");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    const newStatus =
      savedCampaign.status === "Đang chạy" ? "Sắp diễn ra" : "Đang chạy";
    const updated = { ...savedCampaign, status: newStatus };
    try {
      await onSave(updated);
      setSavedCampaign(updated);
    } catch (error) {
      console.error("Lỗi khi cập nhật trạng thái:", error);
      alert("Có lỗi xảy ra!");
    }
  };

  const handleCopyName = () => {
    navigator.clipboard.writeText(savedCampaign.name);
    alert("Đã sao chép tên chương trình: " + savedCampaign.name);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleBannerChange = (e) => {
    if (e.target.files[0]) {
      setFormData((prev) => ({
        ...prev,
        banner: URL.createObjectURL(e.target.files[0])
      }));
    }
  };

  const nextStep = () => {
    if (currentStep === 1 && !formData.name) return;
    if (currentStep === 2 && !formData.type) return;
    if (currentStep === 3 && !formData.products) return;
    if (currentStep === 4 && (!formData.budget || !formData.quantityLimit))
      return;
    if (currentStep === 5 && (!formData.startDate || !formData.endDate)) return;
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const steps = [
    { number: 1, title: "Tên chương trình", description: "Tên và mô tả" },
    { number: 2, title: "Hình thức", description: "Loại khuyến mãi" },
    { number: 3, title: "Sản phẩm", description: "Thêm sản phẩm" },
    { number: 4, title: "Ngân sách", description: "Giới hạn số lượng" },
    { number: 5, title: "Thời gian", description: "Lịch chạy" },
    { number: 6, title: "Ưu tiên & Trạng thái", description: "Hoàn tất" }
  ];

  // Preview data
  const previewData = {
    benefits: [
      `Loại: ${formData.type}`,
      `Tên: ${formData.name || "Chưa đặt tên"}`
    ],
    details: [
      `Sản phẩm: ${
        formData.products ? formData.products.split(",").length : 0
      } sản phẩm`,
      `Ngân sách: ${formData.budget.toLocaleString()}₫`,
      `Giới hạn: ${formData.quantityLimit || "Không giới hạn"}`,
      `Thời gian: ${formData.startDate || "Chưa đặt"} - ${
        formData.endDate || "Chưa đặt"
      }`,
      `Ưu tiên: ${formData.priority || 1}`
    ]
  };

  if (showSuccessView && savedCampaign) {
    return (
      <SuccessView
        campaign={savedCampaign}
        onToggleStatus={handleToggleStatus}
        onCopyName={handleCopyName}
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
                {isEdit ? "Chỉnh sửa" : "Tạo mới"} Chương trình khuyến mãi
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
          {/* Step 1: Tên chương trình */}
          {currentStep === 1 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Tên chương trình</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Tên chương trình <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="Flash Sale Hè 2025"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Mô tả ngắn
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    rows={3}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                    placeholder="Chi tiết chương trình..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Hình thức */}
          {currentStep === 2 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Hình thức khuyến mãi
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Banner / Ảnh đại diện
                  </label>
                  <input
                    type="file"
                    onChange={handleBannerChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                  {formData.banner && (
                    <img
                      src={formData.banner}
                      alt="Banner"
                      className="mt-2 w-48 h-24 object-cover rounded"
                    />
                  )}
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Hình thức khuyến mãi <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  >
                    <option value="Flash Sale">Flash Sale</option>
                    <option value="Giảm giá %">Giảm giá %</option>
                    <option value="Giảm giá tiền">Giảm giá tiền</option>
                    <option value="Mua 1 Tặng 1">Mua 1 Tặng 1</option>
                    <option value="Mua nhiều giảm thêm">
                      Mua nhiều giảm thêm
                    </option>
                    <option value="Khuyến mãi theo nhóm sản phẩm / brand">
                      Khuyến mãi theo nhóm sản phẩm / brand
                    </option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Sản phẩm */}
          {currentStep === 3 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Sản phẩm tham gia</h3>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Thêm sản phẩm tham gia
                </label>
                <textarea
                  name="products"
                  value={formData.products}
                  onChange={handleFormChange}
                  rows={4}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                  placeholder="Nhập ID hoặc tên sản phẩm, cách nhau bởi dấu phẩy..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Ngân sách */}
          {currentStep === 4 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Ngân sách & Giới hạn
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Ngân sách (₫)
                  </label>
                  <input
                    type="number"
                    name="budget"
                    value={formData.budget}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="500000000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Số lượng giới hạn
                  </label>
                  <input
                    type="number"
                    name="quantityLimit"
                    value={formData.quantityLimit}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="10000"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Thời gian */}
          {currentStep === 5 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">Thời gian chạy</h3>
              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">
                  Thời gian chạy <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <span className="block text-xs text-gray-500">Từ ngày</span>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <span className="block text-xs text-gray-500">
                      Đến ngày
                    </span>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      required
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Ưu tiên & Trạng thái */}
          {currentStep === 6 && (
            <div>
              <h3 className="text-lg font-semibold mb-4">
                Ưu tiên & Trạng thái
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Ưu tiên hiển thị (số nhỏ hơn ưu tiên cao hơn)
                  </label>
                  <input
                    type="number"
                    name="priority"
                    value={formData.priority}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="1"
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      checked={formData.status === "Đang chạy"}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          status: e.target.checked ? "Đang chạy" : "Sắp diễn ra"
                        }))
                      }
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                    />
                    <span className="text-sm text-gray-700">
                      Kích hoạt chương trình
                    </span>
                  </label>
                </div>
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
                      {isEdit ? "Cập nhật" : "Tạo chương trình"}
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
                  checked={formData.status === "Đang chạy"}
                  onChange={() => {}} // Preview only
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                />
                <span className="text-sm text-gray-700">
                  Kích hoạt chương trình
                </span>
              </label>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

const SuccessView = ({ campaign, onToggleStatus, onCopyName, onBack }) => {
  const isActive = campaign.status === "Đang chạy";
  const typeLabel = campaign.type;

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
          Chương trình đã tạo thành công
        </h1>
        <div className="w-32"></div> {/* Spacer for alignment */}
      </div>

      {/* Main Content - Centered */}
      <div className="flex-1 flex items-start justify-center p-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm w-full max-w-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {campaign.name}
              </h2>
              <p className="text-sm text-gray-500">Chương trình khuyến mãi</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={onCopyName}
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
          {campaign.description && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Mô tả
              </label>
              <p className="text-sm text-gray-900">{campaign.description}</p>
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
                <p className="text-sm text-gray-900">{campaign.startDate}</p>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Đến ngày
                </label>
                <p className="text-sm text-gray-900">{campaign.endDate}</p>
              </div>
            </div>
          </div>

          {/* Loại khuyến mãi */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Loại khuyến mãi
            </label>
            <p className="text-sm text-gray-900">{typeLabel}</p>
          </div>

          {/* Sản phẩm */}
          {campaign.products && campaign.products.length > 0 && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Sản phẩm
              </label>
              <p className="text-sm text-gray-900">
                {campaign.products.length} sản phẩm
              </p>
            </div>
          )}

          {/* Ngân sách */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Ngân sách
            </label>
            <p className="text-sm text-gray-900">
              {campaign.budget.toLocaleString()}₫
            </p>
          </div>

          {/* Giới hạn số lượng */}
          {campaign.quantityLimit && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Giới hạn số lượng
              </label>
              <p className="text-sm text-gray-900">{campaign.quantityLimit}</p>
            </div>
          )}

          {/* Ưu tiên */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Ưu tiên
            </label>
            <p className="text-sm text-gray-900">Cấp {campaign.priority}</p>
          </div>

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
              {campaign.status}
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

export default PromotionForm;
