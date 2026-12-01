import { isAdmin } from "@/lib/auth";
import { read } from "@/lib/store";
import { digits, telLink, whatsappLink } from "@/lib/site";
import type { Enquiry } from "@/lib/types";
import { deleteEnquiry, setEnquiryStatus } from "./actions";
import { DeleteButton } from "./ui";

const kinds = {
  enquiry: "Enquiry",
  registration: "Admission form",
  workshop: "Workshop",
} as const;
const when = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function EnquiriesPage() {
  if (!(await isAdmin())) return null;
  const enquiries = await read<Enquiry[]>("enquiries", []);
  const fresh = enquiries.filter((enquiry) => enquiry.status === "new").length;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="h2">Enquiries</h1>
          <p className="mt-2 text-muted">
            {enquiries.length === 0
              ? "No enquiries yet. They appear here as soon as someone fills in a form on the website."
              : `${fresh} waiting for a call back, ${enquiries.length} in total.`}
          </p>
        </div>
        {enquiries.length > 0 && (
          <a href="/admin/export" className="btn btn-line btn-small">
            Download as spreadsheet
          </a>
        )}
      </div>

      <ul className="mt-8 space-y-4">
        {enquiries.map((enquiry) => {
          const isNew = enquiry.status === "new";
          return (
            <li
              key={enquiry.id}
              className={`rounded-lg border bg-surface p-5 ${isNew ? "border-l-4 border-sash" : "border-line opacity-80"}`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h2 className="font-display text-2xl font-bold text-heading">
                  {enquiry.name}
                </h2>
                <p className="text-sm text-muted">
                  {kinds[enquiry.kind]},{" "}
                  {when.format(new Date(enquiry.createdAt))}
                </p>
              </div>
              <p className="mt-1 font-semibold">
                {[enquiry.course, enquiry.mode].filter(Boolean).join(", ") ||
                  "No course chosen"}
              </p>
              {enquiry.message && (
                <p className="mt-2 whitespace-pre-line text-body">
                  {enquiry.message}
                </p>
              )}
              {enquiry.details && (
                <details className="mt-3">
                  <summary className="cursor-pointer font-semibold text-link">
                    Full application
                  </summary>
                  <dl className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                    {enquiry.email && (
                      <div>
                        <dt className="text-sm text-muted">Email</dt>
                        <dd className="break-all">{enquiry.email}</dd>
                      </div>
                    )}
                    {Object.entries(enquiry.details).map(([label, value]) => (
                      <div key={label}>
                        <dt className="text-sm text-muted">{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </details>
              )}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <a
                  href={telLink(
                    digits(enquiry.phone).length === 10
                      ? `91${enquiry.phone}`
                      : enquiry.phone,
                  )}
                  className="btn btn-small btn-navy"
                >
                  Call {enquiry.phone}
                </a>
                <a
                  href={whatsappLink(
                    digits(enquiry.phone).length === 10
                      ? `91${enquiry.phone}`
                      : enquiry.phone,
                    `Hello ${enquiry.name}, this is Excel Academy. Thank you for your enquiry.`,
                  )}
                  className="btn btn-small btn-whatsapp"
                >
                  WhatsApp
                </a>
                <form action={setEnquiryStatus}>
                  <input type="hidden" name="id" value={enquiry.id} />
                  <input
                    type="hidden"
                    name="status"
                    value={isNew ? "contacted" : "new"}
                  />
                  <button type="submit" className="btn btn-small btn-line">
                    {isNew ? "Mark as contacted" : "Mark as not contacted"}
                  </button>
                </form>
                <form action={deleteEnquiry} className="ml-auto">
                  <input type="hidden" name="id" value={enquiry.id} />
                  <DeleteButton />
                </form>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
