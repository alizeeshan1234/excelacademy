import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { signOut } from "./actions";
import { ThemeToggle } from "@/components/theme-toggle";
import { SignInForm } from "./sign-in-form";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

const tabs = [
  { href: "/admin", label: "Enquiries" },
  { href: "/admin/videos", label: "Videos" },
  { href: "/admin/photos", label: "Photos" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/settings", label: "Settings" },
];

async function Gate({ children }: { children: React.ReactNode }) {
  if (!adminConfigured()) {
    return (
      <div className="wrap max-w-xl py-24">
        <h1 className="h2">The admin area is not set up yet</h1>
        <p className="lede mt-4">
          Set an admin password of at least 8 characters in the site settings
          (ADMIN_PASSWORD), then reload this page.
        </p>
      </div>
    );
  }
  if (!(await isAdmin())) return <SignInForm />;

  return (
    <div className="min-h-dvh bg-chalk">
      <header className="border-b border-line bg-surface">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
          <span className="font-display text-2xl font-bold text-heading">
            Excel Academy admin
          </span>
          <div className="flex items-center gap-4 text-sm font-semibold">
            <ThemeToggle />
            <Link
              href="/"
              className="text-link underline-offset-4 hover:underline"
            >
              View website
            </Link>
            <form action={signOut}>
              <button type="submit" className="btn btn-small btn-line">
                Sign out
              </button>
            </form>
          </div>
        </div>
        <nav aria-label="Admin" className="wrap flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className="whitespace-nowrap border-b-4 border-transparent px-4 py-3 font-semibold text-body hover:border-sash"
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </header>
      <main className="wrap py-10">{children}</main>
    </div>
  );
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<p className="wrap py-24 text-muted">Loading…</p>}>
      <Gate>{children}</Gate>
    </Suspense>
  );
}
