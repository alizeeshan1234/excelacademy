import Link from "next/link";
import { Owl } from "@/components/characters";
import { PageHeader } from "@/components/sections";

export default function NotFound() {
  return (
    <>
      <PageHeader title="We could not find that page">
        The page may have moved when we rebuilt the website.
      </PageHeader>
      <div className="wrap flex flex-wrap items-center gap-3 py-14">
        <Owl pose="read" className="mr-4 w-32" />
        <Link href="/courses" className="btn btn-primary">
          See our courses
        </Link>
        <Link href="/" className="btn btn-line">
          Go to the home page
        </Link>
      </div>
    </>
  );
}
