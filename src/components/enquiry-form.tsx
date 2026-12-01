"use client";

import { useActionState } from "react";
import { sendEnquiry, type FormState } from "@/app/actions";
import { WhatsAppIcon } from "./icons";

type Props = {
  courses: string[];
  whatsappHref: string;
  /** Preselects a course, used on course pages. */
  course?: string;
  kind?: "enquiry" | "workshop";
};

const initial: FormState = { status: "idle" };

export function EnquiryForm({
  courses,
  whatsappHref,
  course,
  kind = "enquiry",
}: Props) {
  const [state, action, pending] = useActionState(sendEnquiry, initial);

  if (state.status === "sent") {
    return (
      <div
        role="status"
        className="rounded-[1.4rem] bg-surface p-6 text-body sm:p-8"
      >
        <h3 className="h3">
          Thank you{state.values?.name ? `, ${state.values.name}` : ""}.
        </h3>
        <p className="mt-3 text-muted">
          We have your enquiry and will call you back. For a faster answer,
          message us on WhatsApp now.
        </p>
        <a href={whatsappHref} className="btn btn-whatsapp mt-6">
          <WhatsAppIcon /> Message us on WhatsApp
        </a>
      </div>
    );
  }

  const values = state.values ?? {};
  const errors = state.errors ?? {};
  const workshop = kind === "workshop";

  return (
    <form
      action={action}
      className="rounded-[1.4rem] bg-surface p-6 text-body sm:p-8"
      noValidate
    >
      <input type="hidden" name="kind" value={kind} />
      {/* Left empty by people; bots fill it in. */}
      <div className="hidden" aria-hidden>
        <label>
          Website{" "}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {/* Remounted after each attempt so every control shows the values the server sent back. */}
      <div key={JSON.stringify(values)} className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="label">
            {workshop ? "Your name" : "Name"}
          </label>
          <input
            id="enquiry-name"
            name="name"
            className="field"
            autoComplete="name"
            defaultValue={values.name}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            required
          />
          {errors.name && (
            <p id="enquiry-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="enquiry-phone" className="label">
            Mobile number
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            className="field"
            autoComplete="tel"
            defaultValue={values.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "enquiry-phone-error" : undefined}
            required
          />
          {errors.phone && (
            <p id="enquiry-phone-error" className="field-error">
              {errors.phone}
            </p>
          )}
        </div>

        {workshop ? (
          <div className="sm:col-span-2">
            <label htmlFor="enquiry-course" className="label">
              School name
            </label>
            <input
              id="enquiry-course"
              name="course"
              className="field"
              defaultValue={values.course}
            />
          </div>
        ) : (
          <>
            <div>
              <label htmlFor="enquiry-course" className="label">
                Course you are interested in
              </label>
              <select
                id="enquiry-course"
                name="course"
                className="field"
                defaultValue={values.course ?? course ?? ""}
              >
                <option value="">Not sure yet</option>
                {courses.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="enquiry-mode" className="label">
                How you want to study
              </label>
              <select
                id="enquiry-mode"
                name="mode"
                className="field"
                defaultValue={values.mode ?? ""}
              >
                <option value="">Not sure yet</option>
                <option>Regular</option>
                <option>Weekend</option>
                <option>Online</option>
              </select>
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="enquiry-message" className="label">
            {workshop ? "What your teachers need" : "Your question"}{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={3}
            className="field"
            defaultValue={values.message}
          />
        </div>
      </div>

      {state.message && (
        <p
          role="alert"
          className="mt-5 rounded-md bg-[#fdecee] px-4 py-3 font-medium text-sash"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn btn-primary mt-6 w-full disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      <p className="mt-3 text-sm text-muted">
        We use your number only to call you back about this enquiry.
      </p>
    </form>
  );
}
