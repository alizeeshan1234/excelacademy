"use client";

import { useActionState } from "react";
import { sendRegistration, type FormState } from "@/app/actions";
import { WhatsAppIcon } from "./icons";

const initial: FormState = { status: "idle" };

const qualifications = [
  "10th or equivalent",
  "Intermediate, 12th or equivalent",
  "Graduation or equivalent",
  "Post graduation or equivalent",
];

export function RegistrationForm({
  courses,
  whatsappHref,
}: {
  courses: string[];
  whatsappHref: string;
}) {
  const [state, action, pending] = useActionState(sendRegistration, initial);

  if (state.status === "sent") {
    return (
      <div role="status" className="rounded-lg bg-chalk p-6 sm:p-10">
        <h2 className="h2">
          Application received
          {state.values?.name ? `, ${state.values.name}` : ""}.
        </h2>
        <p className="lede mt-4">
          We will call you to confirm your seat and tell you which documents to
          bring. You can also message us on WhatsApp now.
        </p>
        <a href={whatsappHref} className="btn btn-whatsapp mt-6">
          <WhatsAppIcon /> Message us on WhatsApp
        </a>
      </div>
    );
  }

  const values = state.values ?? {};
  const errors = state.errors ?? {};
  const chosen = (values.qualification ?? "").split(", ");

  const input = (
    name: string,
    label: string,
    options: {
      type?: string;
      autoComplete?: string;
      placeholder?: string;
      optional?: boolean;
      wide?: boolean;
    } = {},
  ) => (
    <div className={options.wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={`reg-${name}`} className="label">
        {label}{" "}
        {options.optional && (
          <span className="font-normal text-muted">(optional)</span>
        )}
      </label>
      <input
        id={`reg-${name}`}
        name={name}
        type={options.type ?? "text"}
        inputMode={options.type === "tel" ? "tel" : undefined}
        autoComplete={options.autoComplete}
        placeholder={options.placeholder}
        defaultValue={values[name]}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `reg-${name}-error` : undefined}
        className="field"
      />
      {errors[name] && (
        <p id={`reg-${name}-error`} className="field-error">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form action={action} noValidate>
      {/* Remounted after each attempt so every control shows the values the server sent back. */}
      <div key={JSON.stringify(values)} className="space-y-12">
        <div className="hidden" aria-hidden>
          <label>
            Website{" "}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
            />
          </label>
        </div>

        <fieldset>
          <legend className="h3">About you</legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {input("name", "Full name", { autoComplete: "name" })}
            <div>
              <label htmlFor="reg-gender" className="label">
                Gender
              </label>
              <select
                id="reg-gender"
                name="gender"
                className="field"
                defaultValue={values.gender ?? "Female"}
              >
                <option>Female</option>
                <option>Male</option>
              </select>
            </div>
            {input("fatherName", "Father's name")}
            {input("dob", "Date of birth", {
              type: "date",
              autoComplete: "bday",
            })}
            {input("phone", "Mobile number", {
              type: "tel",
              autoComplete: "tel",
            })}
            {input("email", "Email", { type: "email", autoComplete: "email" })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="h3">Your address</legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {input("address", "Postal address", {
              autoComplete: "street-address",
              optional: true,
              wide: true,
            })}
            {input("city", "City", { autoComplete: "address-level2" })}
            {input("state", "State", { autoComplete: "address-level1" })}
            {input("country", "Country", { autoComplete: "country-name" })}
            {input("pincode", "Pincode", { autoComplete: "postal-code" })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="h3">Your course</legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-course" className="label">
                Course you want to join
              </label>
              <select
                id="reg-course"
                name="course"
                className="field"
                defaultValue={values.course ?? ""}
                aria-invalid={Boolean(errors.course)}
              >
                <option value="">Choose a course</option>
                {courses.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
              {errors.course && <p className="field-error">{errors.course}</p>}
            </div>
            <div>
              <label htmlFor="reg-mode" className="label">
                How you want to study
              </label>
              <select
                id="reg-mode"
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
          </div>

          <div className="mt-6">
            <p className="label" id="reg-qualification-label">
              Educational qualification
            </p>
            <div
              role="group"
              aria-labelledby="reg-qualification-label"
              className="grid gap-2 sm:grid-cols-2"
            >
              {qualifications.map((qualification) => (
                <label
                  key={qualification}
                  className="flex min-h-12 items-center gap-3 rounded-md border border-line px-3.5"
                >
                  <input
                    type="checkbox"
                    name="qualification"
                    value={qualification}
                    defaultChecked={chosen.includes(qualification)}
                    className="size-5 accent-[#1f3fa6]"
                  />
                  {qualification}
                </label>
              ))}
            </div>
            {errors.qualification && (
              <p className="field-error">{errors.qualification}</p>
            )}
          </div>
        </fieldset>

        <div>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="declaration"
              value="yes"
              defaultChecked={Boolean(values.declaration)}
              className="mt-1 size-5 accent-[#1f3fa6]"
            />
            <span>
              I declare that the information given above is true, and I promise
              to abide by the rules and discipline of the institute.
            </span>
          </label>
          {errors.declaration && (
            <p className="field-error">{errors.declaration}</p>
          )}

          {(state.message || Object.keys(errors).length > 0) && (
            <p
              role="alert"
              className="mt-5 rounded-md bg-[#fdecee] px-4 py-3 font-medium text-sash"
            >
              {state.message ??
                "Some answers are missing. Check the fields marked in red."}
            </p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="btn btn-primary mt-6 w-full disabled:opacity-60 sm:w-auto"
          >
            {pending ? "Sending…" : "Send application"}
          </button>
        </div>
      </div>
    </form>
  );
}
