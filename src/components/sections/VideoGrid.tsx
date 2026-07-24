import type { Video } from "@/lib/videos";

/**
 * Video cards linking out to YouTube. Thumbnails come straight from
 * YouTube's CDN — adding a video needs only an entry in content/videos.ts.
 */
export function VideoGrid({ videos }: { videos: Video[] }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2">
      {videos.map((video) => (
        <li key={video.youtubeId}>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noreferrer"
            className="group block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- external CDN thumbnail, fixed aspect */}
            <img
              src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="aspect-video w-full rounded-lg border border-line object-cover"
            />
            <h2 className="mt-3 font-serif text-lg text-ink transition-colors group-hover:text-accent">
              {video.title}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">{video.description}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}
