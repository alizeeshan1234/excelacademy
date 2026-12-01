import Image from "next/image";
import { defaultVideos } from "@/content/seed";
import { isAdmin } from "@/lib/auth";
import { read } from "@/lib/store";
import type { Video } from "@/lib/types";
import { deleteVideo, editVideo } from "../actions";
import { DeleteButton } from "../ui";
import { VideoUploader } from "./video-uploader";

export default async function AdminVideosPage() {
  if (!(await isAdmin())) return null;
  const videos = await read<Video[]>("videos", defaultVideos);

  return (
    <>
      <h1 className="h2">Videos</h1>
      <p className="mt-2 text-muted">
        New videos go to the top of the Videos page and the home page.
      </p>
      <div className="mt-8">
        <VideoUploader />
      </div>

      <h2 className="h3 mt-12">On the website now ({videos.length})</h2>
      {videos.length === 0 && (
        <p className="mt-3 text-muted">
          No videos yet. Upload your first one above.
        </p>
      )}
      <ul className="mt-5 space-y-4">
        {videos.map((video) => (
          <li
            key={video.id}
            className="flex flex-col gap-5 rounded-lg border border-line bg-surface p-4 sm:flex-row"
          >
            <div className="relative aspect-[9/16] w-28 shrink-0 overflow-hidden rounded-md bg-navy">
              {video.poster ? (
                <Image
                  src={video.poster}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              ) : (
                <video
                  src={`${video.url}#t=0.5`}
                  preload="metadata"
                  muted
                  className="size-full object-cover"
                />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <form action={editVideo} className="grid gap-3">
                <input type="hidden" name="id" value={video.id} />
                <div>
                  <label htmlFor={`title-${video.id}`} className="label">
                    Title
                  </label>
                  <input
                    id={`title-${video.id}`}
                    name="title"
                    defaultValue={video.title}
                    className="field"
                  />
                </div>
                <div>
                  <label htmlFor={`caption-${video.id}`} className="label">
                    Caption
                  </label>
                  <input
                    id={`caption-${video.id}`}
                    name="caption"
                    defaultValue={video.caption}
                    className="field"
                  />
                </div>
                <div>
                  <button type="submit" className="btn btn-small btn-navy">
                    Save changes
                  </button>
                </div>
              </form>
              <form action={deleteVideo} className="mt-3">
                <input type="hidden" name="id" value={video.id} />
                <DeleteButton label="Delete video" />
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
