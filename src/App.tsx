import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import Team from "./pages/Team";
import Leave from "./pages/Leave";
import Announcements from "./pages/Announcements";
import Profile from "./pages/Profile";

import { useDashboardStore } from "./store/dashboardStore";

export default function App() {
  const {
    loadDashboard,
    loading,
  } = useDashboardStore();

  useEffect(() => {
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/team" element={<Team />} />
      <Route path="/leave" element={<Leave />} />
      <Route path="/announcements" element={<Announcements />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}