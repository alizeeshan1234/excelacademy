import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { courseAccent, courses, getCourse } from "@/content/courses";
import { RelatedCourses } from "@/components/extras";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { EnquirySection, Heading, PageHeader } from "@/components/sections";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  return { title: course.seoTitle, description: course.summary };
}

export default function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  // The address is only known per request for slugs outside generateStaticParams,
  // so the read sits inside a boundary. Known courses are still fully prerendered.
  return (
    <Suspense>
      <CourseContent slug={params.then((p) => p.slug)} />
    </Suspense>
  );
}

async function CourseContent({ slug }: { slug: Promise<string> }) {
  const course = getCourse(await slug);
  if (!course) notFound();
  const accent = courseAccent(course.slug);
  const accentStyle = { "--accent": accent } as React.CSSProperties;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.summary,
    provider: {
      "@type": "EducationalOrganization",
      name: site.name,
      url: site.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <PageHeader title={course.name}>{course.tagline}.</PageHeader>

      <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <div>
          <div className="prose-ea max-w-[66ch] text-lg" data-reveal>
            <p className="font-display text-3xl font-bold leading-tight text-heading">
              {course.intro[0]}
            </p>
            {course.intro.slice(1).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <section className="mt-16">
            <Heading>What you will learn</Heading>
            <ul data-stagger className="mt-10 grid gap-3 sm:grid-cols-2">
              {course.learn.map((topic) => (
                <li key={topic}>
                  <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-transparent hover:bg-chalk">
                    <span
                      className="flex size-9 shrink-0 items-center justify-center rounded-xl text-white"
                      style={{ background: accent }}
                    >
                      <CheckIcon className="size-5" />
                    </span>
                    <span className="font-medium">{topic}</span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside
          data-reveal="right"
          className="h-fit overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-xl shadow-royal/10 lg:sticky lg:top-28"
        >
          <div
            className="h-3"
            style={{
              background: `linear-gradient(90deg, ${accent}, var(--color-tassel))`,
            }}
          />
          <div className="p-6">
            <h2 className="h3">Course details</h2>
            <dl className="mt-5 space-y-4">
              {course.details.map((detail) => (
                <div key={detail.label}>
                  <dt className="text-sm font-semibold text-muted">
                    {detail.label}
                  </dt>
                  <dd className="text-lg font-semibold">{detail.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-7 flex flex-col gap-3">
              <a href="#enquire" className="btn btn-primary">
                Ask about fees and dates
              </a>
              <Link href="/register" className="btn btn-line">
                Apply for admission
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <section className="bg-soft-blue py-20 sm:py-24">
        <div className="wrap">
          <Heading>Benefits of the course</Heading>
          <ul
            data-stagger
            className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {course.benefits.map((benefit, index) => (
              <li key={benefit}>
                <div className="card h-full p-6" style={accentStyle}>
                  <span className="display text-5xl" style={{ color: accent }}>
                    {index + 1}
                  </span>
                  <p className="mt-3 text-lg font-medium text-heading">
                    {benefit}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20 sm:py-24">
        <Heading>Career opportunities</Heading>
        <p data-reveal className="lede mt-5">
          {course.careersIntro ??
            "After completing the programme, you can explore opportunities as:"}
        </p>
        <ul data-stagger="zoom" className="mt-8 flex flex-wrap gap-3">
          {course.careers.map((career) => (
            <li
              key={career}
              className="rounded-full border border-line bg-surface px-5 py-2.5 font-semibold text-heading shadow-sm"
            >
              {career}
            </li>
          ))}
        </ul>
        <Link href="/careers" className="link-more mt-8" data-reveal>
          See how we help you get there <ArrowIcon />
        </Link>
      </section>

      <section className="wrap pb-20 sm:pb-24">
        <div
          data-reveal="zoom"
          className="relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12"
          style={{
            background: `linear-gradient(135deg, ${accent}, color-mix(in srgb, ${accent} 45%, #0b1230))`,
          }}
        >
          <span
            aria-hidden
            className="absolute -right-10 -top-16 size-56 rounded-full bg-white/10"
          />
          <h2 className="display relative max-w-[20ch] text-4xl sm:text-5xl">
            {course.closing.heading}
          </h2>
          <p className="relative mt-4 max-w-[58ch] text-lg text-white/90">
            {course.closing.text}
          </p>
          <a
            href="#enquire"
            className="btn relative mt-7 bg-white font-bold text-ink"
          >
            Enquire about this course <ArrowIcon />
          </a>
        </div>
      </section>

      <RelatedCourses current={course.slug} />

      <EnquirySection course={course.name} heading="Ask about this course" />
    </>
  );
}
