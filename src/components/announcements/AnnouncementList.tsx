import type { Announcement } from "../../types/announcement";
import AnnouncementCard from "./AnnouncementCard";

interface Props {
  announcements: Announcement[];
  onSummarize: (announcement: Announcement) => void;
}

export default function AnnouncementList({
  announcements,
  onSummarize,
}: Props) {
  return (
    <div className="grid gap-6">
      {announcements.map((announcement) => (
        <AnnouncementCard
          key={announcement.id}
          announcement={announcement}
          onSummarize={onSummarize}
        />
      ))}
    </div>
  );
}