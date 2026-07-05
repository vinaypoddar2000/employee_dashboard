import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  title: string;
  value: string | number;
  icon: ReactNode;
  color: string;
  percentage?: string;
  description?: string;
}

export default function StatCard({
  title,
  value,
  icon,
  color,
  percentage,
  description,
}: Props) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
        y: -4,
      }}
      className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow-md transition-all duration-300 hover:shadow-xl dark:bg-gray-800"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 dark:text-gray-400">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold text-gray-900 dark:text-white">
            {value}
          </h2>

          {percentage && (
            <p className="mt-3 text-sm font-semibold text-green-600">
              {percentage}
            </p>
          )}

          {description && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>

        <div className={`rounded-full p-4 text-white ${color}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
}