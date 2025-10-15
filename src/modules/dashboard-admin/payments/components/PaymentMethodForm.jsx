import React, { useState, useEffect, useMemo } from "react";
import { toast } from "react-toastify";
import {
  ArrowLeftIcon,
  CalendarIcon,
  ImageIcon,
  BanknotesIcon,
  KeyIcon,
  LinkIcon
} from "@heroicons/react/24/outline";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const PaymentMethodForm = ({ method, onSave, onBack }) => {
  const isEdit = !!method;
  const [formData, setFormData] = useState({
    name: method?.name || "",
    type: method?.type || "",
    logo: method?.logo || null,
    fee: method?.fee || 0,
    active: method?.active || true,
    merchantId: method?.merchantId || "",
    apiKey: method?.apiKey || "",
    secretKey: method?.secretKey || "",
    callbackUrl: method?.callbackUrl || ""
  });
  const [testResult, setTestResult] = useState(null);
  const [testLoading, setTestLoading] = useState(false);

  // Compute errors using useMemo to avoid re-renders
  const errors = useMemo(() => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Tên phương thức là bắt buộc";
    if (!formData.type) newErrors.type = "Loại phương thức là bắt buộc";
    if (formData.fee < 0) newErrors.fee = "Phí phải >= 0";
    return newErrors;
  }, [formData]);

  const isValid = Object.keys(errors).length === 0;

  const typeOptions = [
    { value: "COD", label: "COD (Thanh toán khi nhận hàng)" },
    { value: "BANK_TRANSFER", label: "Chuyển khoản ngân hàng" },
    { value: "WALLET", label: "Ví điện tử (Momo, ZaloPay, ShopeePay…)" },
    {
      value: "GATEWAY",
      label: "Cổng thanh toán (VNPay, OnePay, Stripe, PayPal…)"
    },
    { value: "CARD", label: "Thẻ nội địa / quốc tế (ATM, Visa, MasterCard)" }
  ];

  useEffect(() => {
    if (method) {
      setFormData({
        name: method.name || "",
        type: method.type || "",
        logo: method.logo || null,
        fee: method.fee || 0,
        active: method.active || true,
        merchantId: method.merchantId || "",
        apiKey: method.apiKey || "",
        secretKey: method.secretKey || "",
        callbackUrl: method.callbackUrl || ""
      });
    }
  }, [method]);

  const handleTestConnection = async () => {
    if (!formData.merchantId || !formData.apiKey) {
      toast.warning("Vui lòng điền Merchant ID và API Key trước khi test!");
      return;
    }
    setTestLoading(true);
    // Simulate API test
    setTimeout(() => {
      const success = Math.random() > 0.3; // 70% pass
      setTestResult(success ? "Pass ✅" : "Fail ❌");
      toast[success ? "success" : "error"](
        success ? "Kết nối thành công!" : "Kết nối thất bại!"
      );
      setTestLoading(false);
    }, 1500);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.size > 1024 * 1024) {
      toast.warning("File logo quá lớn (tối đa 1MB)!");
      return;
    }
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, logo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) {
      toast.warning("Vui lòng kiểm tra lỗi form!");
      return;
    }
    onSave({ ...formData, id: isEdit ? method.id : Date.now() });
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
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
            {isEdit ? "Chỉnh sửa" : "Thêm mới"} Phương thức thanh toán
          </h1>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Tên phương thức <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  className={`w-full px-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="VD: COD (Thanh toán khi nhận hàng)"
                />
                {errors.name && (
                  <p className="text-red-500 text-xs">{errors.name}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Loại <span className="text-red-500">*</span>
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleFormChange}
                  className={`w-full px-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm ${
                    errors.type ? "border-red-500" : "border-gray-300"
                  }`}
                >
                  <option value="">Chọn loại</option>
                  {typeOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                {errors.type && (
                  <p className="text-red-500 text-xs">{errors.type}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Logo
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
                {formData.logo && (
                  <img
                    src={formData.logo}
                    alt="Preview"
                    className="mt-2 w-24 h-16 object-cover rounded"
                  />
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Phí giao dịch (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  name="fee"
                  value={formData.fee}
                  onChange={handleFormChange}
                  className={`w-full px-3 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm ${
                    errors.fee ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="0"
                />
                {errors.fee && (
                  <p className="text-red-500 text-xs">{errors.fee}</p>
                )}
              </div>
            </div>

            {/* Cấu hình API */}
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-700 flex items-center space-x-2">
                <KeyIcon className="w-4 h-4" />
                <span>Cấu hình API</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Merchant ID
                  </label>
                  <input
                    type="text"
                    name="merchantId"
                    value={formData.merchantId}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="Nhập Merchant ID"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    API Key
                  </label>
                  <input
                    type="password"
                    name="apiKey"
                    value={formData.apiKey}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="Nhập API Key"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Secret Key
                  </label>
                  <input
                    type="password"
                    name="secretKey"
                    value={formData.secretKey}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="Nhập Secret Key"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Callback URL
                  </label>
                  <input
                    type="url"
                    name="callbackUrl"
                    value={formData.callbackUrl}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    placeholder="https://example.com/callback"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={
                    testLoading || !formData.merchantId || !formData.apiKey
                  }
                  className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MagnifyingGlassIcon className="w-4 h-4" />
                  {testLoading ? "Đang test..." : "Test kết nối"}
                </button>
                {testResult && (
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      testResult.includes("Pass")
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {testResult}
                  </span>
                )}
                {testResult?.includes("Fail") && (
                  <button
                    type="button"
                    onClick={handleTestConnection}
                    className="px-4 py-2.5 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors text-sm"
                  >
                    Thử lại
                  </button>
                )}
              </div>
            </div>

            {/* Trạng thái */}
            <div className="space-y-2 pt-4 border-t border-gray-200">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  name="active"
                  checked={formData.active}
                  onChange={handleFormChange}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                />
                <span className="text-sm text-gray-700">Bật phương thức</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={!isValid}
                className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CalendarIcon className="w-4 h-4" />
                {isEdit ? "Cập nhật" : "Thêm phương thức"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PaymentMethodForm;
