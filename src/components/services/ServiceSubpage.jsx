import ServiceBooking from "./ServiceBooking.jsx";

/* Shared frame for Panel Mods and Installations: the Services metadata line
 * and centred headline, any page-specific content (`children`), then the
 * booking band with the page's own form. */
export default function ServiceSubpage({
  children,
  form,
  intro,
  lede,
  section,
  title,
}) {
  return (
    <main className="bg-page text-ink">
      <section className="w-full px-5 pb-16 pt-10 sm:px-6 lg:px-10 lg:pb-20 lg:pt-14 2xl:px-16">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
          <span>Services · {section}</span>
          <span className="hidden h-px flex-1 bg-line sm:block" />
          <span>Toronto, ON</span>
        </div>

        <header className="mx-auto max-w-4xl pt-10 text-center lg:pt-14">
          <h1 className="headline text-[2.6rem] text-ink sm:text-[3.4rem] lg:text-[4rem]">
            {title}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl font-sans text-base leading-7 text-graphite sm:text-lg sm:leading-8">
            {intro}
          </p>
        </header>

        {children}
      </section>

      <ServiceBooking eyebrow="Send a request" lede={lede}>
        {form}
      </ServiceBooking>
    </main>
  );
}
