import React from "react";

const PaymentConfirmationModal = ({
  isOpen,
  formData,
  onClose,
  onConfirm,
  loading,
  total,
  formatPrice,
  paymentOptions
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 w-[450px]">
        <h2 className="text-lg font-semibold mb-4">Tạo đơn hàng</h2>

        {/* Đánh dấu */}
        <div className="flex items-center gap-4 mb-4">
          <button
            className={`flex-1 border rounded p-2 ${
              formData.paymentStatus === "unpaid"
                ? "border-blue-500 bg-blue-50"
                : ""
            }`}
            onClick={() => onConfirm({ ...formData, paymentStatus: "unpaid" })}
          >
            Thanh toán sau
          </button>
          <button
            className={`flex-1 border rounded p-2 ${
              formData.paymentStatus === "paid"
                ? "border-blue-500 bg-blue-50"
                : ""
            }`}
            onClick={() => onConfirm({ ...formData, paymentStatus: "paid" })}
          >
            Đã thanh toán
          </button>
        </div>

        {/* Tổng tiền */}
        <div className="mb-4">
          <p className="text-sm text-gray-500">Tổng tiền cần thanh toán</p>
          <p className="text-xl font-bold">{formatPrice(total)}</p>
        </div>

        {/* Phương thức */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Phương thức thanh toán
          </label>
          <select
            value={formData.paymentMethod}
            onChange={(e) =>
              onConfirm({ ...formData, paymentMethod: e.target.value })
            }
            name="paymentMethod"
            className="w-full border rounded p-2"
          >
            {paymentOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Xác thực */}
        <div className="flex items-center mb-4">
          <input type="checkbox" defaultChecked className="mr-2" />
          <span>Xác thực đơn hàng</span>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100"
          >
            Hủy
          </button>
          <button
            onClick={() => onConfirm(formData)}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Đang tạo..." : "Tạo đơn hàng"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentConfirmationModal;
