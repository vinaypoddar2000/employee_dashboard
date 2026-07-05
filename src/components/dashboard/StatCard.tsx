import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  title: string;
  value: string | number;
  icon: ReactNode;
  color: string;
}

export default function StatCard({
  title,
  value,
  icon,
  color,
}: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="rounded-xl bg-white p-6 shadow-md"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500">{title}</p>

          <h2 className="mt-3 text-3xl font-bold">
            {value}
          </h2>
        </div>

        <div
          className={`rounded-full p-4 text-white ${color}`}
        >
          {icon}
        </div>
      </div>
    </motion.div>
  );
}