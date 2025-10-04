import React from "react";

const OrderInfoForm = ({
  formData,
  onSelectChange,
  platformOptions,
  sellerOptions,
  paymentOptions,
  shippingOptions
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 space-y-3">
      <h2 className="font-semibold mb-4">Thông tin khác</h2>
      <select
        name="platform"
        value={formData.platform}
        onChange={onSelectChange}
        className="w-full border border-gray-300 rounded-lg p-2"
      >
        {platformOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <select
        name="seller"
        value={formData.seller}
        onChange={onSelectChange}
        className="w-full border border-gray-300 rounded-lg p-2"
      >
        {sellerOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <select
        name="paymentMethod"
        value={formData.paymentMethod}
        onChange={onSelectChange}
        className="w-full border border-gray-300 rounded-lg p-2"
      >
        {paymentOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <select
        name="shippingProvider"
        value={formData.shippingProvider}
        onChange={onSelectChange}
        className="w-full border border-gray-300 rounded-lg p-2"
      >
        {shippingOptions.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default OrderInfoForm;
