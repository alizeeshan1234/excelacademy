import Link from "next/link";
import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { motto } from "@/content/academy";
import { courses } from "@/content/courses";
import { getSettings } from "@/lib/data";
import { addressLine, nav, site, telLink, whatsappLink } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";
import { MobileMenu } from "./mobile-menu";
import { Links, NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col whitespace-nowrap leading-none">
      <span className="font-display text-[1.7rem] font-extrabold tracking-tight">
        <span className={light ? "text-white" : "text-heading"}>EXCEL</span>{" "}
        <span className={light ? "text-[#ff8a92]" : "text-sash"}>ACADEMY</span>
      </span>
      <span
        className={`mt-0.5 text-[0.72rem] font-medium ${light ? "text-white/75" : "text-muted"}`}
      >
        Teachers Training Institute
      </span>
    </span>
  );
}

export async function AnnouncementBar() {
  const settings = await getSettings();
  if (!settings.announcement) return null;
  const text = <span className="font-medium">{settings.announcement}</span>;
  return (
    <div className="announce text-sm text-white">
      <div className="wrap flex min-h-10 items-center justify-between gap-4 py-2">
        {settings.announcementLink ? (
          <Link
            href={settings.announcementLink}
            className="underline-offset-4 hover:underline"
          >
            {text}
          </Link>
        ) : (
          text
        )}
        <a
          href={site.studentLoginUrl}
          className="hidden shrink-0 underline-offset-4 hover:underline sm:block"
        >
          Student login
        </a>
      </div>
    </div>
  );
}

export async function Header() {
  const settings = await getSettings();
  return (
    <header className="site-header sticky top-0 z-40 border-b border-line/70 bg-surface/85 backdrop-blur-xl">
      <div className="header-row wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          <Suspense fallback={<Links items={nav} />}>
            <NavLinks items={nav} />
          </Suspense>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={telLink(settings.phone)}
            title={`Call ${settings.phone}`}
            className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-line text-heading hover:bg-chalk lg:flex"
          >
            <PhoneIcon className="size-5" />
            <span className="sr-only">Call {settings.phone}</span>
          </a>
          <ThemeToggle />
          <Link
            href="/contact#enquire"
            className="btn btn-primary hidden sm:inline-flex"
          >
            Enquire now
          </Link>
          <MobileMenu
            items={[
              ...nav,
              { href: "/register", label: "Apply for admission" },
            ]}
          />
        </div>
      </div>
    </header>
  );
}

/** Call, WhatsApp and enquire, always within thumb reach on a phone. */
export async function StickyBar() {
  const settings = await getSettings();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-surface text-sm font-semibold md:hidden">
      <a
        href={telLink(settings.phone)}
        className="flex min-h-14 items-center justify-center gap-2 text-heading"
      >
        <PhoneIcon /> Call
      </a>
      <a
        href={whatsappLink(
          settings.whatsapp,
          "Hello, I would like to know about your teacher training courses.",
        )}
        className="flex min-h-14 items-center justify-center gap-2 bg-whatsapp text-white"
      >
        <WhatsAppIcon /> WhatsApp
      </a>
      <Link
        href="/contact#enquire"
        className="flex min-h-14 items-center justify-center bg-sash text-white"
      >
        Enquire
      </Link>
    </div>
  );
}

export async function WhatsAppButton() {
  const settings = await getSettings();
  return (
    <a
      href={whatsappLink(
        settings.whatsapp,
        "Hello, I would like to know about your teacher training courses.",
      )}
      className="btn btn-whatsapp fixed bottom-6 right-6 z-40 hidden md:inline-flex"
    >
      <WhatsAppIcon /> Chat on WhatsApp
    </a>
  );
}

export async function Footer() {
  "use cache";
  cacheLife("days");
  const settings = await getSettings();
  const year = new Date().getFullYear();
  const social = [
    { label: "Instagram", href: settings.instagram },
    { label: "Facebook", href: settings.facebook },
    { label: "YouTube", href: settings.youtube },
  ].filter((s) => s.href);

  return (
    <footer className="relative overflow-hidden bg-ink pb-24 pt-16 text-white md:pb-12">
      <div className="aurora -left-40 top-0 size-[26rem] bg-royal/40" />
      <div className="aurora aurora-b -right-32 bottom-0 size-[22rem] bg-sash/30" />
      <div className="wrap relative grid gap-12 md:grid-cols-[1.2fr_0.8fr_0.9fr_1.6fr]">
        <div>
          <Wordmark light />
          <p className="mt-5 max-w-xs text-white/75">{site.tagline}.</p>
          <p className="mt-3 max-w-xs font-semibold text-tassel">{motto}</p>
          {social.length > 0 && (
            <ul className="mt-5 flex gap-5">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="font-semibold underline-offset-4 hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold">Courses</h2>
          <ul className="mt-4 space-y-2 text-white/80">
            {courses.map((course) => (
              <li key={course.slug}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="hover:text-white"
                >
                  {course.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold">Institute</h2>
          <ul className="mt-4 space-y-2 text-white/80">
            {nav
              .filter((item) => item.href !== "/courses")
              .map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            <li>
              <Link href="/careers#placement" className="hover:text-white">
                Placement assistance
              </Link>
            </li>
            <li>
              <Link href="/workshops" className="hover:text-white">
                Workshops for schools
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-white">
                Apply for admission
              </Link>
            </li>
            <li>
              <a href={site.studentLoginUrl} className="hover:text-white">
                Student login
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-display text-xl font-semibold">Visit or call</h2>
          <address className="mt-4 space-y-2 not-italic text-white/80">
            <p>{addressLine}</p>
            <p>
              <a
                href={telLink(settings.phone)}
                className="font-semibold text-white"
              >
                {settings.phone}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${settings.email}`}
                className="[overflow-wrap:anywhere] hover:text-white"
              >
                {settings.email}
              </a>
            </p>
          </address>
        </div>
      </div>
      <div className="wrap relative mt-12 border-t border-white/15 pt-6 text-sm text-white/60">
        © {year} {site.legalName}
      </div>
      <p
        aria-hidden
        className="footer-mark display pointer-events-none mt-6 select-none whitespace-nowrap text-center"
      >
        EXCEL ACADEMY
      </p>
    </footer>
  );
}
