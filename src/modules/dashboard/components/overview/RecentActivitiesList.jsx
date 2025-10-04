import { Activity } from "lucide-react";

const RecentActivitiesList = ({ recentActivities, getActivityIcon }) => {
  return (
    <div className="lg:col-span-1 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Hoạt động gần đây
          </h2>
          <p className="text-sm text-gray-500">Cập nhật theo thời gian thực</p>
        </div>
        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
          Xem tất cả →
        </button>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {recentActivities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
          >
            <div className="mt-1">{getActivityIcon(activity.status)}</div>
            <div className="flex-1">
              <p className="text-sm text-gray-900 font-medium">
                {activity.message}
              </p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivitiesList;
