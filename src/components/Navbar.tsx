import { useLocation } from "react-router-dom";
import {
  FiSearch,
} from "react-icons/fi";

import ThemeToggle from "./common/ThemeToggle";
import NotificationBell from "./common/NotificationBell";

export default function Navbar() {
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/":
        return "Dashboard";

      case "/leave":
        return "Leave Management";

      case "/team":
        return "Team Directory";

      case "/announcements":
        return "Announcements";

      case "/profile":
        return "Profile";

      default:
        return "Employee Dashboard";
    }
  };

  return (
    <header className="hidden items-center justify-between border-b bg-white px-8 py-5 shadow-sm dark:border-gray-700 dark:bg-gray-800 lg:flex">

      {/* Left */}

      <div>

        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          {getTitle()}
        </h1>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Welcome back 👋
        </p>

      </div>

      {/* Search */}

      <div className="relative">

        <FiSearch
          className="absolute left-3 top-3 text-gray-400"
        />

        <input
          placeholder="Search..."
          className="
            rounded-lg
            border
            py-2
            pl-10
            pr-4
            outline-none
            dark:border-gray-600
            dark:bg-gray-700
            dark:text-white
          "
        />

      </div>

      {/* Right */}

      <div className="flex items-center gap-4">

        <ThemeToggle />

        <NotificationBell />

        <img
          src="https://i.pravatar.cc/150?img=15"
          alt="Profile"
          className="h-10 w-10 rounded-full"
        />

      </div>

    </header>
  );
}