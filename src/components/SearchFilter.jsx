import React, { useState, useEffect } from "react";

const SearchFilter = ({ onSearch, onFilter }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterValue, setFilterValue] = useState("");

  useEffect(() => {
    onSearch(searchTerm);
  }, [searchTerm, onSearch]);

  useEffect(() => {
    onFilter(filterValue);
  }, [filterValue, onFilter]);

  return (
    <div className="bg-white p-4 rounded-lg shadow-md mb-6 flex flex-col md:flex-row items-center justify-between">
      <div className="w-full md:w-1/3 mb-4 md:mb-0">
        <input
          type="text"
          placeholder="Tìm kiếm..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="w-full md:w-1/3 mb-4 md:mb-0">
        <select
          value={filterValue}
          onChange={(e) => setFilterValue(e.target.value)}
          className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Lọc theo trạng thái</option>
          <option value="active">Hoạt động</option>
          <option value="inactive">Không hoạt động</option>
        </select>
      </div>
      <button
        onClick={() => alert("Chức năng thêm mới sẽ được triển khai!")}
        className="group relative flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
      >
        <span className="material-icons text-xl group-hover:rotate-90 transition-transform duration-300">
          add
        </span>
        Thêm mới
      </button>
    </div>
  );
};

export default SearchFilter;
