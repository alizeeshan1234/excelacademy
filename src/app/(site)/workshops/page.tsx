import type { Metadata } from "next";
import { CheckIcon } from "@/components/icons";
import {
  EnquirySection,
  Heading,
  PageHeader,
  Partners,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Workshops for schools",
  description:
    "In-house professional development workshops for school teachers: classroom management, creativity techniques, lesson planning, teaching aids and more.",
};

const objectives = [
  "Sharpen the skills and approach of teachers already in the classroom.",
  "Give passionate teachers new ideas and room to be creative.",
  "Help each teacher discover her full potential.",
  "Build the motivation and confidence that make teachers more effective.",
  "Bring more creativity into everyday teaching.",
  "Create a positive frame of mind, so teachers can relax, enjoy their work and give their best to the children.",
];

const topics = [
  "Role and responsibility of a teacher",
  "Modern teaching approach",
  "Activity and project based learning",
  "Communication skills",
  "Classroom management",
  "Behaviour management",
  "Lesson planning",
  "Creativity techniques",
  "Teaching aids",
  "Readiness activities",
  "Classroom motivation",
  "Stress management",
  "Time management",
  "Educational teamwork",
  "Rhymes and story sessions",
];

const features = [
  {
    title: "Classroom management",
    text: "Managing a classroom is one of the biggest worries for new teachers. We share dependable strategies for a classroom where children are safe, settled and free from disruption.",
  },
  {
    title: "Creativity techniques",
    text: "A teacher needs creative ideas as well as artistic skill. Your teachers develop both through hands-on practice.",
  },
  {
    title: "Teaching and learning materials",
    text: "How to choose, make and use teaching aids that support the learning objectives in a lesson plan.",
  },
];

export default function WorkshopsPage() {
  return (
    <>
      <PageHeader title="Workshops for your teachers">
        Professional development for your school&apos;s teachers. We plan each
        workshop around what your school needs.
      </PageHeader>

      <section className="wrap grid gap-14 py-16 sm:py-24 lg:grid-cols-2">
        <div>
          <Heading>What a workshop is for</Heading>
          <ul data-stagger className="mt-10 space-y-4">
            {objectives.map((item) => (
              <li key={item} className="flex gap-3">
                <CheckIcon className="mt-1 size-5 shrink-0 text-sash" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <Heading>Topics we cover</Heading>
          <ul data-stagger="zoom" className="mt-10 flex flex-wrap gap-2.5">
            {topics.map((topic) => (
              <li
                key={topic}
                className="rounded-full border border-line bg-surface px-4 py-2 font-medium text-heading shadow-sm transition-colors hover:border-royal hover:bg-royal hover:text-white"
              >
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-soft-blue py-16 sm:py-24">
        <div className="wrap">
          <Heading>Three areas schools ask for most</Heading>
          <div data-stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title}>
                <div className="card h-full p-7">
                  <h3 className="h3">{feature.title}</h3>
                  <p className="mt-3 text-muted">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Partners />

      <EnquirySection kind="workshop" heading="Book a workshop">
        Tell us about your school and what your teachers need. We will call you
        to plan a workshop that fits.
      </EnquirySection>
    </>
  );
}
