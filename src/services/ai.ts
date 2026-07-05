import type { Announcement } from "../types/announcement";

export async function summarizeAnnouncement(
  announcement: Announcement
): Promise<string> {
  // Simulate network delay
  await new Promise((resolve) =>
    setTimeout(resolve, 1500)
  );

  const words = announcement.description.split(" ");

  const summary =
    words.slice(0, 20).join(" ") + "...";

  return `📌 Summary

• ${summary}

• Category: ${announcement.category}

• Published: ${announcement.date}

• Action Required: Please read the complete announcement for full details.`;
}