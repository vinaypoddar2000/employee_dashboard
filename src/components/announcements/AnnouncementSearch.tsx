interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function AnnouncementSearch({
  value,
  onChange,
}: Props) {
  return (
    <input
      className="w-full rounded-lg border p-3"
      placeholder="Search announcements..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}