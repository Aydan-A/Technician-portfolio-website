import PanelModsForm from "../../components/contact/PanelModsForm.jsx";
import ServiceSubpage from "../../components/services/ServiceSubpage.jsx";
import ImagePlaceholder from "../../components/ui/ImagePlaceholder.jsx";
import PhotoMarquee from "../../components/ui/PhotoMarquee.jsx";

// Drop in an imported image (e.g. `import panelPhoto from
// "../../assets/images/projects/…webp"`) to replace the placeholder plate.
const PANEL_PHOTO = null;
const PANEL_PHOTO_ALT = "Espresso machine with custom-wrapped side panels";

// Photos for the moving strip, in order. Set `src` to an imported image and describe it in
// `alt`; any entry left at `src: null` shows as a placeholder plate. Add or
// remove entries freely.
const GALLERY = [
  { src: null, alt: "" },
  { src: null, alt: "" },
  { src: null, alt: "" },
  { src: null, alt: "" },
  { src: null, alt: "" },
];

// Same numbered cell grid as the Repair page's commercial "Scope of work".
const PROCESS_STEPS = [
  {
    number: "01",
    title: "Send your project details",
    body: "Reach out through the contact form below with your machine model, panel goals, and any reference ideas.",
  },
  {
    number: "02",
    title: "Confirm scope & prep instructions",
    body: "Once we agree on the design and quote, we send step-by-step instructions on how to remove your panels (if shipping is required) and pack them safely.",
  },
  {
    number: "03",
    title: "Ship with a prepaid label",
    body: "We provide a prepaid shipping label (UPS, Canada Post, FedEx, or equivalent) for easy transit to the bench.",
  },
  {
    number: "04",
    title: "Custom work & protected return",
    body: "Once the wrap and finishing work are complete, we securely package your panels and ship them back to your address.",
  },
  {
    number: "05",
    title: "Turnaround time",
    body: "The overall process typically takes up to 10 days.",
  },
];

function PhotoPlate() {
  return PANEL_PHOTO ? (
    <img
      alt={PANEL_PHOTO_ALT}
      className="aspect-[4/3] w-full rounded-xl border border-line object-cover"
      src={PANEL_PHOTO}
    />
  ) : (
    <ImagePlaceholder className="aspect-[4/3] w-full" />
  );
}

export default function PanelModsPage() {
  return (
    <ServiceSubpage
      form={<PanelModsForm />}
      intro="Panel modifications for espresso machines. Send the machine model and the change you want, and I'll confirm fit and quote before booking."
      lede="Describe the change and attach a reference if you have one. Usually a reply within 48 hours."
      section="Panel Mods"
      title="Panel mods."
    >
      {/* Plate on the left half, copy on the right; stacked on phones. */}
      <div className="mx-auto mt-12 grid max-w-6xl items-center gap-8 lg:mt-16 lg:grid-cols-2 lg:gap-14">
        <PhotoPlate />

        <div className="flex max-w-[68ch] flex-col gap-5 font-sans text-base leading-7 text-graphite sm:text-[17px] sm:leading-8">
          <p>
            A good panel mod should do more than stand out on day one. Projects
            can range from a clean, solid vinyl wrap to a wrap combined with
            custom illustration or sketch-style artwork, with a focus on
            stylized graphics rather than realism. Every layout is mapped to
            your machine&rsquo;s proportions and panel geometry ahead of time so
            the final result looks intentional from every angle.
          </p>
          <p>
            All work is built around longevity, using proven, heat-tolerant
            materials, thorough surface preparation, and protective finishing
            made to handle daily operation without lifting, fading, or rough
            edges.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl lg:mt-20">
        <PhotoMarquee label="Panel mod work" photos={GALLERY} />
      </div>

      {/* One row of five from lg; two columns at md with the last step
        * spanning both, so the hairline grid never shows an empty cell. */}
      <div className="mx-auto mt-16 max-w-6xl lg:mt-20">
        <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          How the process works
        </h2>
        <ol className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, index) => (
            <li
              className={`scope-cell ${
                index === PROCESS_STEPS.length - 1
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
              }`}
              key={step.number}
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted">
                {step.number}
              </span>
              <h3 className="headline-sm mt-3 text-[1.1rem] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-6 text-graphite">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </ServiceSubpage>
  );
}
