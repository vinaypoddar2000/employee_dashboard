import { FiBell } from "react-icons/fi";

export default function NotificationBell() {
  return (
    <button
      className="relative rounded-lg border border-gray-300 p-2 transition hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-700"
      aria-label="Notifications"
    >
      <FiBell
        size={20}
        className="text-gray-700 dark:text-white"
      />

      <span
        className="
          absolute
          -right-1
          -top-1
          flex
          h-5
          w-5
          items-center
          justify-center
          rounded-full
          bg-red-500
          text-xs
          text-white
        "
      >
        3
      </span>
    </button>
  );
}