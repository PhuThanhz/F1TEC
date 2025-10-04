import React from "react";

const CustomProductForm = ({ customProduct, onCustomChange, onAddCustom }) => {
  return (
    <div className="border rounded p-3 bg-gray-50">
      <p className="font-medium mb-2">Hoặc tạo sản phẩm tuỳ ý</p>
      <div className="grid grid-cols-3 gap-2">
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={customProduct.name}
          onChange={(e) =>
            onCustomChange({
              ...customProduct,
              name: e.target.value
            })
          }
          className="col-span-3 border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Giá"
          value={customProduct.price}
          onChange={(e) =>
            onCustomChange({
              ...customProduct,
              price: e.target.value
            })
          }
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="SL"
          value={customProduct.quantity}
          onChange={(e) =>
            onCustomChange({
              ...customProduct,
              quantity: Number(e.target.value)
            })
          }
          className="border p-2 rounded"
        />
        <button
          type="button"
          onClick={onAddCustom}
          className="col-span-3 px-4 py-2 bg-gray-700 text-white rounded"
        >
          Thêm sản phẩm tuỳ ý
        </button>
      </div>
    </div>
  );
};

export default CustomProductForm;
