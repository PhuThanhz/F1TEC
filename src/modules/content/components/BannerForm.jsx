// BannerForm.jsx (updated to match PromotionForm logic and style)
import React, { useState, useEffect } from "react";
import { ArrowLeftIcon, CalendarIcon } from "@heroicons/react/24/outline";
import { PhotoIcon } from "@heroicons/react/24/outline";

const BannerForm = ({ banner, onSave, onBack }) => {
  const isEdit = !!banner;
  const [formData, setFormData] = useState({
    title: banner?.title || "",
    position: banner?.position || "",
    link: banner?.link || "",
    image: banner?.image || "",
    startDate: banner?.startDate || "",
    endDate: banner?.endDate || ""
  });

  useEffect(() => {
    if (banner) {
      setFormData({
        title: banner.title || "",
        position: banner.position || "",
        link: banner.link || "",
        image: banner.image || "",
        startDate: banner.startDate || "",
        endDate: banner.endDate || ""
      });
    } else {
      setFormData({
        title: "",
        position: "",
        link: "",
        image: "",
        startDate: "",
        endDate: ""
      });
    }
  }, [banner]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedBanner = {
      ...(isEdit ? { id: banner.id } : {}),
      title: formData.title,
      position: formData.position,
      link: formData.link,
      image: formData.image,
      startDate: formData.startDate,
      endDate: formData.endDate,
      status: isEdit ? banner.status : "Hiển thị", // Default status
      order: isEdit ? banner.order : Date.now(), // Default order
      impressions: isEdit ? banner.impressions : 0,
      clicks: isEdit ? banner.clicks : 0,
      ctr: isEdit ? banner.ctr : 0
    };
    onSave(updatedBanner);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        image: URL.createObjectURL(file)
      }));
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">
            {isEdit ? "Chỉnh sửa" : "Tạo mới"} Banner
          </h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tiêu đề */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Tiêu đề <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleFormChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Banner Hè 2025 - Sushi Sale"
                required
              />
            </div>

            {/* Vị trí */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Vị trí hiển thị <span className="text-red-500">*</span>
              </label>
              <select
                name="position"
                value={formData.position}
                onChange={handleFormChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              >
                <option value="">Chọn vị trí</option>
                <option value="Homepage Slider">Homepage Slider</option>
                <option value="Category Page">Category Page</option>
                <option value="Mobile App">Mobile App</option>
                <option value="Footer Banner">Footer Banner</option>
              </select>
            </div>

            {/* Link đích */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Link đích <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                name="link"
                value={formData.link}
                onChange={handleFormChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="https://example.com/products/sushi-collection"
                required
              />
            </div>

            {/* Ảnh banner */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Ảnh banner <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
              />
              {formData.image && (
                <img
                  src={formData.image}
                  alt="Banner preview"
                  className="mt-2 w-48 h-24 object-cover rounded-lg border"
                />
              )}
            </div>

            {/* Thời gian */}
            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                Thời gian hiển thị <span className="text-red-500">*</span>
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
                  <span className="block text-xs text-gray-500">Đến ngày</span>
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

            <div className="flex justify-end gap-3 pt-8 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                <CalendarIcon className="w-4 h-4" />
                {isEdit ? "Cập nhật" : "Tạo banner"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BannerForm;
