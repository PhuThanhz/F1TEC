import React from "react";

const CustomerForm = ({ formData, onInputChange }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <h2 className="font-semibold mb-4">Khách hàng</h2>
      <input
        type="text"
        name="customerName"
        value={formData.customerName}
        onChange={onInputChange}
        placeholder="Tên khách hàng"
        className="w-full border border-gray-300 rounded-lg p-2 mb-3"
      />
      <input
        type="tel"
        name="phone"
        value={formData.phone}
        onChange={onInputChange}
        placeholder="Số điện thoại"
        className="w-full border border-gray-300 rounded-lg p-2 mb-3"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={onInputChange}
        placeholder="Email"
        className="w-full border border-gray-300 rounded-lg p-2 mb-3"
      />
      <textarea
        name="address"
        value={formData.address}
        onChange={onInputChange}
        placeholder="Địa chỉ giao hàng"
        rows={2}
        className="w-full border border-gray-300 rounded-lg p-2"
      />
    </div>
  );
};

export default CustomerForm;
