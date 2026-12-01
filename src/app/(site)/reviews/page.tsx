import type { Metadata } from "next";
import { EnquirySection, PageHeader, Reviews } from "@/components/sections";

export const metadata: Metadata = {
  title: "Reviews",
  description: "What students say about training at Excel Academy, Hyderabad.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHeader title="What our students say">
        Feedback from students who completed their teacher training with us and
        are placed in schools.
      </PageHeader>
      <div className="bg-soft-blue py-16 sm:py-24">
        <Reviews />
      </div>
      <EnquirySection />
    </>
  );
}
