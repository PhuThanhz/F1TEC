import React from "react";

const ProductSearch = ({
  search,
  onSearchChange,
  selectedProduct,
  onProductSelect,
  selectedVariant,
  onVariantChange,
  onAddFromCatalog,
  productCatalog,
  formatPrice
}) => {
  const filteredProducts = productCatalog.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Search */}
      <div>
        <input
          type="text"
          placeholder="Tìm sản phẩm..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2"
        />
        {search && (
          <div className="border rounded mt-1 bg-white max-h-40 overflow-y-auto shadow">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                onClick={() => onProductSelect(p)}
                className={`p-2 cursor-pointer hover:bg-blue-50 ${
                  selectedProduct?.id === p.id ? "bg-blue-100 font-medium" : ""
                }`}
              >
                {p.name}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Variant */}
      {selectedProduct && (
        <div className="flex gap-2 items-center">
          <select
            value={selectedVariant}
            onChange={(e) => onVariantChange(e.target.value)}
            className="border rounded p-2 flex-1"
          >
            <option value="">-- Chọn biến thể --</option>
            {selectedProduct.variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} ({formatPrice(v.price)})
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={onAddFromCatalog}
            disabled={!selectedVariant}
            className="px-4 py-2 bg-green-600 text-white rounded-lg disabled:opacity-50"
          >
            + Thêm
          </button>
        </div>
      )}
    </>
  );
};

export default ProductSearch;
