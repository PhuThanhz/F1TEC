import React, { useState } from "react";

const AssignDelivery = ({ orders, carriers, drivers, onAssign }) => {
  const [selectedCarrier, setSelectedCarrier] = useState("");
  const [selectedDriver, setSelectedDriver] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState("");

  const handleAssign = (orderId) => {
    if (!selectedCarrier && !selectedDriver)
      return alert("Vui lòng chọn đơn vị vận chuyển hoặc tài xế.");
    const assignment = selectedCarrier
      ? {
          type: "carrier",
          carrierId: selectedCarrier,
          method: deliveryMethod || "Tiết kiệm"
        }
      : { type: "driver", driverId: selectedDriver };
    onAssign(orderId, assignment);
    setSelectedCarrier("");
    setSelectedDriver("");
    setDeliveryMethod("");
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Phân công đơn hàng (Chỉ đơn chờ giao)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Đơn vị vận chuyển
          </label>
          <select
            value={selectedCarrier}
            onChange={(e) => {
              setSelectedCarrier(e.target.value);
              setDeliveryMethod("");
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Chọn vận chuyển</option>
            {carriers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          {selectedCarrier && (
            <>
              <label className="block text-sm font-medium text-gray-700 mt-2 mb-1">
                Phương thức
              </label>
              <select
                value={deliveryMethod}
                onChange={(e) => setDeliveryMethod(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="">Tiết kiệm (mặc định)</option>
                {carriers
                  .find((c) => c.id == selectedCarrier)
                  ?.methods.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
              </select>
            </>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tài xế nội bộ (hoặc)
          </label>
          <select
            value={selectedDriver}
            onChange={(e) => setSelectedDriver(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Chọn tài xế</option>
            {drivers.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-2">
        {orders.length === 0 ? (
          <p className="text-gray-500 text-sm text-center py-4">
            Không có đơn chờ phân công.
          </p>
        ) : (
          orders.map((order) => (
            <div
              key={order.id}
              className="flex justify-between items-center p-3 bg-gray-50 border border-gray-200 rounded-md"
            >
              <div className="text-sm">
                <div className="font-medium text-gray-900">
                  {order.id} - {order.customerName}
                </div>
                <div className="text-gray-500">{order.address}</div>
              </div>
              <button
                onClick={() => handleAssign(order.id)}
                className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Phân công
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AssignDelivery;
