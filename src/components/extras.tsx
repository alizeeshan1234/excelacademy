import Link from "next/link";
import { courseAccent, courses } from "@/content/courses";
import { getSettings } from "@/lib/data";
import { addressLine, telLink, whatsappLink } from "@/lib/site";
import {
  ArrowIcon,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
  MailIcon,
} from "./icons";
import { Owl, Pencil } from "./characters";
import { Heading } from "./sections";

const steps = [
  {
    title: "Send an enquiry",
    text: "Fill in the short form, call us or message us on WhatsApp.",
  },
  {
    title: "We call you back",
    text: "We share the fees, the batch timings and the next start date, and answer your questions.",
  },
  {
    title: "Fill in the admission form",
    text: "Apply online in a few minutes. We call you to confirm your seat.",
  },
  {
    title: "Start your classes",
    text: "Join your regular, weekend or online batch and begin training.",
  },
];

/** The route from first question to first class. */
export function Steps() {
  return (
    <section className="wrap py-20 sm:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <Heading>How to join</Heading>
        <Pencil className="w-48 sm:w-60" />
      </div>
      <ol
        data-stagger
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {steps.map((step, index) => (
          <li key={step.title}>
            <div className="card h-full p-6">
              <span className="display text-gradient-blue text-7xl">
                {index + 1}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-heading">
                {step.title}
              </h3>
              <p className="mt-2 text-muted">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div data-reveal className="mt-10 flex flex-wrap gap-3">
        <a href="#enquire" className="btn btn-primary">
          Send an enquiry <ArrowIcon />
        </a>
        <Link href="/register" className="btn btn-line">
          Go to the admission form
        </Link>
      </div>
    </section>
  );
}

export const faqs = [
  {
    question: "How long are the courses?",
    answer:
      "Pre-Primary and Montessori teacher training run for 3 months, Elementary teacher training for 4 months, Spoken English for 2 months and Phonics for 1 month. Ask us about the next Early Childhood Education batch.",
  },
  {
    question: "Who can join?",
    answer:
      "Pre-Primary and Montessori training are open to those who have passed Intermediate or 12th. Elementary teacher training needs a graduation. Phonics is open to teachers, aspiring teachers and interested learners, and Spoken English starts at beginner level.",
  },
  {
    question: "Can I study while I am working, or from home?",
    answer:
      "Yes. We offer online, regular and weekend batches, subject to course availability. Contact us for the batches open for your course.",
  },
  {
    question: "Will you help me find a teaching job?",
    answer:
      "We support trainees with career guidance and placement assistance: resume preparation, interview practice, demonstration class guidance and information about relevant teaching vacancies.",
  },
  {
    question: "Is there practical training?",
    answer:
      "Yes. Our programmes include demonstrations, activities, lesson planning and teaching practice, because teaching is a skill that develops through practice.",
  },
  {
    question: "What are the fees?",
    answer:
      "Contact us for course details, eligibility, fees and the admission procedure. Send an enquiry or call, and we will share the current fees and batch timings.",
  },
  {
    question: "How do I apply?",
    answer:
      "Fill in the admission form on this website, or call or WhatsApp us. We will call you to confirm your seat.",
  },
];

export function Faq() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
  return (
    <section className="bg-soft-blue py-20 sm:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="wrap grid gap-12 lg:grid-cols-[4fr_7fr]">
        <div>
          <Heading>Questions we hear most</Heading>
          <p data-reveal className="lede mt-6">
            Cannot find your answer here? Call us or send a message and we will
            help.
          </p>
          <Owl pose="read" className="mt-8 hidden w-44 lg:block" />
        </div>
        <ul data-stagger className="space-y-3">
          {faqs.map((faq) => (
            <li key={faq.question}>
              <details className="faq rounded-2xl border border-line bg-surface">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-2xl font-bold leading-tight text-heading">
                  {faq.question}
                  <span
                    aria-hidden
                    className="faq-mark flex size-9 shrink-0 items-center justify-center rounded-full bg-chalk text-2xl font-normal text-link"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 text-muted">{faq.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Three other courses, shown at the foot of a course page. */
export function RelatedCourses({ current }: { current: string }) {
  const index = courses.findIndex((course) => course.slug === current);
  const others = [1, 2, 3].map(
    (step) => courses[(index + step) % courses.length],
  );
  return (
    <section className="bg-soft-warm py-20 sm:py-24">
      <div className="wrap">
        <Heading>Other courses you may like</Heading>
        <ul data-stagger className="mt-10 grid gap-5 md:grid-cols-3">
          {others.map((course) => (
            <li key={course.slug}>
              <Link
                href={`/courses/${course.slug}`}
                className="card flex h-full items-center gap-4 p-5"
                style={
                  {
                    "--accent": courseAccent(course.slug),
                  } as React.CSSProperties
                }
              >
                <span
                  aria-hidden
                  className="flex size-14 shrink-0 items-center justify-center rounded-2xl font-display text-2xl font-extrabold text-white"
                  style={{ background: courseAccent(course.slug) }}
                >
                  {course.short.charAt(0)}
                </span>
                <span>
                  <span className="block font-display text-xl font-bold leading-tight text-heading">
                    {course.name}
                  </span>
                  <span className="text-sm text-muted">
                    {course.duration ?? "Ask us for the next batch"}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Every way to reach the institute, as large tap targets. */
export async function ContactCards() {
  const settings = await getSettings();
  const cards = [
    {
      title: "Call us",
      line: settings.phone,
      href: telLink(settings.phone),
      accent: "#2447c9",
      icon: <PhoneIcon className="size-7" />,
    },
    {
      title: "WhatsApp",
      line: "Message us any time",
      href: whatsappLink(
        settings.whatsapp,
        "Hello, I would like to know about your teacher training courses.",
      ),
      accent: "#12a150",
      icon: <WhatsAppIcon className="size-7" />,
    },
    {
      title: "Email",
      line: settings.email,
      href: `mailto:${settings.email}`,
      accent: "#e0202f",
      icon: <MailIcon className="size-7" />,
    },
  ];
  return (
    <section className="wrap py-16 sm:py-20">
      <ul data-stagger className="grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title}>
            <a
              href={card.href}
              className="card flex h-full items-center gap-4 p-6"
              style={{ "--accent": card.accent } as React.CSSProperties}
            >
              <span
                className="flex size-14 shrink-0 items-center justify-center rounded-2xl text-white"
                style={{ background: card.accent }}
              >
                {card.icon}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-2xl font-bold text-heading">
                  {card.title}
                </span>
                <span className="block text-[0.95rem] text-muted [overflow-wrap:anywhere]">
                  {card.line}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p data-reveal className="mt-8 flex gap-3 text-lg">
        <CheckIcon className="mt-1 size-5 shrink-0 text-sash" />
        <span>
          <span className="font-semibold text-heading">Visit us: </span>
          {addressLine}
        </span>
      </p>
    </section>
  );
}
