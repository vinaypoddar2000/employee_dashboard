interface Props {
  category: string;
}

const colors: Record<string, string> = {
  HR: "bg-blue-100 text-blue-700",
  IT: "bg-green-100 text-green-700",
  Event: "bg-purple-100 text-purple-700",
};

export default function CategoryBadge({
  category,
}: Props) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        colors[category] ??
        "bg-gray-100 text-gray-700"
      }`}
    >
      {category}
    </span>
  );
}