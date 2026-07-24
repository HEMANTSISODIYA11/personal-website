import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { EmptyState } from "@/components/ui/EmptyState";
import { VideoGrid } from "@/components/sections/VideoGrid";
import { getAllVideos } from "@/lib/videos";

export const metadata: Metadata = {
  title: "Videos",
  description: "Talks and video walkthroughs on backend engineering.",
};

export default function VideosPage() {
  const videos = getAllVideos();

  return (
    <Container wide>
      <div className="pt-16 sm:pt-24">
        <Eyebrow>Videos</Eyebrow>
        <h1 className="mt-5 font-serif text-4xl text-ink">Watch</h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">
          Video walkthroughs of systems concepts and things I&apos;ve built.
        </p>
      </div>
      <div className="mt-12">
        {videos.length > 0 ? (
          <VideoGrid videos={videos} />
        ) : (
          <EmptyState
            status="0 videos · channel provisioning"
            title="The channel is warming up"
            body="Whiteboard walkthroughs of distributed-systems concepts are planned. Until then, the blog is where new material lands first."
            action={{ label: "Read the blog", href: "/blog" }}
          />
        )}
      </div>
    </Container>
  );
}
