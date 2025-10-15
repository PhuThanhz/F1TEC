import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { Truck, MapPin } from "lucide-react";

const LogisticsBar = ({ data }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Logistics theo vùng
          </h2>
          <p className="text-sm text-gray-500">Giao hàng Lotus Group</p>
        </div>
        <MapPin className="w-4 h-4 text-gray-400" />
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart
          data={data}
          margin={{ top: 20, right: 20, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis dataKey="region" stroke="#9ca3af" fontSize={12} />
          <YAxis stroke="#9ca3af" fontSize={12} />
          <Tooltip />
          <Legend />
          <Bar dataKey="delivered" fill="#3b82f6" name="Đã giao" />
          <Bar dataKey="onTime" fill="#10b981" name="% Đúng hạn" />
          <Bar dataKey="delayed" fill="#ef4444" name="% Trễ" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LogisticsBar;
