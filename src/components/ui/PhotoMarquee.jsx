import ImagePlaceholder from "./ImagePlaceholder.jsx";

/* Continuous right-to-left photo strip, built like BrandMarquee: the track
 * holds the list twice and translating -50% lands on a frame identical to the
 * start, so the loop is seamless. Unlike the brand strip it keeps moving under
 * the pointer. Photos without a `src` render as placeholder plates. Styling
 * hooks live in styles/photo-marquee.css. */
export default function PhotoMarquee({ label, photos }) {
  const loop = [...photos, ...photos];

  return (
    <div>
      <p className="text-center font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
        {label}
      </p>

      <div
        aria-label={label}
        className="photo-marquee mt-6"
        role="group"
        style={{ "--marquee-duration": `${photos.length * 6}s` }}
      >
        <ul className="photo-marquee-track">
          {loop.map((photo, index) => {
            const copy = index >= photos.length;
            return (
              <li
                aria-hidden={copy ? "true" : undefined}
                className="photo-marquee-tile"
                key={index}
              >
                {photo.src ? (
                  <img
                    alt={copy ? "" : photo.alt}
                    className="photo-marquee-img"
                    draggable={false}
                    loading="lazy"
                    src={photo.src}
                  />
                ) : (
                  <ImagePlaceholder className="aspect-[4/3] w-full" />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
