import type { Metadata } from "next";
import { RegistrationForm } from "@/components/registration-form";
import { PageHeader } from "@/components/sections";
import { courses } from "@/content/courses";
import { getSettings } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Apply for admission",
  description:
    "Apply for a teacher training course at Excel Academy, Hyderabad.",
};

export default async function RegisterPage() {
  const settings = await getSettings();
  return (
    <>
      <PageHeader title="Apply for admission">
        Fill in this form if you want to join one of our courses. We will call
        you to confirm your seat.
      </PageHeader>
      <div className="wrap max-w-3xl py-14 sm:py-20" data-reveal>
        <RegistrationForm
          courses={courses.map((course) => course.name)}
          whatsappHref={whatsappLink(
            settings.whatsapp,
            "Hello, I have just applied for admission on your website.",
          )}
        />
      </div>
    </>
  );
}
