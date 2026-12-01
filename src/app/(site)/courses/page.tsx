import type { Metadata } from "next";
import { modes } from "@/content/courses";
import {
  CourseGrid,
  EnquirySection,
  Heading,
  PageHeader,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Teacher training courses in Hyderabad: Pre-Primary, Elementary, Montessori and Early Childhood Education diplomas, Phonics Teachers Training and Communicative Spoken English.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader title="Teacher training courses">
        Our curriculum is built around what schools need from teachers today,
        and it includes the latest teaching methods and trends.
      </PageHeader>

      <section className="wrap py-14 sm:py-20">
        <CourseGrid />
      </section>

      <section className="bg-soft-warm py-16 sm:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div className="prose-ea" data-reveal="left">
            <Heading>How we teach</Heading>
            <p className="mt-6">
              A teacher today is a friendly guide, a facilitator, a psychologist
              and a nurturer, all at once. Children are no longer expected to
              memorise the curriculum: they learn through activities and by
              thinking for themselves.
            </p>
            <p>
              Our courses look at the whole child: physical, emotional,
              intellectual, social, aesthetic and spiritual development. You
              leave with the skills to support every one of them.
            </p>
          </div>
          <div>
            <Heading>Ways to study</Heading>
            <dl data-stagger className="mt-8 space-y-5">
              {modes.map((mode) => (
                <div key={mode.key}>
                  <dt className="font-display text-2xl font-bold text-sash">
                    {mode.name}
                  </dt>
                  <dd className="text-muted">{mode.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
