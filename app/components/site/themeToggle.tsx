import { useLang } from "~/i18n";

// night (dark, default) and day (light, the flyer colours). The choice lives
// in localStorage (no cookie, nothing leaves the browser); a small script in
// <head> (root.tsx) applies it before the first paint, so nothing flashes.
// Which option looks active is pure CSS (the day: variant), so
// server and browser render the same markup.
export function setTheme(theme: "night" | "day") {
  const root = document.documentElement;
  if (theme === "day") root.dataset.theme = "day";
  else delete root.dataset.theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // private mode: the choice holds for this page only
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "day" ? "#F6F1E7" : "#15233A");
}

// two options side by side, in the last row of the footer next to the logo
export function ThemeChoice() {
  const de = useLang() === "de";
  // small and quiet: two icons, the active one a little stronger
  const option =
    "flex h-8 w-8 items-center justify-center rounded-full transition hover:text-heading";
  return (
    <div
      role="group"
      aria-label={de ? "Darstellung" : "Appearance"}
      className="inline-flex rounded-full border border-line/15 p-0.5"
    >
      <button
        type="button"
        onClick={() => setTheme("night")}
        aria-label={de ? "Dunkel" : "Dark"}
        title={de ? "Dunkel" : "Dark"}
        className={`${option} bg-line/10 text-heading day:bg-transparent day:text-ink-muted`}
      >
        {/* moon */}
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
      </button>
      <button
        type="button"
        onClick={() => setTheme("day")}
        aria-label={de ? "Hell" : "Light"}
        title={de ? "Hell" : "Light"}
        className={`${option} text-ink-muted day:bg-line/10 day:text-heading`}
      >
        {/* sun */}
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </button>
    </div>
  );
}
