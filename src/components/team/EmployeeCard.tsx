import { motion } from "framer-motion";
import type { Employee } from "../../types/employee";

interface Props {
  employee: Employee;
  onClick: () => void;
}

export default function EmployeeCard({
  employee,
  onClick,
}: Props) {
  return (
    <motion.div
      whileHover={{
        scale: 1.03,
      }}
      onClick={onClick}
      className="cursor-pointer rounded-xl bg-white dark:bg-gray-800 p-5 shadow-md transition"
    >
      <img
        src={employee.avatar}
        alt={employee.name}
        className="mx-auto h-24 w-24 rounded-full"
      />

      <h2 className="mt-4 text-center text-xl font-bold">
        {employee.name}
      </h2>

      <p className="text-center text-gray-500">
        {employee.designation}
      </p>

      <p className="mt-3 text-center text-sm text-blue-600">
        {employee.department}
      </p>
    </motion.div>
  );
}