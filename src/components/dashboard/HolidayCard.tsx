import { motion } from "framer-motion";
import { FiCalendar } from "react-icons/fi";

const holidays = [
  {
    name: "Independence Day",
    date: "15 Aug",
    type: "National",
  },
  {
    name: "Gandhi Jayanti",
    date: "2 Oct",
    type: "National",
  },
  {
    name: "Christmas",
    date: "25 Dec",
    type: "Festival",
  },
];

export default function HolidayCard() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
      <h2 className="mb-1 text-xl font-semibold dark:text-white">
        Upcoming Holidays
      </h2>

      <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
        Company holidays
      </p>

      <div className="space-y-4">
        {holidays.map((holiday) => (
          <motion.div
            key={holiday.name}
            whileHover={{ scale: 1.02 }}
            className="flex items-center justify-between rounded-lg border border-gray-100 p-3 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 p-2">
                <FiCalendar className="text-blue-600" />
              </div>

              <div>
                <h4 className="font-semibold dark:text-white">
                  {holiday.name}
                </h4>

                <p className="text-sm text-gray-500">
                  {holiday.date}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
              {holiday.type}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}