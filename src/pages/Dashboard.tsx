import { useEffect } from "react";
import {
  FiUsers,
  FiCalendar,
  FiBell,
  FiCheckCircle,
} from "react-icons/fi";

import MainLayout from "../layouts/MainLayout";
import { useDashboardStore } from "../store/useDashboardStore";

import StatCard from "../components/dashboard/StatCard";
import AttendanceChart from "../components/dashboard/AttendanceChart";
import HolidayCard from "../components/dashboard/HolidayCard";
import RecentEmployees from "../components/dashboard/RecentEmployees";

export default function Dashboard() {
  const {
    employees,
    announcements,
    attendance,
    leaves,
    loadDashboard,
  } = useDashboardStore();

  useEffect(() => {
    if (employees.length === 0) {
      loadDashboard();
    }
  }, [employees.length, loadDashboard]);

  return (
    <MainLayout>
      <div className="space-y-8">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Employees"
            value={employees.length}
            icon={<FiUsers size={24} />}
            color="bg-blue-600"
          />

          <StatCard
            title="Attendance"
            value={`${attendance.length > 0 ? 96 : 0}%`}
            icon={<FiCheckCircle size={24} />}
            color="bg-green-600"
          />

          <StatCard
            title="Pending Leave"
            value={leaves?.pending ?? 0}
            icon={<FiCalendar size={24} />}
            color="bg-orange-500"
          />

          <StatCard
            title="Announcements"
            value={announcements.length}
            icon={<FiBell size={24} />}
            color="bg-purple-600"
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AttendanceChart />
          </div>

          <HolidayCard />
        </div>

        <RecentEmployees />
      </div>
    </MainLayout>
  );
}