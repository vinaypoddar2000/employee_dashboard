interface Props {
  departments: string[];
  value: string;
  onChange: (value: string) => void;
}

export default function DepartmentFilter({
  departments,
  value,
  onChange,
}: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border p-3"
    >
      <option value="">All Departments</option>

      {departments.map((dept) => (
        <option key={dept}>{dept}</option>
      ))}
    </select>
  );
}