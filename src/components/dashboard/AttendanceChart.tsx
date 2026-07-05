import {
  LineChart,
  Line,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  XAxis,
  YAxis,
} from "recharts";

import { useDashboardStore } from "../../store/useDashboardStore";

export default function AttendanceChart() {
  const { attendance } = useDashboardStore();

  return (
    <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
      <div className="mb-5">
        <h2 className="text-xl font-semibold dark:text-white">
          Weekly Attendance
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Employee attendance this week
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={attendance}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="present"
            stroke="#2563eb"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}