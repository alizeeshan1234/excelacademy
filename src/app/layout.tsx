import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const body = Barlow({
  variable: "--ff-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const display = Barlow_Condensed({
  variable: "--ff-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Teachers Training Institute in Hyderabad`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    images: [
      { url: "/seed/photos/graduation-2025-1.jpg", width: 1600, height: 901 },
    ],
  },
};

export const viewport: Viewport = { themeColor: "#14246b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${body.variable} ${display.variable} antialiased`}
      suppressHydrationWarning
    >
      <body>
        {/* Applies the saved theme before first paint, so the page never flashes the wrong one. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='dark'?'dark':'light'}catch(e){document.documentElement.dataset.theme='light'}",
          }}
        />
        {children}
      </body>
    </html>
  );
}
