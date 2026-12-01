import { defaultSettings } from "@/content/seed";
import { isAdmin } from "@/lib/auth";
import { read } from "@/lib/store";
import type { Settings } from "@/lib/types";
import { saveSettings } from "../actions";

export default async function AdminSettingsPage() {
  if (!(await isAdmin())) return null;
  const settings = {
    ...defaultSettings,
    ...(await read<Partial<Settings>>("settings", {})),
  };

  const field = (
    name: keyof Settings,
    label: string,
    hint?: string,
    type = "text",
  ) => (
    <div>
      <label htmlFor={`setting-${name}`} className="label">
        {label}
      </label>
      <input
        id={`setting-${name}`}
        name={name}
        type={type}
        defaultValue={settings[name]}
        className="field"
      />
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );

  return (
    <>
      <h1 className="h2">Settings</h1>
      <form
        action={saveSettings}
        className="mt-8 space-y-10 rounded-lg border border-line bg-surface p-6"
      >
        <fieldset>
          <legend className="h3">Announcement</legend>
          <div className="mt-5 grid gap-5">
            {field(
              "announcement",
              "Message at the top of every page",
              "For example: Admissions are open for the January batch. Leave empty to hide it.",
            )}
            {field(
              "announcementLink",
              "Where the message leads",
              "A page on this site such as /register, or a full https:// link.",
            )}
          </div>
        </fieldset>

        <fieldset>
          <legend className="h3">Contact details</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {field(
              "phone",
              "Phone number",
              "With country code, for example +91 98850 96365.",
              "tel",
            )}
            {field(
              "whatsapp",
              "WhatsApp number",
              "The number people message from the website.",
              "tel",
            )}
            {field("email", "Email address", undefined, "email")}
          </div>
        </fieldset>

        <fieldset>
          <legend className="h3">Links</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {field(
              "googleReviewUrl",
              "Google reviews link",
              "Your Google Business page, starting with https://",
              "url",
            )}
            {field(
              "justdialUrl",
              "Justdial page link",
              "Your Justdial listing, starting with https://",
              "url",
            )}
            {field("instagram", "Instagram", undefined, "url")}
            {field("facebook", "Facebook", undefined, "url")}
            {field("youtube", "YouTube", undefined, "url")}
          </div>
        </fieldset>

        <button type="submit" className="btn btn-primary">
          Save settings
        </button>
      </form>
    </>
  );
}
