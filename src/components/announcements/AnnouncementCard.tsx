import { useState } from "react";
import { motion } from "framer-motion";

import type { Announcement } from "../../types/announcement";
import CategoryBadge from "./CategoryBadge";
import AIButton from "../ai/AIButton";

interface Props {
  announcement: Announcement;
  onSummarize: (announcement: Announcement) => void;
}

export default function AnnouncementCard({
  announcement,
  onSummarize,
}: Props) {
  const [expanded, setExpanded] = useState(false);

  const text =
    expanded
      ? announcement.description
      : `${announcement.description.slice(
          0,
          100
        )}...`;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-xl bg-white dark:bg-gray-800 p-6 shadow-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <CategoryBadge
          category={announcement.category}
        />

        <span className="text-sm text-gray-500">
          {announcement.date}
        </span>
      </div>

      <h2 className="text-xl font-bold">
        {announcement.title}
      </h2>

      <p className="mt-4 text-gray-600">
        {text}
      </p>

      <div className="mt-6 flex gap-3">
        <button
          onClick={() => setExpanded(!expanded)}
          className="rounded-lg border px-4 py-2"
        >
          {expanded ? "Show Less" : "Read More"}
        </button>

        <AIButton loading={false} onClick={() => onSummarize(announcement)} />
      </div>
    </motion.div>
  );
}