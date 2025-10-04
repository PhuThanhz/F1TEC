import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Smartphone,
  TrendingUp
} from "lucide-react";

const StatsCard = ({ title, value, icon: Icon, color, detail }) => {
  const getColorClasses = (color) => {
    const colors = {
      emerald: "bg-emerald-100 text-emerald-600",
      blue: "bg-blue-100 text-blue-600",
      purple: "bg-purple-100 text-purple-600",
      orange: "bg-orange-100 text-orange-600",
      indigo: "bg-indigo-100 text-indigo-600",
      teal: "bg-teal-100 text-teal-600"
    };
    return colors[color] || "bg-gray-100 text-gray-600";
  };

  const colorClass = getColorClasses(color);

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
      <div className="flex items-start justify-between mb-2">
        <div className={`p-2 ${colorClass} rounded-lg`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <h3 className="text-gray-600 text-sm font-medium mb-1">{title}</h3>
      <p className="text-xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-xs text-gray-500">{detail}</p>
    </div>
  );
};

export default StatsCard;
