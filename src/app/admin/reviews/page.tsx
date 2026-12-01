import { defaultTestimonials } from "@/content/seed";
import { courses } from "@/content/courses";
import { isAdmin } from "@/lib/auth";
import { getGoogleReviews } from "@/lib/google-reviews";
import { read } from "@/lib/store";
import type { Testimonial } from "@/lib/types";
import {
  addTestimonial,
  deleteTestimonial,
  refreshGoogleReviews,
} from "../actions";
import { DeleteButton } from "../ui";

const sourceLabel: Record<string, string | undefined> = {
  google: "Google review",
  justdial: "Justdial review",
};

export default async function AdminReviewsPage() {
  if (!(await isAdmin())) return null;
  const testimonials = await read<Testimonial[]>(
    "testimonials",
    defaultTestimonials,
  );
  const connected = Boolean(
    process.env.GOOGLE_PLACES_API_KEY && process.env.GOOGLE_PLACE_ID,
  );
  const google = connected ? await getGoogleReviews() : null;

  return (
    <>
      <h1 className="h2">Reviews</h1>

      <section className="mt-8 rounded-lg border border-line bg-surface p-6">
        <h2 className="h3">Google reviews</h2>
        {google ? (
          <>
            <p className="mt-2">
              Connected. The website shows your rating of{" "}
              {google.rating.toFixed(1)} from {google.count} reviews, and the{" "}
              {google.reviews.length} reviews Google sends us. It checks for new
              ones every hour.
            </p>
            <form action={refreshGoogleReviews} className="mt-4">
              <button type="submit" className="btn btn-small btn-line">
                Check Google now
              </button>
            </form>
          </>
        ) : connected ? (
          <p className="mt-2 text-sash">
            Google did not answer with your reviews. Check that the API key and
            Place ID are correct.
          </p>
        ) : (
          <p className="mt-2 text-muted">
            Not connected yet. Once a Google API key and your Place ID are added
            to the site settings, your star rating and latest Google reviews
            appear on the website automatically. Until then, the reviews below
            are shown. Justdial has no automatic connection, so add Justdial
            reviews below and put your Justdial page link in Settings.
          </p>
        )}
      </section>

      <form
        action={addTestimonial}
        className="mt-8 rounded-lg border border-line bg-surface p-6"
      >
        <h2 className="h3">Add a review</h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="review-name" className="label">
              Student name
            </label>
            <input
              id="review-name"
              name="name"
              className="field"
              maxLength={80}
              required
            />
          </div>
          <div>
            <label htmlFor="review-course" className="label">
              Course <span className="font-normal text-muted">(optional)</span>
            </label>
            <select
              id="review-course"
              name="course"
              className="field"
              defaultValue=""
            >
              <option value="">Not shown</option>
              {courses.map((course) => (
                <option key={course.slug}>{course.short}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="review-text" className="label">
              What they said
            </label>
            <textarea
              id="review-text"
              name="text"
              rows={4}
              className="field"
              maxLength={800}
              required
            />
          </div>
          <div>
            <label htmlFor="review-source" className="label">
              Where it came from
            </label>
            <select
              id="review-source"
              name="source"
              className="field"
              defaultValue="student"
            >
              <option value="student">Told to us by the student</option>
              <option value="google">Copied from a Google review</option>
              <option value="justdial">Copied from a Justdial review</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn btn-primary mt-6">
          Add review
        </button>
      </form>

      <h2 className="h3 mt-12">On the website now ({testimonials.length})</h2>
      <ul className="mt-5 space-y-4">
        {testimonials.map((testimonial) => (
          <li
            key={testimonial.id}
            className="rounded-lg border border-line bg-surface p-5"
          >
            <p>{testimonial.text}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold text-heading">
                {testimonial.name}
                <span className="ml-2 text-sm font-normal text-muted">
                  {sourceLabel[testimonial.source] ?? testimonial.course}
                </span>
              </p>
              <form action={deleteTestimonial}>
                <input type="hidden" name="id" value={testimonial.id} />
                <DeleteButton />
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
