import { Package, TrendingUp, TrendingDown } from "lucide-react";

const TopProductsList = ({ topProducts }) => {
  return (
    <div className="lg:col-span-1 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Package className="w-4 h-4" />
            Top sản phẩm bán chạy
          </h2>
          <p className="text-sm text-gray-500">
            Theo doanh thu tháng này - Thực phẩm & Gia dụng Nhật
          </p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          Xem tất cả →
        </button>
      </div>
      <div className="space-y-3">
        {topProducts.map((product, index) => (
          <div
            key={product.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-lg font-bold">
                #{index + 1}
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  {product.name}
                </p>
                <p className="text-xs text-gray-500">{product.sold} đã bán</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-bold text-gray-900 text-sm">
                ₫{product.revenue}
              </p>
              <div
                className={`flex items-center justify-end gap-1 text-xs font-semibold ${
                  product.growth > 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {product.growth > 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {Math.abs(product.growth)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProductsList;
