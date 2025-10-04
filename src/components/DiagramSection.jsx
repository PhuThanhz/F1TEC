import React from "react";
import { NavLink } from "react-router-dom";
import CodeIcon from "@material-ui/icons/Code";
import EditIcon from "@material-ui/icons/Edit";
import MonetizationOnIcon from "@material-ui/icons/MonetizationOn";

const DiagramSection = ({ searchTerm, filterValue }) => {
  const sections = [
    {
      title: "Trung tâm Quản lý",
      icon: <CodeIcon className="w-6 h-6 mr-2 text-indigo-500" />,
      items: [
        {
          to: "/orders",
          label: "Quản lý Đơn hàng",
          value: "120",
          status: "active"
        },
        {
          to: "/transport",
          label: "Quản lý Vận chuyển",
          value: "90%",
          status: "active"
        },
        {
          to: "/inventory",
          label: "Quản lý Kho",
          value: "567",
          status: "active"
        },
        {
          to: "/products",
          label: "Quản lý Sản phẩm",
          value: "250",
          status: "active"
        }
      ]
    },
    {
      title: "Tiếp thị & Thương hiệu",
      icon: <EditIcon className="w-6 h-6 mr-2 text-indigo-500" />,
      items: [
        {
          to: "/promotions",
          label: "Quản lý Nội dung & KM",
          value: "5",
          status: "active"
        },
        {
          to: "/brands",
          label: "Quản lý Thương hiệu",
          value: "10",
          status: "active"
        }
      ]
    },
    {
      title: "Người dùng & Tài chính",
      icon: <MonetizationOnIcon className="w-6 h-6 mr-2 text-indigo-500" />,
      items: [
        {
          to: "/users",
          label: "Quản lý Người dùng",
          value: "50",
          status: "active"
        },
        {
          to: "/accounts",
          label: "Quản lý Tài khoản",
          value: "30",
          status: "active"
        },
        {
          to: "/payments",
          label: "Quản lý Thanh toán & Đối soát",
          value: "5M VNĐ",
          status: "active"
        },
        {
          to: "/sync",
          label: "Quản lý Đồng bộ & ĐH Đa kênh",
          value: "100%",
          status: "active"
        }
      ]
    }
  ];

  return (
    <div className="diagram-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 p-6 bg-gray-50 rounded-xl">
      {sections.map(({ title, icon, items }) => (
        <div
          key={title}
          className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          <h2 className="text-2xl font-bold text-indigo-700 mb-6 flex items-center">
            {icon}
            {title}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {items
              .filter((item) =>
                item.label.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .filter((item) => !filterValue || item.status === filterValue)
              .map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="group relative bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-lg hover:from-indigo-100 hover:to-blue-100 transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="neon-card-content">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                      {item.label}
                    </h3>
                    <p className="text-2xl font-bold text-indigo-500">
                      {item.value}
                    </p>
                  </div>
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-indigo-300 rounded-lg transition-all"></div>
                </NavLink>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DiagramSection;
