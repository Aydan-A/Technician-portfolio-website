import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  // Temporarily hidden — restore this entry to bring the Projects tab back.
  // { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];
const themeOptions = ["dark", "light"];

/* The width at which the links fit on one row beside the wordmark. Below it
 * they collapse behind the toggle; keep this in step with the `max-width`
 * queries in styles/nav.css. */
const MENU_BREAKPOINT = "(min-width: 768px)";

/* Flat instrument bar: the hero's dock tone, one hairline, an amber key on the
 * active route. Styling hooks live in styles/nav.css.
 *
 * Under 768px the five links plus the theme switch used to wrap onto three
 * stacked rows, so roughly 300px of every phone screen was nav before the page
 * even started. They fold into a toggle instead; from 768px up nothing about
 * the bar changes. */
export default function Navbar({ theme, onThemeChange }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  // Following a link should not leave the panel hanging open over the new page.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    // Widening past the breakpoint reveals the full bar, so a still-open panel
    // would render as a duplicate set of links.
    const desktop = window.matchMedia(MENU_BREAKPOINT);
    const onDesktop = (event) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <header className="site-nav">
      <div className="site-nav-bar mx-auto max-w-[88rem] px-5 py-3 sm:px-6 lg:px-10">
        <div className="site-nav-head">
          <Link className="flex items-center gap-3" to="/">
            <span aria-hidden className="site-nav-mark mech-data">
              VT
            </span>
            <span className="wordmark text-[17px] text-ink">Vagif Tech</span>
          </Link>

          <button
            aria-controls="site-nav-menu"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="site-nav-toggle mech-focus"
            onClick={() => setOpen((wasOpen) => !wasOpen)}
            type="button"
          >
            <svg
              aria-hidden
              fill="none"
              height="16"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.5"
              viewBox="0 0 16 16"
              width="16"
            >
              {open ? (
                <>
                  <path d="M3.5 3.5l9 9" />
                  <path d="M12.5 3.5l-9 9" />
                </>
              ) : (
                <>
                  <path d="M2.5 4.5h11" />
                  <path d="M2.5 8h11" />
                  <path d="M2.5 11.5h11" />
                </>
              )}
            </svg>
          </button>
        </div>

        <div
          className={`site-nav-menu${open ? " is-open" : ""}`}
          id="site-nav-menu"
        >
          {/* The links carry their own pill padding, so the flex gap only has to
            * keep the pills from touching — the old 1.5rem gap on top of that
            * padding left them reading as five separate islands. */}
          <nav className="site-nav-links font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
            {navItems.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `site-nav-link mech-focus ${isActive ? "is-active" : ""}`
                }
                end={item.to === "/"}
                key={item.label}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div aria-label="Theme" className="theme-switch" role="group">
            {themeOptions.map((option) => {
              const active = theme === option;
              return (
                <button
                  aria-pressed={active}
                  className={`theme-switch-option ${active ? "is-active" : ""}`}
                  key={option}
                  onClick={() => onThemeChange(option)}
                  type="button"
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
