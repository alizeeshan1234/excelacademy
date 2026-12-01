import Image from "next/image";
import Link from "next/link";
import { courses, modes } from "@/content/courses";
import { getPhotos, getSettings, getVideos } from "@/lib/data";
import { addressLine, site, telLink, whatsappLink } from "@/lib/site";
import {
  ArrowIcon,
  CalendarIcon,
  CheckIcon,
  MonitorIcon,
  StarIcon,
  SunIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { PhotoWall } from "@/components/photo-wall";
import {
  Aurora,
  CourseGrid,
  EnquirySection,
  Heading,
  Partners,
  Reviews,
  Reasons,
} from "@/components/sections";
import { Faq, Steps } from "@/components/extras";
import { Blocks, Owl, PaperPlane } from "@/components/characters";
import { Shapes } from "@/components/shapes";
import { VideoWall } from "@/components/video-wall";

const headline = [
  ["Shape", "young", "minds."],
  ["Build", "your", "future."],
];

const numbers = [
  {
    value: 6,
    suffix: "",
    label: "courses for aspiring teachers and educators",
  },
  { value: 3, suffix: "", label: "ways to study: regular, weekend and online" },
  { value: 2016, suffix: "", label: "the year Excel Academy was established" },
  {
    value: 17,
    suffix: "",
    label: "career paths in education we prepare you for",
  },
];

const modeLooks = {
  regular: { icon: CalendarIcon, accent: "#2447c9" },
  weekend: { icon: SunIcon, accent: "#f2711c" },
  online: { icon: MonitorIcon, accent: "#0f9d8a" },
} as const;

const css = (vars: Record<string, string | number>) =>
  vars as React.CSSProperties;

export default async function HomePage() {
  const [settings, videos, photos] = await Promise.all([
    getSettings(),
    getVideos(),
    getPhotos(),
  ]);
  const whatsapp = whatsappLink(
    settings.whatsapp,
    "Hello, I would like to know about your teacher training courses.",
  );

  const organisation = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: site.name,
    alternateName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: telLink(settings.phone).replace("tel:", ""),
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    sameAs: [settings.instagram, settings.facebook, settings.youtube].filter(
      Boolean,
    ),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organisation).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="bg-deep relative overflow-hidden text-white">
        <Aurora />
        <Shapes />
        <div className="pointer-events-none absolute left-0 top-28 hidden md:block">
          <PaperPlane className="w-14" />
        </div>
        <div className="wrap relative grid items-center gap-16 pb-36 pt-12 sm:pt-16 lg:grid-cols-[6fr_5fr] lg:pb-44 lg:pt-20">
          <div>
            <p className="chip fade-up">
              <span className="pulse-dot size-2 rounded-full bg-tassel text-tassel" />
              {site.legalName}, Hyderabad
            </p>
            <h1 className="display mt-6 text-[clamp(3.2rem,8.6vw,6.4rem)] uppercase">
              {headline.map((line, l) => (
                <span key={l} className="block">
                  {line.map((word, w) => (
                    <span key={word} className="rise mr-[0.2em]">
                      <span
                        style={css({ "--i": l * 3 + w })}
                        className={l === 1 ? "text-gradient" : undefined}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p
              className="fade-up mt-7 max-w-[44ch] text-xl text-white/85"
              style={css({ "--delay": "700ms" })}
            >
              Every great teacher begins with the right training. We give
              aspiring teachers the knowledge, skills, confidence and practical
              experience to build a successful career in education.
            </p>
            <div
              className="fade-up mt-9 flex flex-wrap gap-3"
              style={css({ "--delay": "850ms" })}
            >
              <a href="#enquire" className="btn btn-primary btn-big">
                Ask about admissions <ArrowIcon />
              </a>
              <a href={whatsapp} className="btn btn-glass btn-big">
                <WhatsAppIcon /> WhatsApp us
              </a>
            </div>
            <ul
              className="fade-up mt-10 flex flex-wrap gap-2.5"
              style={css({ "--delay": "1000ms" })}
            >
              {[
                "Registered by Govt. of India",
                "Authorised training centre",
                "Regular, weekend and online",
              ].map((item) => (
                <li key={item} className="chip !py-2">
                  <CheckIcon className="size-4 text-tassel" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Photo collage */}
          <div
            className="fade-up relative mx-auto w-full max-w-md lg:max-w-none"
            style={css({ "--delay": "400ms" })}
          >
            <div data-parallax="-0.06">
              <div data-tilt className="relative">
                <div className="hero-ring absolute -inset-3 rounded-[2.4rem]" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/25 shadow-2xl shadow-black/60">
                  <Image
                    src="/seed/photos/graduation-2025-3.jpg"
                    alt="Excel Academy graduates in red caps and sashes holding their certificates on stage"
                    fill
                    priority
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                  <div className="sash py-2.5 text-center font-display text-2xl font-bold uppercase tracking-wide">
                    Graduation Ceremony 2025
                  </div>
                </div>
              </div>
            </div>

            <div
              data-parallax="0.1"
              className="absolute -left-10 top-[30%] hidden sm:block"
            >
              <div className="float-slow w-36 -rotate-6 overflow-hidden rounded-2xl border-4 border-white shadow-2xl shadow-black/50">
                <Image
                  src="/seed/photos/classroom-02.jpg"
                  alt="A colourful teaching aid made by a trainee"
                  width={240}
                  height={320}
                  sizes="144px"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </div>

            <div className="absolute -top-[5.4rem] left-6 sm:-top-[6.6rem]">
              <Owl className="w-24 drop-shadow-2xl sm:w-28" />
            </div>

            {/* The seal, in the style of the academy's flyer. */}
            <div className="float absolute -right-2 -top-8 sm:-right-8">
              <div className="relative flex size-32 items-center justify-center rounded-full bg-gradient-to-br from-tassel to-[#ff8a3c] text-center text-ink shadow-xl shadow-black/40 sm:size-36">
                <span className="spin-slow absolute inset-1.5 rounded-full border-2 border-dashed border-ink/40" />
                <span>
                  <span className="block text-[0.72rem] font-bold leading-tight">
                    Established
                  </span>
                  <span className="display block text-4xl sm:text-5xl">
                    2016
                  </span>
                  <span className="block text-[0.72rem] font-bold leading-tight">
                    in Hyderabad
                  </span>
                </span>
              </div>
            </div>

            <div className="float-slow absolute -bottom-8 left-2 rounded-2xl border border-white/30 bg-white/15 px-5 py-3 shadow-xl shadow-black/30 backdrop-blur-md sm:-left-6">
              <p className="flex items-center gap-1 text-tassel">
                {[1, 2, 3, 4, 5].map((n) => (
                  <StarIcon key={n} className="size-4" />
                ))}
              </p>
              <p className="mt-1 font-display text-xl font-bold leading-tight">
                Career guidance and placement assistance
              </p>
            </div>
          </div>
        </div>

        {/* The sash again, as a strip of course names gliding past. */}
        <div className="sash-band marquee absolute inset-x-0 bottom-7 py-3 font-display text-2xl font-bold uppercase tracking-wide">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="marquee-track"
              style={css({ "--speed": "38s" })}
            >
              {courses.map((course) => (
                <li
                  key={course.slug}
                  className="flex items-center whitespace-nowrap"
                >
                  <span className="px-6">{course.name}</span>
                  <StarIcon className="size-5 text-tassel" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </section>

      {/* Numbers */}
      <section className="wrap py-16 sm:py-20">
        <div data-reveal="zoom" className="panel">
          <ul className="grid grid-cols-2 lg:grid-cols-4">
            {numbers.map((item) => (
              <li key={item.label} className="panel-cell p-6 sm:p-8">
                <p className="display text-gradient-blue text-6xl sm:text-7xl">
                  <span data-count={item.value}>{item.value}</span>
                  {item.suffix}
                </p>
                <p className="mt-2 max-w-[22ch] font-medium text-muted">
                  {item.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Courses */}
      <section className="bg-soft-blue py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading>Our teacher training courses</Heading>
            <Link href="/courses" className="link-more" data-reveal>
              See all courses <ArrowIcon />
            </Link>
          </div>
          <div className="mt-12">
            <CourseGrid />
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="wrap py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading>Why choose Excel Academy</Heading>
          <Link href="/about" className="link-more" data-reveal>
            All ten reasons <ArrowIcon />
          </Link>
        </div>
        <p data-reveal className="lede mt-5">
          More than training: we build future educators. Every aspiring teacher
          deserves quality training, practical exposure and the confidence to
          succeed.
        </p>
        <div className="mt-12">
          <Reasons limit={8} />
        </div>
      </section>

      {/* Ways to study */}
      <section className="bg-soft-warm py-20 sm:py-28">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Heading>Three ways to study</Heading>
            <Blocks className="w-40 sm:w-52" />
          </div>
          <p data-reveal className="lede mt-5">
            Regular, weekend and online batches, subject to course availability,
            so you can train around work, college or home.
          </p>
          <ul data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {modes.map((mode) => {
              const look = modeLooks[mode.key];
              return (
                <li key={mode.key}>
                  <div
                    className="card h-full overflow-hidden p-7"
                    style={css({ "--accent": look.accent })}
                  >
                    <span
                      aria-hidden
                      className="absolute -right-6 -top-6 size-28 rounded-full opacity-15"
                      style={{ background: look.accent }}
                    />
                    <span
                      className="relative flex size-16 items-center justify-center rounded-2xl text-white"
                      style={{
                        background: `linear-gradient(135deg, ${look.accent}, color-mix(in srgb, ${look.accent} 55%, #0b1230))`,
                      }}
                    >
                      <look.icon className="size-8" />
                    </span>
                    <h3
                      className="mt-6 font-display text-4xl font-extrabold"
                      style={{ color: look.accent }}
                    >
                      {mode.name}
                    </h3>
                    <p className="mt-2 text-muted">{mode.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Steps />

      {/* Videos */}
      {videos.length > 0 && (
        <section className="bg-deep relative overflow-hidden py-20 text-white sm:py-28">
          <Aurora />
          <div className="wrap relative">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Heading light>Watch our classes and events</Heading>
              <Link
                href="/videos"
                className="link-more !text-tassel"
                data-reveal
              >
                See all videos <ArrowIcon />
              </Link>
            </div>
            {videos.length < 4 ? (
              <div className="mt-12 grid items-center gap-12 lg:grid-cols-[2fr_3fr]">
                <div data-reveal="left">
                  <p className="text-xl text-white/85">
                    Step inside Excel Academy: classes, teaching tips, student
                    stories and ceremonies, filmed by our own team.
                  </p>
                  <Link href="/videos" className="btn btn-glass mt-7">
                    Open the video page <ArrowIcon />
                  </Link>
                </div>
                <div data-reveal="right">
                  <VideoWall videos={videos} layout="row" />
                </div>
              </div>
            ) : (
              <div data-reveal className="mt-12">
                <VideoWall videos={videos.slice(0, 8)} layout="row" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Reviews */}
      <section className="bg-soft-blue overflow-hidden py-20 sm:py-28">
        <div className="wrap mb-12 flex flex-wrap items-end justify-between gap-4">
          <Heading>What our students say</Heading>
          <Link href="/reviews" className="link-more" data-reveal>
            Read all reviews <ArrowIcon />
          </Link>
        </div>
        <Reviews moving />
      </section>

      {/* Gallery */}
      <section className="wrap py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading>From our classrooms and ceremonies</Heading>
          <Link href="/gallery" className="link-more" data-reveal>
            Open the gallery <ArrowIcon />
          </Link>
        </div>
        <div className="mt-12">
          <PhotoWall photos={photos.slice(0, 8)} tiles />
        </div>
      </section>

      <Faq />

      <div>
        <Partners />
      </div>

      <EnquirySection />

      <section aria-label="Map" className="bg-chalk">
        <iframe
          title={`Map showing ${site.name} at ${addressLine}`}
          src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`}
          loading="lazy"
          className="block h-80 w-full border-0"
        />
      </section>
    </>
  );
}
