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
  const option = "rounded-full px-4 py-2 text-sm font-semibold transition";
  return (
    <div
      role="group"
      aria-label={de ? "Darstellung" : "Appearance"}
      className="inline-flex rounded-full border border-line/20 p-1"
    >
      <button
        type="button"
        onClick={() => setTheme("night")}
        className={`${option} bg-heading text-page day:bg-transparent day:text-heading`}
      >
        {de ? "Dunkel" : "Dark"}
      </button>
      <button
        type="button"
        onClick={() => setTheme("day")}
        className={`${option} text-heading day:bg-heading day:text-page`}
      >
        {de ? "Hell" : "Light"}
      </button>
    </div>
  );
}
