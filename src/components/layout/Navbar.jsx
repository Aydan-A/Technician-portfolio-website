import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  // Temporarily hidden — restore this entry to bring the Projects tab back.
  // { label: "Projects", to: "/projects" },
  {
    label: "Services",
    // Not a page of its own: the label only opens the list below.
    section: "/services",
    children: [
      { label: "Repair", to: "/services/repair" },
      { label: "Panel Mods", to: "/services/panel-mods" },
      { label: "Installations", to: "/services/installations" },
    ],
  },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];
const themeOptions = ["dark", "light"];

/* The width at which the links fit on one row beside the wordmark. Below it
 * they collapse behind the toggle; keep this in step with the `max-width`
 * queries in styles/nav.css. */
const MENU_BREAKPOINT = "(min-width: 768px)";

/* How long the dropdown survives the pointer leaving it, so a cursor that
 * cuts a corner on the way down to the first item does not shut it. */
const HOVER_CLOSE_DELAY = 150;

/* A nav entry that is only a heading for its sub-pages: the label is a button
 * that opens the list, never a link. Hover opens it with a mouse on the full
 * bar; a click, tap or Enter opens it for everyone else. */
function NavDropdown({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const closeTimer = useRef(null);
  const focusFirstOnOpen = useRef(false);
  const menuId = `site-nav-${item.label.toLowerCase()}-menu`;
  const sectionActive =
    pathname === item.section || pathname.startsWith(`${item.section}/`);

  function cancelClose() {
    window.clearTimeout(closeTimer.current);
  }

  function close({ returnFocus = false } = {}) {
    cancelClose();
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return undefined;

    if (focusFirstOnOpen.current) {
      focusFirstOnOpen.current = false;
      listRef.current?.querySelector("a")?.focus();
    }

    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Hover is a mouse-on-the-full-bar affordance only. In the folded phone
  // panel the list opens inline, and hover there would shove the links about.
  function hoverAllowed(event) {
    return (
      event.pointerType === "mouse" &&
      window.matchMedia(MENU_BREAKPOINT).matches
    );
  }

  function onPointerEnter(event) {
    if (!hoverAllowed(event)) return;
    cancelClose();
    setOpen(true);
  }

  function onPointerLeave(event) {
    if (!hoverAllowed(event)) return;
    cancelClose();
    closeTimer.current = window.setTimeout(
      () => setOpen(false),
      HOVER_CLOSE_DELAY,
    );
  }

  function onKeyDown(event) {
    if (event.key === "Escape" && open) {
      // Close just this list; the phone panel's own Escape waits its turn.
      event.stopPropagation();
      close({ returnFocus: true });
    }
  }

  function onTriggerKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (open) {
        listRef.current?.querySelector("a")?.focus();
      } else {
        focusFirstOnOpen.current = true;
        setOpen(true);
      }
    }
  }

  // Tabbing past the last item closes the list. A null relatedTarget is a
  // click somewhere (Safari does not focus links on click) — the pointerdown
  // listener owns that case, so it is left alone here.
  function onBlur(event) {
    const next = event.relatedTarget;
    if (next && !rootRef.current?.contains(next)) close();
  }

  return (
    <div
      className={`site-nav-dropdown${open ? " is-open" : ""}`}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      ref={rootRef}
    >
      <button
        aria-controls={menuId}
        aria-expanded={open}
        className={`site-nav-link site-nav-trigger mech-focus${
          sectionActive ? " is-active" : ""
        }`}
        onClick={() => (open ? close() : setOpen(true))}
        onKeyDown={onTriggerKeyDown}
        ref={triggerRef}
        type="button"
      >
        {item.label}
        <svg
          aria-hidden
          className="site-nav-trigger-caret"
          fill="none"
          height="10"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 10 10"
          width="10"
        >
          <path d="M2 3.75l3 3 3-3" />
        </svg>
      </button>

      {/* The list's top padding is the hover bridge: it is part of the
        * dropdown's box, so crossing the visual gap never counts as leaving. */}
      <div className="site-nav-submenu" id={menuId}>
        <ul className="site-nav-submenu-panel" ref={listRef}>
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink
                className={({ isActive }) =>
                  `site-nav-sublink mech-focus ${isActive ? "is-active" : ""}`
                }
                to={child.to}
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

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
            {navItems.map((item) =>
              item.children ? (
                <NavDropdown item={item} key={item.label} pathname={pathname} />
              ) : (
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
              ),
            )}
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
