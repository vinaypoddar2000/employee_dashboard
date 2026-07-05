interface Props {
  title: string;
  value: number;
  color: string;
}

export default function LeaveSummaryCard({
  title,
  value,
  color,
}: Props) {
  return (
    <div className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow">
      <p className="text-gray-500">{title}</p>

      <h2 className={`mt-4 text-4xl font-bold ${color}`}>
        {value}
      </h2>
    </div>
  );
}