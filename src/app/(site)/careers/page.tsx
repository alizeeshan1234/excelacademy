import type { Metadata } from "next";
import Link from "next/link";
import {
  careerGroups,
  careerPreparation,
  placementSupport,
} from "@/content/academy";
import { ArrowIcon, CheckIcon } from "@/components/icons";
import { EnquirySection, Heading, PageHeader } from "@/components/sections";

export const metadata: Metadata = {
  title: "Career opportunities and placement assistance",
  description:
    "Teaching careers you can build after training at Excel Academy, and how our career guidance and placement assistance help you get there.",
};

const groupAccents = ["#2447c9", "#0f9d8a", "#f2711c", "#d6337a"];

export default function CareersPage() {
  return (
    <>
      <PageHeader title="Build your career in the education sector">
        Your teaching qualification can open new doors. With the right training,
        practical skills and dedication, you can explore opportunities in
        schools, preschools, learning centres and educational organisations.
      </PageHeader>

      <section className="wrap py-20 sm:py-24">
        <Heading>Explore your career options</Heading>
        <ul
          data-stagger
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {careerGroups.map((group, index) => (
            <li key={group.title}>
              <div
                className="card h-full p-6"
                style={
                  { "--accent": groupAccents[index] } as React.CSSProperties
                }
              >
                <span
                  className="block h-1.5 w-14 rounded-full"
                  style={{ background: groupAccents[index] }}
                />
                <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-heading">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.roles.map((role) => (
                    <li key={role} className="flex gap-2.5">
                      <CheckIcon className="mt-1 size-4 shrink-0" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-soft-blue py-20 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:items-center">
          <div data-reveal="left">
            <Heading>We help you prepare for your career</Heading>
            <p className="lede mt-6">
              At Excel Academy, our support extends beyond classroom training.
            </p>
          </div>
          <ul data-stagger className="grid gap-3 sm:grid-cols-2">
            {careerPreparation.map((item) => (
              <li key={item}>
                <div className="flex h-full items-center gap-3 rounded-2xl border border-line bg-surface p-4">
                  <CheckIcon className="size-5 shrink-0 text-sash" />
                  <span className="font-medium">{item}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="placement" className="wrap py-20 sm:py-24">
        <Heading>Career guidance and placement assistance</Heading>
        <p
          data-reveal
          className="mt-6 font-display text-3xl font-bold text-heading"
        >
          We train you. We guide you. We help you move forward.
        </p>
        <p data-reveal className="lede mt-4">
          Completing a teacher training course is only the beginning of your
          professional journey. Our career guidance and placement assistance
          programme helps trainees take their first steps into the education
          sector.
        </p>
        <ol
          data-stagger
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {placementSupport.map((item, index) => (
            <li key={item}>
              <div className="card flex h-full gap-4 p-6">
                <span className="display text-gradient-blue text-5xl">
                  {index + 1}
                </span>
                <p className="text-lg font-medium text-heading">{item}</p>
              </div>
            </li>
          ))}
        </ol>
        <p data-reveal className="lede mt-10">
          Our aim is to prepare every trainee to face interviews with confidence
          and explore suitable career opportunities.
        </p>
        <Link href="/courses" className="btn btn-primary mt-8" data-reveal>
          Explore our courses <ArrowIcon />
        </Link>
      </section>

      <EnquirySection heading="Your dream of becoming a teacher can become a reality">
        Start your journey with Excel Academy. Tell us which course you are
        thinking about and we will call you back.
      </EnquirySection>
    </>
  );
}
