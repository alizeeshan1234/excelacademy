"use client";

/**
 * Switches between the light and dark themes and remembers the choice on
 * this device. The current theme lives on <html data-theme>, set before first
 * paint by the inline script in the root layout, so nothing flashes on load.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.classList.add("theme-fade");
    root.dataset.theme = next;
    window.setTimeout(() => root.classList.remove("theme-fade"), 500);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing: the choice simply lasts for this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={`theme-toggle flex size-11 shrink-0 items-center justify-center rounded-full border border-line text-heading hover:bg-chalk ${className}`}
    >
      <svg
        className="moon size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
      <svg
        className="sun size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
      <span className="sr-only">Switch between light and dark mode</span>
    </button>
  );
}
