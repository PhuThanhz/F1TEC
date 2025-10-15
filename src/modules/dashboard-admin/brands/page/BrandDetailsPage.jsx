import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeftIcon,
  BuildingOfficeIcon,
  PencilIcon
} from "@heroicons/react/24/outline";

export default function BrandDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [brand, setBrand] = useState(null); // [Chức năng 1: Load data theo id]
  const [editing, setEditing] = useState(false); // [Chức năng 2 & 3: Toggle mode]
  const [formData, setFormData] = useState({}); // [Chức năng 3: State cho form]
  const [loading, setLoading] = useState(true); // [Chức năng 5: Loading]

  useEffect(() => {
    // [Chức năng 1: Fetch mock/API theo id]
    console.log("ID:", id);
    // Ví dụ mock: const fetched = mockBrands[id] || null;
    // setBrand(fetched); setFormData(fetched); setLoading(false);
    setLoading(false); // Tạm bỏ loading
  }, [id]);

  if (loading) return <div>Đang tải...</div>; // [Chức năng 5]
  if (!brand)
    return (
      <div>
        Không tìm thấy!{" "}
        <button onClick={() => navigate("/brands/list")}>Quay lại</button>
      </div>
    ); // [Chức năng 1]

  const handleSave = () => {
    // [Chức năng 3: Update data, API call, rồi setEditing(false)]
    console.log("Lưu:", formData);
    setEditing(false);
  };

  const handleChange = (e) => {
    // [Chức năng 3: Update formData]
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header - Chức năng 5 */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate("/brands/list")}
          className="text-gray-600"
        >
          <ArrowLeftIcon className="h-6 w-6" />
        </button>
        <BuildingOfficeIcon className="h-8 w-8 text-gray-600" />
        <h1 className="text-2xl font-bold">Chi tiết: {brand.name}</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        {/* [Chức năng 2: View mode] */}
        {!editing ? (
          <div className="space-y-4">
            <div className="flex justify-between">
              <h2>Thông tin cơ bản</h2>
              <button
                onClick={() => setEditing(true)}
                className="text-blue-600"
              >
                <PencilIcon className="h-4 w-4 inline" /> Sửa
              </button>
            </div>
            {/* Điền view: tên, mô tả, logo img, website, status badge */}
            <p>
              <strong>Tên:</strong> {brand.name}
            </p>
            {/* ... thêm các field khác */}
          </div>
        ) : (
          /* [Chức năng 3: Edit mode] */
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSave();
            }}
          >
            {/* Điền form inputs: name, description (textarea), website, status (select) */}
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
            {/* ... thêm các input khác */}
            <div className="flex justify-end space-x-3 mt-6">
              <button type="button" onClick={() => setEditing(false)}>
                Hủy
              </button>
              <button type="submit">Lưu</button>
            </div>
          </form>
        )}

        {/* [Chức năng 4: Sản phẩm liên kết] */}
        <div className="mt-8">
          <h3>Sản phẩm liên kết</h3>
          <ul>{/* Điền map products: <li>{product.name}</li> */}</ul>
        </div>
      </div>
    </div>
  );
}
