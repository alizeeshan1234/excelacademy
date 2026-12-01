import Image from "next/image";
import Link from "next/link";
import { courseAccent, courses } from "@/content/courses";
import { reasons } from "@/content/academy";
import { partners } from "@/content/seed";
import { getSettings, getTestimonials } from "@/lib/data";
import { getGoogleReviews } from "@/lib/google-reviews";
import { addressLine, telLink, whatsappLink } from "@/lib/site";
import type { Testimonial } from "@/lib/types";
import { EnquiryForm } from "./enquiry-form";
import { Blocks, Owl } from "./characters";
import { Shapes } from "./shapes";
import {
  ArrowIcon,
  AwardIcon,
  BookIcon,
  ChatIcon,
  CheckIcon,
  LandmarkIcon,
  MonitorIcon,
  PhoneIcon,
  StarIcon,
  Stars,
  SunIcon,
  UsersIcon,
  WhatsAppIcon,
} from "./icons";

/** Drifting lights for dark sections. Purely decorative. */
export function Aurora() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="aurora -left-32 -top-40 size-[34rem] bg-royal" />
      <div className="aurora aurora-b -right-40 top-10 size-[30rem] bg-sash/70" />
      <div className="aurora aurora-c bottom-[-16rem] left-1/3 size-[32rem] bg-tassel/40" />
      <div className="dots absolute inset-0" />
    </div>
  );
}

/** Section heading with an underline that draws itself in. */
export function Heading({
  children,
  light = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  className?: string;
}) {
  return (
    <h2 data-reveal className={`h2 ${light ? "!text-white" : ""} ${className}`}>
      {children}
      <span className="rule" />
    </h2>
  );
}

export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  const words = title.split(" ");
  return (
    <div className="bg-deep relative overflow-hidden text-white">
      <Aurora />
      <Shapes />
      <div className="wrap relative py-16 sm:py-24">
        <h1 className="display max-w-[18ch] text-5xl sm:text-7xl">
          {words.map((word, i) => (
            <span key={i} className="rise mr-[0.22em]">
              <span style={{ "--i": i } as React.CSSProperties}>{word}</span>
            </span>
          ))}
        </h1>
        <span
          className="rule fade-up"
          style={{ "--delay": "500ms" } as React.CSSProperties}
        />
        {children && (
          <div
            className="fade-up mt-6 max-w-[62ch] text-lg text-white/85"
            style={{ "--delay": "600ms" } as React.CSSProperties}
          >
            {children}
          </div>
        )}
        <div className="pointer-events-none absolute bottom-0 right-8 hidden items-end gap-2 lg:flex">
          <Blocks className="mb-3 w-44" />
          <Owl className="w-40" />
        </div>
      </div>
    </div>
  );
}

const reasonAccents = [
  "#2447c9",
  "#e0202f",
  "#0f9d8a",
  "#f2711c",
  "#6d4bd8",
  "#d6337a",
  "#0b84c9",
  "#c98a00",
];
const reasonIcons = [
  UsersIcon,
  BookIcon,
  AwardIcon,
  SunIcon,
  StarIcon,
  ChatIcon,
  LandmarkIcon,
  MonitorIcon,
  ArrowIcon,
  CheckIcon,
];

/** The ten reasons students choose the academy. `limit` shows the first few. */
export function Reasons({ limit }: { limit?: number }) {
  const list = limit ? reasons.slice(0, limit) : reasons;
  return (
    <ul data-stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((reason, index) => {
        const accent = reasonAccents[index % reasonAccents.length];
        const Icon = reasonIcons[index % reasonIcons.length];
        return (
          <li
            key={reason.title}
            className={!limit && index >= 8 ? "lg:col-span-2" : undefined}
          >
            <div
              className="card h-full p-6"
              style={{ "--accent": accent } as React.CSSProperties}
            >
              <span
                className="flex size-14 items-center justify-center rounded-2xl text-white"
                style={{
                  background: `linear-gradient(135deg, ${accent}, color-mix(in srgb, ${accent} 55%, #0b1230))`,
                }}
              >
                <Icon className="size-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-heading">
                {reason.title}
              </h3>
              <p className="mt-2 text-muted">{reason.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

const courseIcons = [
  BookIcon,
  LandmarkIcon,
  UsersIcon,
  SunIcon,
  AwardIcon,
  ChatIcon,
  MonitorIcon,
  StarIcon,
];
function CourseIcon({ index }: { index: number }) {
  const Icon = courseIcons[index % courseIcons.length];
  return <Icon className="size-6" />;
}

/** Courses as colourful cards, one colour each. */
export function CourseGrid() {
  return (
    <ul data-stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {courses.map((course, index) => (
        <li key={course.slug}>
          <Link
            href={`/courses/${course.slug}`}
            className="card course-card flex h-full flex-col overflow-hidden"
            style={
              { "--accent": courseAccent(course.slug) } as React.CSSProperties
            }
          >
            <span className="course-top relative block h-36 overflow-hidden text-white">
              <span
                aria-hidden
                className="absolute -right-8 -top-10 size-36 rounded-full bg-white/15"
              />
              <span
                aria-hidden
                className="absolute -bottom-12 right-10 size-28 rounded-full border-[10px] border-white/15"
              />
              <span className="course-mark absolute left-5 top-5 z-10 flex size-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <CourseIcon index={index} />
              </span>
              <span className="absolute bottom-4 left-5 z-10 font-display text-3xl font-extrabold leading-none tracking-tight">
                {course.short}
              </span>
              {course.isNew && (
                <span className="absolute right-4 top-4 z-10 rounded-full bg-tassel px-3 py-1 text-xs font-bold text-ink">
                  New
                </span>
              )}
            </span>
            <span className="flex flex-1 flex-col p-5">
              <span className="font-display text-2xl font-bold leading-tight text-heading">
                {course.name}
              </span>
              <span className="mt-2 line-clamp-3 text-[0.95rem] text-muted">
                {course.summary}
              </span>
              <span className="mt-auto flex items-center justify-between pt-5">
                <span className="rounded-full bg-chalk px-3 py-1 text-sm font-semibold text-heading">
                  {course.duration ?? "Ask us"}
                </span>
                <span className="course-go flex size-10 items-center justify-center rounded-full bg-chalk text-heading">
                  <ArrowIcon />
                  <span className="sr-only">View course</span>
                </span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Partners() {
  return (
    <section className="wrap py-16 sm:py-24">
      <Heading>Schools and partners we work with</Heading>
      <ul
        data-stagger="zoom"
        className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {partners.map((partner) => (
          <li key={partner.name}>
            <div className="card flex items-center justify-center !bg-white p-3">
              <Image
                src={partner.logo}
                alt={partner.name}
                width={370}
                height={281}
                className="h-auto w-full"
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const quoteAccents = [
  "#2447c9",
  "#e0202f",
  "#0f9d8a",
  "#f2711c",
  "#6d4bd8",
  "#d6337a",
];

function QuoteCard({
  testimonial,
  index,
}: {
  testimonial: Testimonial;
  index: number;
}) {
  const accent = quoteAccents[index % quoteAccents.length];
  return (
    <figure
      className="card flex h-full flex-col p-6"
      style={{ "--accent": accent } as React.CSSProperties}
    >
      <span
        aria-hidden
        className="font-display text-7xl font-extrabold leading-[0.6]"
        style={{ color: accent }}
      >
        “
      </span>
      <blockquote className="mt-1 flex-1 text-[1.02rem] leading-relaxed text-body">
        {testimonial.text}
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span
          aria-hidden
          className="flex size-11 items-center justify-center rounded-full font-display text-xl font-bold text-white"
          style={{ background: accent }}
        >
          {testimonial.name.charAt(0)}
        </span>
        <span>
          <span className="block font-display text-xl font-bold leading-tight text-heading">
            {testimonial.name}
          </span>
          <span className="block text-sm text-muted">
            {testimonial.source === "google"
              ? "Google review"
              : testimonial.source === "justdial"
                ? "Justdial review"
                : (testimonial.course ?? "Excel Academy student")}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Reviews. `moving` shows them as two strips that glide past; otherwise a grid. */
export async function Reviews({ moving = false }: { moving?: boolean }) {
  const [google, testimonials, settings] = await Promise.all([
    getGoogleReviews(),
    getTestimonials(),
    getSettings(),
  ]);
  const googleUrl = settings.googleReviewUrl || google?.mapsUrl;
  const half = Math.ceil(testimonials.length / 2);
  const rows =
    moving && testimonials.length >= 4
      ? [testimonials.slice(0, half), testimonials.slice(half)]
      : null;

  return (
    <div>
      {google && (
        <div data-reveal className="wrap">
          <div className="card mb-12 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="display text-gradient-blue text-7xl">
                {google.rating.toFixed(1)}
              </span>
              <div>
                <Stars rating={google.rating} className="size-6" />
                <p className="text-muted">
                  from {google.count}{" "}
                  {google.count === 1 ? "review" : "reviews"} on Google
                </p>
              </div>
            </div>
            <ul className="mt-8 grid gap-8 md:grid-cols-2">
              {google.reviews.slice(0, moving ? 4 : 5).map((review, i) => (
                <li key={i}>
                  <Stars rating={review.rating} className="size-4" />
                  <p className="mt-2 text-body">{review.text}</p>
                  <p className="mt-3 text-sm text-muted">
                    {review.authorUrl ? (
                      <a
                        href={review.authorUrl}
                        className="font-semibold text-heading underline-offset-4 hover:underline"
                      >
                        {review.author}
                      </a>
                    ) : (
                      <span className="font-semibold text-heading">
                        {review.author}
                      </span>
                    )}
                    , {review.when} on Google
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {rows ? (
        <div data-reveal className="space-y-6">
          {rows.map((row, r) => (
            <div
              key={r}
              className={`marquee marquee-fade ${r === 1 ? "marquee-reverse" : ""}`}
              style={
                { "--speed": `${row.length * 16}s` } as React.CSSProperties
              }
            >
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1}
                  className="marquee-track gap-6 pr-6 py-4"
                >
                  {row.map((testimonial, i) => (
                    <li
                      key={testimonial.id}
                      className="w-[min(82vw,26rem)] shrink-0"
                    >
                      <QuoteCard
                        testimonial={testimonial}
                        index={r * half + i}
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <ul
          data-stagger
          className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((testimonial, i) => (
            <li key={testimonial.id}>
              <QuoteCard testimonial={testimonial} index={i} />
            </li>
          ))}
        </ul>
      )}

      {(googleUrl || settings.justdialUrl) && (
        <div className="wrap mt-10 flex flex-wrap gap-3">
          {googleUrl && (
            <a href={googleUrl} className="btn btn-line">
              Read our reviews on Google
            </a>
          )}
          {settings.justdialUrl && (
            <a href={settings.justdialUrl} className="btn btn-line">
              Read our reviews on Justdial
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export async function EnquirySection({
  course,
  kind = "enquiry",
  heading = "Ready to begin your teaching career?",
  children,
}: {
  course?: string;
  kind?: "enquiry" | "workshop";
  heading?: string;
  children?: React.ReactNode;
}) {
  const settings = await getSettings();
  const message = course
    ? `Hello, I would like to know about the ${course} course.`
    : "Hello, I would like to know about your teacher training courses.";
  const whatsapp = whatsappLink(settings.whatsapp, message);

  return (
    <section
      id="enquire"
      className="bg-deep relative overflow-hidden py-20 text-white sm:py-28"
    >
      <Aurora />
      <div className="wrap relative grid gap-12 lg:grid-cols-[5fr_6fr] lg:items-center">
        <div data-reveal="left">
          <h2 className="display text-5xl sm:text-7xl">{heading}</h2>
          <span className="rule" />
          <p className="mt-6 max-w-[46ch] text-lg text-white/85">
            {children ??
              "Your dream of becoming a teacher starts with the right training. Tell us which course you are thinking about and we will call you back with course details, eligibility, fees and the admission procedure."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={telLink(settings.phone)} className="btn btn-glass">
              <PhoneIcon /> {settings.phone}
            </a>
            <a href={whatsapp} className="btn btn-whatsapp">
              <WhatsAppIcon /> WhatsApp us
            </a>
          </div>
          <p className="mt-8 flex max-w-[36ch] gap-3 text-white/75">
            <CheckIcon className="mt-1 size-5 shrink-0 text-tassel" />
            {addressLine}
          </p>
        </div>
        <div
          data-reveal="right"
          className="relative rounded-[1.75rem] bg-white/15 p-2 shadow-2xl shadow-black/40 backdrop-blur"
        >
          <Owl className="pointer-events-none absolute -top-[5.6rem] right-6 hidden w-28 sm:block" />
          <EnquiryForm
            courses={courses.map((c) => c.name)}
            whatsappHref={whatsapp}
            course={course}
            kind={kind}
          />
        </div>
      </div>
    </section>
  );
}
