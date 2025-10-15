import React from "react";

const PaymentSummary = ({
  total,
  discount,
  shippingFee,
  discountCode,
  onDiscountChange,
  onApplyDiscount,
  formatPrice
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <h2 className="font-semibold mb-4">Thanh toán</h2>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={discountCode}
          onChange={(e) => onDiscountChange(e.target.value)}
          placeholder="Nhập mã khuyến mãi"
          className="flex-1 border border-gray-300 rounded-lg p-2"
        />
        <button
          type="button"
          onClick={onApplyDiscount}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Áp dụng
        </button>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Tiền hàng</span>
          <span>{formatPrice(total)}</span>
        </div>
        <div className="flex justify-between">
          <span>Giảm giá</span>
          <span className="text-red-600">- {formatPrice(discount)}</span>
        </div>
        <div className="flex justify-between">
          <span>Phí vận chuyển</span>
          <span>{formatPrice(shippingFee)}</span>
        </div>
        <div className="flex justify-between font-bold border-t pt-2">
          <span>Tổng tiền</span>
          <span>{formatPrice(total - discount + shippingFee)}</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
