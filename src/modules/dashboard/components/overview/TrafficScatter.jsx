import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { Smartphone, Filter } from "lucide-react";

const TrafficScatter = ({ data }) => {
  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7300", "#a4de6c"];

  const renderScatterPoint = (props) => {
    const { payload, index } = props;
    const colorIndex = index % colors.length;
    return (
      <circle
        cx={props.cx}
        cy={props.cy}
        r={props.radius || 6}
        fill={colors[colorIndex]}
        stroke={colors[colorIndex]}
        strokeWidth={1}
        opacity={0.8}
      />
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Smartphone className="w-4 h-4" />
            Traffic theo nguồn
          </h2>
          <p className="text-sm text-gray-500">
            Phân tích nguồn truy cập (kích thước theo tỷ lệ chuyển đổi)
          </p>
        </div>
        <Filter className="w-4 h-4 text-gray-400" />
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
          <XAxis
            type="category"
            dataKey="source"
            name="Nguồn"
            stroke="#9ca3af"
            fontSize={11}
          />
          <YAxis
            type="number"
            dataKey="visits"
            name="Lượt truy cập"
            stroke="#9ca3af"
            fontSize={11}
          />
          <ZAxis
            type="number"
            dataKey="conversion"
            name="Tỷ lệ chuyển đổi"
            range={[50, 100]}
          />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <Scatter
            name="Traffic"
            data={data}
            shape={renderScatterPoint}
            fill="#8884d8"
          />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrafficScatter;
