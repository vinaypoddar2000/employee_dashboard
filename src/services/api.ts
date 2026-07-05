import type  { Employee } from "../types/employee";
import type  { Attendance } from "../types/attendance";
import type  { LeaveSummary } from "../types/leave";
import type  { Announcement } from "../types/announcement";

const fetchJSON = async <T>(url: string): Promise<T> => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}`);
  }

  return response.json();
};

export const api = {
  getEmployees: () =>
    fetchJSON<Employee[]>("/employees.json"),

  getAttendance: () =>
    fetchJSON<Attendance[]>("/attendance.json"),

  getLeaves: () =>
    fetchJSON<LeaveSummary>("/leaves.json"),

  getAnnouncements: () =>
    fetchJSON<Announcement[]>("/announcements.json"),
};