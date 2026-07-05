import { useMemo, useState } from "react";

import MainLayout from "../layouts/MainLayout";
import { useDashboardStore } from "../store/useDashboardStore";
import type { Employee } from "../types/employee";

import EmployeeCard from "../components/team/EmployeeCard";
import SearchBar from "../components/team/SearchBar";
import DepartmentFilter from "../components/team/DepartmentFilter";
import EmployeeModal from "../components/team/EmployeeModal";

export default function Team() {
  const { employees } = useDashboardStore();

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [selectedEmployee, setSelectedEmployee] =
    useState<Employee | null>(null);

  const departments = useMemo(
    () => [...new Set(employees.map((e) => e.department))],
    [employees]
  );

  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch = employee.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesDepartment =
      department === "" ||
      employee.department === department;

    return matchesSearch && matchesDepartment;
  });

  return (
    <MainLayout>
      <h1 className="mb-8 text-3xl font-bold">
        Team Directory
      </h1>

      <div className="mb-8 grid gap-4 md:grid-cols-2">
        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <DepartmentFilter
          departments={departments}
          value={department}
          onChange={setDepartment}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {filteredEmployees.map((employee) => (
          <EmployeeCard
            key={employee.id}
            employee={employee}
            onClick={() =>
              setSelectedEmployee(employee)
            }
          />
        ))}
      </div>

      <EmployeeModal
        employee={selectedEmployee}
        onClose={() => setSelectedEmployee(null)}
      />
    </MainLayout>
  );
}