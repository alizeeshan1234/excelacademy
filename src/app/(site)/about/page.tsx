import type { Metadata } from "next";
import Image from "next/image";
import { director, founded, mission, motto, vision } from "@/content/academy";
import { CheckIcon } from "@/components/icons";
import {
  EnquirySection,
  Heading,
  PageHeader,
  Reasons,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "About",
  description: `Excel Academy has trained aspiring teachers in Hyderabad since ${founded}. Read about our vision, our mission and why students choose us.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Excel Academy">
        A forum of excellence for teacher training, committed to developing
        skilled, confident and passionate educators since {founded}.
      </PageHeader>

      <section className="wrap grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
        <div className="prose-ea" data-reveal="left">
          <Heading>Who we are</Heading>
          <p className="mt-6">
            Established in {founded}, Excel Academy focuses on providing quality
            teacher training programmes that prepare aspiring educators for the
            changing needs of the education sector.
          </p>
          <p>
            We believe that teachers play a vital role in shaping
            children&apos;s futures. Our training therefore builds strong
            subject knowledge, effective teaching methodologies, practical
            classroom skills and professional confidence.
          </p>
          <p>
            Our programmes are designed to help aspiring teachers transform
            their passion for education into meaningful career opportunities.
          </p>
          <p className="font-semibold text-heading">
            Excel Academy is registered by the Government of India and is an
            authorised training centre of JNNYC, Council of Education and
            Training, Govt. of India.
          </p>
        </div>
        <div
          data-reveal="right"
          className="zoom-img overflow-hidden rounded-[2rem]"
        >
          <Image
            src="/seed/photos/graduation-2025-1.jpg"
            alt="Excel Academy graduates on stage with their certificates"
            width={1600}
            height={901}
            sizes="(min-width: 1024px) 540px, 100vw"
            className="h-auto w-full rounded-[2rem] shadow-2xl shadow-royal/30"
          />
        </div>
      </section>

      <section className="bg-soft-blue py-16 sm:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-2">
          <div data-reveal="left" className="card h-full p-8">
            <h2 className="h2">Our vision</h2>
            <span className="rule" />
            <p className="mt-6 text-xl leading-relaxed text-body">{vision}</p>
          </div>
          <div data-reveal="right" className="card h-full p-8">
            <h2 className="h2">Our mission</h2>
            <span className="rule" />
            <ul className="mt-6 space-y-3">
              {mission.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-sash" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap py-16 sm:py-24">
        <div
          data-reveal="zoom"
          className="bg-deep relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-14"
        >
          <p className="font-semibold text-tassel">Our commitment</p>
          <p className="display mt-3 max-w-[24ch] text-4xl sm:text-6xl">
            Great teachers are not just born; they are trained, guided and
            inspired.
          </p>
          <p className="mt-6 text-lg text-white/85">
            Excel Academy is led by {director}, Director and Founder.
          </p>
          <p className="mt-8 font-display text-2xl font-bold text-tassel">
            {motto}
          </p>
        </div>
      </section>

      <section className="bg-soft-warm py-16 sm:py-24">
        <div className="wrap">
          <Heading>Why choose Excel Academy</Heading>
          <p data-reveal className="lede mt-5">
            More than training: we build future educators.
          </p>
          <div className="mt-12">
            <Reasons />
          </div>
        </div>
      </section>

      <EnquirySection />
    </>
  );
}
