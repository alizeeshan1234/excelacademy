import type { Metadata } from "next";
import { EnquirySection, PageHeader } from "@/components/sections";
import { ContactCards } from "@/components/extras";
import { addressLine, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call, WhatsApp or visit Excel Academy at ${addressLine}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact us">
        Thinking about a teacher training course, a franchise or a centre
        collaboration? Get in touch and we will reply as soon as we can.
      </PageHeader>
      <ContactCards />
      <EnquirySection heading="Send us an enquiry" />
      <iframe
        title={`Map showing ${site.name} at ${addressLine}`}
        src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`}
        loading="lazy"
        className="block h-[26rem] w-full border-0"
      />
    </>
  );
}
