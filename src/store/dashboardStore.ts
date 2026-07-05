import { create } from "zustand";
import { api } from "../services/api";
import type { Employee } from "../types/employee";
import type { Attendance } from "../types/attendance";
import type { LeaveSummary } from "../types/leave";
import type { Announcement } from "../types/announcement";

interface DashboardState {
  employees: Employee[];
  attendance: Attendance[];
  leaves: LeaveSummary | null;
  announcements: Announcement[];

  loading: boolean;
  error: string | null;

  loadDashboard: () => Promise<void>;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  employees: [],
  attendance: [],
  leaves: null,
  announcements: [],

  loading: false,
  error: null,

  loadDashboard: async () => {
    set({
      loading: true,
      error: null,
    });

    try {
      const [
        employees,
        attendance,
        leaves,
        announcements,
      ] = await Promise.all([
        api.getEmployees(),
        api.getAttendance(),
        api.getLeaves(),
        api.getAnnouncements(),
      ]);

      set({
        employees,
        attendance,
        leaves,
        announcements,
        loading: false,
      });
    } catch (error) {
      set({
        loading: false,
        error: "Failed to load dashboard data.",
      });

      console.error(error);
    }
  },
}));