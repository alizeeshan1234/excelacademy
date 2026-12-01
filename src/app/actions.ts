"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { allow } from "@/lib/auth";
import { update } from "@/lib/store";
import type { Enquiry } from "@/lib/types";

export type FormState = {
  status: "idle" | "sent" | "error";
  message?: string;
  errors?: Record<string, string>;
  values?: Record<string, string>;
};

function text(form: FormData, key: string, max = 300) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function validPhone(phone: string) {
  const count = phone.replace(/[^\d]/g, "").length;
  return count >= 10 && count <= 13;
}

async function tooMany() {
  const ip =
    (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  return !allow(`form:${ip}`, 6, 10 * 60 * 1000);
}

async function save(enquiry: Omit<Enquiry, "id" | "status" | "createdAt">) {
  await update<Enquiry[]>("enquiries", [], (all) => [
    {
      ...enquiry,
      id: randomUUID(),
      status: "new",
      createdAt: new Date().toISOString(),
    },
    ...all,
  ]);
}

const TRY_AGAIN = "We could not save that. Please try again, or call us.";
const SLOW_DOWN =
  "Too many messages from this device. Please wait a few minutes, or call us.";

export async function sendEnquiry(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  // Hidden field that people never see. Anything in it means a bot filled the form.
  if (text(form, "website")) return { status: "sent" };

  const values = {
    name: text(form, "name", 80),
    phone: text(form, "phone", 20),
    course: text(form, "course", 120),
    mode: text(form, "mode", 20),
    message: text(form, "message", 1000),
    kind: text(form, "kind", 20),
  };
  const errors: Record<string, string> = {};
  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!validPhone(values.phone))
    errors.phone = "Enter a mobile number with 10 digits.";
  if (Object.keys(errors).length) return { status: "error", errors, values };
  if (await tooMany()) return { status: "error", message: SLOW_DOWN, values };

  try {
    await save({
      kind: values.kind === "workshop" ? "workshop" : "enquiry",
      name: values.name,
      phone: values.phone,
      course: values.course || undefined,
      mode: values.mode || undefined,
      message: values.message || undefined,
    });
  } catch {
    return { status: "error", message: TRY_AGAIN, values };
  }
  return {
    status: "sent",
    values: { name: values.name, course: values.course },
  };
}

const REGISTRATION_FIELDS: {
  key: string;
  label: string;
  required?: boolean;
  max?: number;
}[] = [
  { key: "gender", label: "Gender", required: true },
  { key: "fatherName", label: "Father's name", required: true },
  { key: "dob", label: "Date of birth", required: true },
  { key: "address", label: "Postal address", max: 400 },
  { key: "city", label: "City", required: true },
  { key: "state", label: "State", required: true },
  { key: "country", label: "Country", required: true },
  { key: "pincode", label: "Pincode", required: true },
];

export async function sendRegistration(
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  if (text(form, "website")) return { status: "sent" };

  const values: Record<string, string> = {
    name: text(form, "name", 80),
    phone: text(form, "phone", 20),
    email: text(form, "email", 120),
    course: text(form, "course", 120),
    mode: text(form, "mode", 20),
    qualification: form
      .getAll("qualification")
      .filter((v): v is string => typeof v === "string")
      .join(", ")
      .slice(0, 200),
    declaration: text(form, "declaration", 5),
  };
  for (const field of REGISTRATION_FIELDS)
    values[field.key] = text(form, field.key, field.max ?? 120);

  const errors: Record<string, string> = {};
  if (values.name.length < 2) errors.name = "Enter your name.";
  if (!validPhone(values.phone))
    errors.phone = "Enter a mobile number with 10 digits.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = "Enter your email address.";
  if (!values.course) errors.course = "Choose a course.";
  if (!values.qualification)
    errors.qualification = "Choose your qualification.";
  for (const field of REGISTRATION_FIELDS) {
    if (field.required && !values[field.key])
      errors[field.key] = `Enter ${field.label.toLowerCase()}.`;
  }
  if (!values.declaration) errors.declaration = "Tick the box to confirm.";
  if (Object.keys(errors).length) return { status: "error", errors, values };
  if (await tooMany()) return { status: "error", message: SLOW_DOWN, values };

  const details: Record<string, string> = {
    "Educational qualification": values.qualification,
  };
  for (const field of REGISTRATION_FIELDS)
    if (values[field.key]) details[field.label] = values[field.key];

  try {
    await save({
      kind: "registration",
      name: values.name,
      phone: values.phone,
      email: values.email,
      course: values.course,
      mode: values.mode || undefined,
      details,
    });
  } catch {
    return { status: "error", message: TRY_AGAIN, values };
  }
  return {
    status: "sent",
    values: { name: values.name, course: values.course },
  };
}
