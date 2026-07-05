const history = [
  {
    id: 1,
    type: "Annual Leave",
    days: 3,
    status: "Approved",
  },
  {
    id: 2,
    type: "Sick Leave",
    days: 1,
    status: "Pending",
  },
  {
    id: 3,
    type: "Casual Leave",
    days: 2,
    status: "Rejected",
  },
];

export default function LeaveHistoryTable() {
  return (
    <div className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow">
      <h2 className="mb-5 text-xl font-bold">
        Leave History
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="p-3 text-left">Type</th>
            <th className="p-3">Days</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>

        <tbody>
          {history.map((leave) => (
            <tr key={leave.id} className="border-b">
              <td className="p-3">{leave.type}</td>

              <td className="text-center">
                {leave.days}
              </td>

              <td className="text-center">
                {leave.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}