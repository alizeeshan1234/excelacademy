import {
  AnnouncementBar,
  Footer,
  Header,
  StickyBar,
  WhatsAppButton,
} from "@/components/chrome";
import { Effects } from "@/components/effects";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      {/* Marks the page as scripted before first paint, so scroll reveals never flash. */}
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js')",
        }}
      />
      <Effects />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppButton />
      <StickyBar />
    </>
  );
}
