"use client";

import { useState } from "react";

/** A delete button that asks for a second tap before it submits its form. */
export function DeleteButton({ label = "Delete" }: { label?: string }) {
  const [armed, setArmed] = useState(false);
  return armed ? (
    <button
      type="submit"
      className="btn btn-small bg-sash text-white"
      onBlur={() => setArmed(false)}
    >
      Tap again to delete
    </button>
  ) : (
    <button
      type="button"
      className="btn btn-small border border-line text-sash hover:bg-[#fdecee]"
      onClick={() => setArmed(true)}
    >
      {label}
    </button>
  );
}

/** Sends one file to the server and reports progress from 0 to 1. */
export function uploadFile(
  file: Blob,
  kind: "video" | "photo",
  extension: string,
  onProgress?: (fraction: number) => void,
): Promise<string> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open(
      "POST",
      `/api/admin/upload?kind=${kind}&ext=${encodeURIComponent(extension)}`,
    );
    request.responseType = "json";
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(event.loaded / event.total);
    };
    request.onload = () => {
      const body = request.response as { url?: string; error?: string } | null;
      if (request.status === 200 && body?.url) resolve(body.url);
      else
        reject(
          new Error(body?.error || "The upload did not finish. Try again."),
        );
    };
    request.onerror = () =>
      reject(new Error("The connection dropped during the upload. Try again."));
    request.send(file);
  });
}
