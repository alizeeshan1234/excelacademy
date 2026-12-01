import { isAdmin } from "@/lib/auth";
import { read } from "@/lib/store";
import type { Enquiry } from "@/lib/types";

function cell(value: string | undefined) {
  let text = value ?? "";
  // Stop spreadsheet apps from treating a typed value as a formula.
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

/** Downloads every enquiry as a spreadsheet file. */
export async function GET() {
  if (!(await isAdmin())) return new Response("Sign in first", { status: 401 });
  const enquiries = await read<Enquiry[]>("enquiries", []);
  const rows = [
    [
      "Date",
      "Type",
      "Status",
      "Name",
      "Phone",
      "Email",
      "Course",
      "Mode",
      "Message",
      "Details",
    ],
    ...enquiries.map((e) => [
      e.createdAt,
      e.kind,
      e.status,
      e.name,
      e.phone,
      e.email,
      e.course,
      e.mode,
      e.message,
      e.details
        ? Object.entries(e.details)
            .map(([k, v]) => `${k}: ${v}`)
            .join("; ")
        : "",
    ]),
  ];
  const csv = "﻿" + rows.map((row) => row.map(cell).join(",")).join("\r\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        'attachment; filename="excel-academy-enquiries.csv"',
      "Cache-Control": "no-store",
    },
  });
}
