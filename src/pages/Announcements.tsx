import { useMemo, useState } from "react";

import MainLayout from "../layouts/MainLayout";
import { useDashboardStore } from "../store/useDashboardStore";
import type { Announcement } from "../types/announcement";

import AnnouncementSearch from "../components/announcements/AnnouncementSearch";
import AnnouncementList from "../components/announcements/AnnouncementList";

import SummaryModal from "../components/ai/SummaryModal";

import { summarizeAnnouncement } from "../services/ai";

export default function Announcements() {
  const { announcements } =
    useDashboardStore();

  const [search, setSearch] = useState("");

  // const [loadingId, setLoadingId] = useState<number | null>(null);

  const [summary, setSummary] =
    useState("");

  const [selectedTitle, setSelectedTitle] =
    useState("");

  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    return announcements.filter((a) =>
      a.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [announcements, search]);

  async function handleSummarize(
    announcement: Announcement
  ) {
    // setLoadingId(announcement.id);

    const result =
      await summarizeAnnouncement(
        announcement
      );

    setSummary(result);

    setSelectedTitle(announcement.title);

    setOpen(true);

    // setLoadingId(null);
  }

  return (
    <MainLayout>
      <h1 className="mb-8 text-3xl font-bold">
        Company Announcements
      </h1>

      <AnnouncementSearch
        value={search}
        onChange={setSearch}
      />

      <div className="mt-8">
        <AnnouncementList
          announcements={filtered}
          onSummarize={handleSummarize}
        />
      </div>

      <SummaryModal
        open={open}
        title={selectedTitle}
        summary={summary}
        onClose={() => setOpen(false)}
      />
    </MainLayout>
  );
}