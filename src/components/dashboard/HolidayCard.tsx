const holidays = [
  {
    name: "Independence Day",
    date: "15 Aug",
  },
  {
    name: "Gandhi Jayanti",
    date: "2 Oct",
  },
  {
    name: "Christmas",
    date: "25 Dec",
  },
];

export default function HolidayCard() {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-5 text-xl font-semibold">
        Upcoming Holidays
      </h2>

      <div className="space-y-4">
        {holidays.map((holiday) => (
          <div
            key={holiday.name}
            className="flex justify-between"
          >
            <span>{holiday.name}</span>

            <span className="font-semibold">
              {holiday.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}