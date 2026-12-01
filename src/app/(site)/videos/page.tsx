import type { Metadata } from "next";
import { EnquirySection, PageHeader } from "@/components/sections";
import { VideoWall } from "@/components/video-wall";
import { getVideos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Videos",
  description:
    "Short videos from Excel Academy: classes, teaching tips, student stories and ceremonies.",
};

export default async function VideosPage() {
  const videos = await getVideos();
  return (
    <>
      <PageHeader title="Videos">
        Classes, teaching tips, student stories and ceremonies.
      </PageHeader>
      <div className="wrap py-16 sm:py-24" data-reveal>
        {videos.length === 0 ? (
          <p className="lede">New videos are on the way.</p>
        ) : (
          <VideoWall videos={videos} />
        )}
      </div>
      <EnquirySection />
    </>
  );
}
