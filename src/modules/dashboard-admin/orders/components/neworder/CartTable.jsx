import React from "react";

const CartTable = ({ cart, onQuantityUpdate, onRemoveItem, formatPrice }) => {
  return (
    <div>
      <h3 className="font-semibold mb-2">Giỏ hàng</h3>
      {cart.length === 0 ? (
        <p className="text-sm text-gray-500">Chưa có sản phẩm nào</p>
      ) : (
        <table className="w-full text-sm border">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 border">Sản phẩm</th>
              <th className="p-2 border">Biến thể</th>
              <th className="p-2 border">Đơn giá</th>
              <th className="p-2 border">SL</th>
              <th className="p-2 border">Thành tiền</th>
              <th className="p-2 border"></th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id} className="text-center">
                <td className="border p-2">{item.name}</td>
                <td className="border p-2">{item.variant || "-"}</td>
                <td className="border p-2">{formatPrice(item.price)}</td>
                <td className="border p-2">
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) =>
                      onQuantityUpdate(item.id, Number(e.target.value))
                    }
                    className="w-16 border rounded p-1 text-center"
                  />
                </td>
                <td className="border p-2 font-medium">
                  {formatPrice(item.price * item.quantity)}
                </td>
                <td className="border p-2">
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    className="text-red-600 text-xs"
                  >
                    Xoá
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default CartTable;
