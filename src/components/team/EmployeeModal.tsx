import  type{ Employee } from "../../types/employee";

interface Props {
  employee: Employee | null;
  onClose: () => void;
}

export default function EmployeeModal({
  employee,
  onClose,
}: Props) {
  if (!employee) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-[400px] rounded-xl bg-white dark:bg-gray-800 p-6">
        <img
          src={employee.avatar}
          alt={employee.name}
          className="mx-auto h-32 w-32 rounded-full"
        />

        <h2 className="mt-5 text-center text-2xl font-bold">
          {employee.name}
        </h2>

        <div className="mt-6 space-y-3">
          <p>
            <strong>Email:</strong> {employee.email}
          </p>

          <p>
            <strong>Phone:</strong> {employee.phone}
          </p>

          <p>
            <strong>Department:</strong> {employee.department}
          </p>

          <p>
            <strong>Designation:</strong> {employee.designation}
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full rounded-lg bg-blue-600 py-3 text-white"
        >
          Close
        </button>
      </div>
    </div>
  );
}