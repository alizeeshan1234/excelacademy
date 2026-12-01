import "server-only";
import { cacheLife, cacheTag } from "next/cache";

export type GoogleReview = {
  author: string;
  authorUrl?: string;
  photo?: string;
  rating: number;
  text: string;
  when: string;
};

export type GoogleReviews = {
  rating: number;
  count: number;
  mapsUrl?: string;
  reviews: GoogleReview[];
};

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    publishTime?: string;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
};

/**
 * Live reviews from the Google Business listing. Returns null until
 * GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set, or if Google is
 * unreachable, so pages fall back to the testimonials.
 * Google returns at most five reviews per place.
 */
export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("google-reviews");

  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  try {
    const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
    });
    if (!response.ok) return null;
    const place = (await response.json()) as PlacesResponse;
    if (!place.rating) return null;

    return {
      rating: place.rating,
      count: place.userRatingCount ?? 0,
      mapsUrl: place.googleMapsUri,
      // Newest first, so a fresh review shows up at the top as soon as Google sends it.
      reviews: [...(place.reviews ?? [])]
        .sort((a, b) => (b.publishTime ?? "").localeCompare(a.publishTime ?? ""))
        .map((r) => ({
          author: r.authorAttribution?.displayName ?? "Google user",
          authorUrl: r.authorAttribution?.uri,
          photo: r.authorAttribution?.photoUri,
          rating: r.rating ?? 5,
          text: r.originalText?.text ?? r.text?.text ?? "",
          when: r.relativePublishTimeDescription ?? "",
        }))
        .filter((r) => r.text.trim().length > 0),
    };
  } catch {
    return null;
  }
}
