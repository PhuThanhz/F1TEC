// src/modules/users/page/suppliers/ListPage.jsx
import React from "react";

const SupplierListPage = () => (
  <div className="p-6 min-h-screen bg-gray-50">
    <h2 className="text-2xl font-bold mb-6 text-gray-900">
      Danh sách Nhãn hàng
    </h2>
    <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <h3 className="text-lg font-semibold">Tất cả Nhãn hàng</h3>
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors">
          Thêm mới
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Tên
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Mã
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Loại
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Hành động
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                Nike Vietnam
              </td>
              <td className="px-6 py-4 text-sm text-gray-500">NH001</td>
              <td className="px-6 py-4 text-sm text-gray-500">Thời trang</td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                <button className="text-indigo-600 hover:text-indigo-900">
                  Xem
                </button>
                <button className="text-green-600 hover:text-green-900">
                  Sửa
                </button>
              </td>
            </tr>
            {/* Thêm rows mock hoặc fetch data */}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default SupplierListPage;
