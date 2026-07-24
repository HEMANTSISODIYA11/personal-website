import { videos, type Video } from "../../content/videos";

/**
 * Content-access layer for videos — same pattern as posts:
 * pages depend on this interface, not on where video data lives.
 */

export type { Video };

/** All videos, newest first. */
export function getAllVideos(): Video[] {
  return [...videos].sort((a, b) => (a.date < b.date ? 1 : -1));
}
