import { useDashboardStore } from "../../store/useDashboardStore";

export default function RecentEmployees() {
  const { employees } = useDashboardStore();

  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-5 text-xl font-semibold">
        Team Members
      </h2>

      <div className="space-y-4">
        {employees.map((employee) => (
          <div
            key={employee.id}
            className="flex items-center gap-4"
          >
            <img
              src={employee.avatar}
              alt={employee.name}
              className="h-12 w-12 rounded-full"
            />

            <div>
              <h4 className="font-semibold">
                {employee.name}
              </h4>

              <p className="text-sm text-gray-500">
                {employee.designation}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}