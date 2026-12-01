import type { Metadata } from "next";
import { PhotoWall } from "@/components/photo-wall";
import { Heading, PageHeader } from "@/components/sections";
import { getPhotos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from Excel Academy graduation ceremonies, classrooms and the teaching aids our trainees make.",
};

export default async function GalleryPage() {
  const photos = await getPhotos();
  const albums = [...new Set(photos.map((photo) => photo.album))];

  return (
    <>
      <PageHeader title="Photo gallery">
        Ceremonies, classes and the teaching aids our trainees make.
      </PageHeader>
      <div className="wrap py-14 sm:py-20">
        {albums.length === 0 && (
          <p className="lede">Photos will appear here soon.</p>
        )}
        {albums.map((album) => (
          <section key={album} className="mb-16 last:mb-0">
            <Heading className="mb-10">{album}</Heading>
            <PhotoWall
              photos={photos.filter((photo) => photo.album === album)}
            />
          </section>
        ))}
      </div>
    </>
  );
}
