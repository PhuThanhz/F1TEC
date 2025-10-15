import { Zap } from "lucide-react";

const PromotionsList = ({ promotions, getActivityIcon }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Khuyến mãi đang chạy
          </h2>
          <p className="text-sm text-gray-500">
            Theo dõi chiến dịch Lotus TMĐT
          </p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          Quản lý →
        </button>
      </div>
      <div className="space-y-3">
        {promotions.map((promo) => (
          <div
            key={promo.id}
            className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
          >
            <div className="mt-1">{getActivityIcon(promo.status)}</div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-sm">
                {promo.title}
              </h3>
              <p className="text-xs text-gray-600 mb-1">{promo.discount}</p>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Kết thúc: {promo.endDate}</span>
                <span className="font-medium text-blue-600">
                  {promo.participants.toLocaleString()} tham gia
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PromotionsList;
