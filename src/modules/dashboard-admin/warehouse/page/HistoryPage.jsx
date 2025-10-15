// src/modules/dashboard-admin/warehouse/page/HistoryPage.jsx
import React, { useState } from "react";
import { MagnifyingGlassIcon, CalendarIcon } from "@heroicons/react/24/outline";
// import { DateRangePicker } from 'react-date-range'; // Uncomment nếu dùng thư viện này

const HistoryPage = () => {
  const [history] = useState([
    {
      id: 1,
      action: "Nhập hàng",
      product: "Sản phẩm X",
      quantity: 100,
      date: "2025-10-01",
      user: "Admin A"
    },
    {
      id: 2,
      action: "Xuất kho",
      product: "Sản phẩm Y",
      quantity: 50,
      date: "2025-10-05",
      user: "Staff B"
    },
    {
      id: 3,
      action: "Điều chuyển",
      product: "Sản phẩm Z",
      quantity: 20,
      date: "2025-10-10",
      user: "Admin C"
    }
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  // const [dateRange, setDateRange] = useState([{ startDate: new Date(), endDate: new Date(), key: 'selection' }]); // Uncomment nếu dùng

  const filteredHistory = history.filter(
    (item) =>
      item.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.product.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Lịch sử kho</h1>
        <div className="flex space-x-4">
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700">
            <CalendarIcon className="h-5 w-5" />
            <span>Lọc ngày</span>
          </button>
        </div>
      </div>
      {/* {dateRange && (
        <DateRangePicker
          ranges={dateRange}
          onChange={(item) => setDateRange([item.selection])}
          className="mb-6"
        />
      )} Uncomment nếu dùng react-date-range */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Hành động
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sản phẩm
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Số lượng
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ngày
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Người thực hiện
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredHistory.map((item) => (
              <tr key={item.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {item.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.action}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.product}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {item.user}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistoryPage;
