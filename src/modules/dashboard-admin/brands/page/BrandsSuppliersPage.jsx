import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeftIcon,
  LinkIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon
} from "@heroicons/react/24/outline";

const mockConnections = [
  {
    id: 1,
    brandName: "Nike",
    supplierName: "ABC Corp",
    status: "Connected",
    connectedAt: "2025-01-10"
  },
  {
    id: 2,
    brandName: "Adidas",
    supplierName: "XYZ Ltd",
    status: "Pending",
    connectedAt: "2025-02-05"
  },
  {
    id: 3,
    brandName: "Puma",
    supplierName: "DEF Inc",
    status: "Connected",
    connectedAt: "2025-03-01"
  }
];

export default function BrandsSuppliersPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const filteredConnections = mockConnections.filter(
    (conn) =>
      conn.brandName.toLowerCase().includes(search.toLowerCase()) ||
      conn.supplierName.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    if (window.confirm("Xác nhận xóa kết nối?")) {
      // API call delete here
      console.log(`Delete connection ${id}`);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate("/brands/list")}
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <BuildingOfficeIcon className="h-8 w-8 text-gray-600" />
        <UserGroupIcon className="h-8 w-8 text-gray-600" />
        <h1 className="text-2xl font-bold text-gray-900">
          Kết nối nhà cung cấp
        </h1>
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <div className="relative mb-4">
          <input
            type="text"
            placeholder="Tìm kiếm thương hiệu hoặc nhà cung cấp..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
          />
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-2.5" />
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Thương hiệu
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nhà cung cấp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Trạng thái
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ngày kết nối
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Hành động
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredConnections.map((conn) => (
                <tr key={conn.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {conn.brandName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {conn.supplierName}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        conn.status === "Connected"
                          ? "bg-green-100 text-green-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}
                    >
                      {conn.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {conn.connectedAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button
                      onClick={() => {
                        /* Edit logic */
                      }}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      <PencilIcon className="h-4 w-4 inline" /> Sửa
                    </button>
                    <button
                      onClick={() => handleDelete(conn.id)}
                      className="text-red-600 hover:text-red-900"
                    >
                      <TrashIcon className="h-4 w-4 inline" /> Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredConnections.length === 0 && (
          <p className="text-center text-gray-500 py-8">
            Không tìm thấy kết nối nào.
          </p>
        )}
      </div>
    </div>
  );
}
