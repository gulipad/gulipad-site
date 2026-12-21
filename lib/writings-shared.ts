// Client-safe writing types and helpers (no filesystem access).

export interface WritingMeta {
  slug: string;
  title: string;
  description: string;
  date: string; // "YYYY", "YYYY-MM" or "YYYY-MM-DD"
  language: string; // language it was originally written in
  original?: string; // where it was first published
  originalLabel?: string;
  coauthors?: string;
  label?: string; // shown as a tag, e.g. "AI-written, supervised"
  poster?: string; // social preview image, and the video's poster frame
  video?: string; // shown under the header
  videoCaption?: string;
  readingMinutes: number;
  /** true when the piece ships with the AI conversation behind it */
  hasTranscript?: boolean;
}

export function formatWritingDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  if (!m) return String(y);
  return new Date(Date.UTC(y, m - 1, d || 1)).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    ...(d ? { day: "numeric" } : {}),
    timeZone: "UTC",
  });
}

/** "12 min read", or "1h 45m read" for long ones. */
export function formatReadingTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min read`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h${m ? ` ${m}m` : ""} read`;
}

const LANGUAGE_FLAGS: Record<string, string> = {
  English: "🇺🇸",
  Spanish: "🇪🇸",
};

export const languageFlag = (language: string) =>
  LANGUAGE_FLAGS[language] ?? "🌐";
