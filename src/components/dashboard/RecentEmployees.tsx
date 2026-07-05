import { motion } from "framer-motion";
import { useDashboardStore } from "../../store/useDashboardStore";

export default function RecentEmployees() {
  const { employees } = useDashboardStore();

  return (
    <div className="rounded-xl bg-white p-6 shadow-md dark:bg-gray-800">
      <h2 className="mb-1 text-xl font-semibold dark:text-white">
        Team Members
      </h2>

      <p className="mb-5 text-sm text-gray-500 dark:text-gray-400">
        Recently active employees
      </p>

      <div className="space-y-4">
        {employees.map((employee, index) => (
          <motion.div
            key={employee.id}
            whileHover={{ scale: 1.02 }}
            className="flex items-center justify-between rounded-lg border border-gray-100 p-3 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <img
                  src={employee.avatar}
                  alt={employee.name}
                  className="h-12 w-12 rounded-full"
                />

                <span
                  className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${
                    index % 2 === 0
                      ? "bg-green-500"
                      : "bg-gray-400"
                  }`}
                />
              </div>

              <div>
                <h4 className="font-semibold dark:text-white">
                  {employee.name}
                </h4>

                <p className="text-sm text-gray-500">
                  {employee.designation}
                </p>
              </div>
            </div>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs text-blue-700">
              {employee.department}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}