import Image from "next/image";
import { defaultPhotos } from "@/content/seed";
import { isAdmin } from "@/lib/auth";
import { read } from "@/lib/store";
import type { Photo } from "@/lib/types";
import { deletePhoto } from "../actions";
import { DeleteButton } from "../ui";
import { PhotoUploader } from "./photo-uploader";

export default async function AdminPhotosPage() {
  if (!(await isAdmin())) return null;
  const photos = await read<Photo[]>("photos", defaultPhotos);
  const albums = [...new Set(photos.map((photo) => photo.album))];

  return (
    <>
      <h1 className="h2">Photos</h1>
      <p className="mt-2 text-muted">
        Photos are grouped by album on the Gallery page.
      </p>
      <div className="mt-8">
        <PhotoUploader albums={albums} />
      </div>

      {albums.map((album) => (
        <section key={album} className="mt-12">
          <h2 className="h3">{album}</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
            {photos
              .filter((photo) => photo.album === album)
              .map((photo) => (
                <li
                  key={photo.id}
                  className="rounded-lg border border-line bg-surface p-2"
                >
                  <div className="relative aspect-square overflow-hidden rounded">
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                  <form action={deletePhoto} className="mt-2">
                    <input type="hidden" name="id" value={photo.id} />
                    <DeleteButton />
                  </form>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}
