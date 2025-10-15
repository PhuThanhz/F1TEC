// OrdersTable.jsx - Component mới tách riêng cho bảng hiển thị dữ liệu
import { CheckCircleIcon, UserIcon } from "@heroicons/react/24/outline";

export default function OrdersTable({
  filteredOrders,
  bulkSelected,
  bulkActions,
  handleBulkSelect,
  selectAll,
  openModal,
  getPaymentStatusTag,
  getShippingStatusTag,
  getOrderStatusTag, // Thêm prop mới cho trạng thái đơn hàng
  formatMoney,
  isAnimating,
  orders,
  navigate
}) {
  return (
    <>
      {/* Bulk Actions - Enhanced with icons and better colors */}
      {bulkSelected.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 p-4 shadow-md">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <span className="text-sm font-semibold text-blue-800 flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4" />
              Đã chọn {bulkSelected.length} đơn hàng
            </span>
            <div className="flex gap-3">
              {bulkActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Table - Enhanced with better headers, actions column, and hover effects */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        <div
          className={`p-6 space-y-6 transition-opacity duration-300 ${
            isAnimating ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    <input
                      type="checkbox"
                      checked={
                        bulkSelected.length === filteredOrders.length &&
                        filteredOrders.length > 0
                      }
                      onChange={(e) => selectAll(e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Mã
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Ngày tạo
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Khách hàng
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Trạng thái
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Thanh toán
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Giao hàng
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    COD
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Tổng tiền
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                    Kênh
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 cursor-pointer"
                    onClick={() => openModal(order)}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        checked={bulkSelected.includes(order.id)}
                        onChange={(e) =>
                          handleBulkSelect(order.id, e.target.checked)
                        }
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      {order.createdDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {order.customerName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getOrderStatusTag(order.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getPaymentStatusTag(order.paymentStatus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getShippingStatusTag(order.shippingStatus)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatMoney(order.codAmount || order.total * 0.1)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">
                      {formatMoney(order.total)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 bg-gray-100 text-xs rounded-full text-gray-700">
                        {order.platform || "Web"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State - Enhanced with better styling */}
          {filteredOrders.length === 0 && (
            <div className="text-center py-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-b-2xl">
              <UserIcon className="w-16 h-16 mx-auto mb-6 text-gray-400" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Không có đơn hàng nào
              </h3>
              <p className="text-gray-500">
                Hãy thử thay đổi bộ lọc hoặc tạo đơn hàng mới để bắt đầu.
              </p>
              <button
                onClick={() => navigate("/new-order")}
                className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Tạo đơn hàng đầu tiên
              </button>
            </div>
          )}

          {/* Pagination - Enhanced with better buttons and shadows */}
          {Math.ceil(orders.length / 10) > 1 && (
            <div className="px-6 py-5 bg-gradient-to-r from-gray-50 to-gray-100 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-gray-600">
                Hiển thị 1 đến {Math.min(10, filteredOrders.length)} của{" "}
                {filteredOrders.length} kết quả
              </div>
              <div className="flex items-center space-x-2">
                <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50">
                  Trước
                </button>
                <span className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm">
                  Trang 1 / {Math.ceil(filteredOrders.length / 10)}
                </span>
                <button className="px-3 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors text-sm disabled:opacity-50">
                  Sau
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
