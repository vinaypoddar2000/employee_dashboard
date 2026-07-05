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
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-6 text-xl font-semibold">
        Weekly Attendance
      </h2>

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