import { useState } from "react";
import { normalizePlan } from "../../data/servicePlans.js";

const CONTACT_FORM_ID = "contact-form";

function scrollToForm() {
  const node = document.getElementById(CONTACT_FORM_ID);
  if (!node) {
    return;
  }
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  node.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  });
  // Land keyboard and screen-reader focus on the form without fighting the
  // smooth scroll that is already in flight.
  node.focus({ preventScroll: true });
}

/* The plan the booking form is filled in with. `selectPlan` is for card CTAs:
 * it pre-selects the plan, then brings the form to the reader. */
export function useServiceBooking(initialPlan) {
  const [plan, setPlan] = useState(() => normalizePlan(initialPlan));

  function selectPlan(next) {
    setPlan(normalizePlan(next));
    scrollToForm();
  }

  return { plan, setPlan, selectPlan };
}

/* The booking band that closes every Services page; each page passes in the
 * form for its own service. */
export default function ServiceBooking({
  children,
  eyebrow = "Book this plan",
  lede = "Your selection above is already filled in below — add the machine and what it is doing, and the request comes straight to me. Usually a reply within 48 hours.",
}) {
  return (
    <section
      className="w-full border-t border-line bg-surface focus:outline-none"
      id={CONTACT_FORM_ID}
      tabIndex={-1}
    >
      <div className="w-full px-5 py-16 sm:px-6 lg:px-10 lg:py-20 2xl:px-16">
        <div className="grid gap-10 xl:grid-cols-[0.85fr_1.15fr] xl:gap-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
              {eyebrow}
            </p>
            <h2 className="headline-sm mt-4 text-[1.6rem] text-ink sm:text-[2rem]">
              Confirm the details and send it over.
            </h2>
            <p className="mt-5 max-w-md font-sans text-sm leading-6 text-graphite sm:text-[15px] sm:leading-7">
              {lede}
            </p>
          </div>

          {children}
        </div>
      </div>
    </section>
  );
}
