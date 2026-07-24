/**
 * YouTube videos shown on /videos.
 *
 * To add a video, append an entry here — the grid renders automatically.
 * `youtubeId` is the part after `watch?v=` in the video URL.
 */

export interface Video {
  title: string;
  youtubeId: string;
  date: string; // ISO date, e.g. "2026-08-01"
  description: string;
}

export const videos: Video[] = [
  // Example (delete the surrounding comment markers when you publish your first video):
  // {
  //   title: "How consistent hashing works",
  //   youtubeId: "dQw4w9WgXcQ",
  //   date: "2026-08-01",
  //   description: "A whiteboard walkthrough of consistent hashing and where it breaks.",
  // },
];
