/* Stand-in plate for a photo that has not been added yet: a dashed frame with
 * an image glyph, sized by whatever box it is dropped into. */
export default function ImagePlaceholder({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center rounded-xl border border-dashed border-rule bg-shell text-muted ${className}`}
    >
      <svg
        fill="none"
        height="40"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.4"
        viewBox="0 0 24 24"
        width="40"
      >
        <rect height="16" rx="2" width="18" x="3" y="4" />
        <circle cx="8.5" cy="9.5" r="1.5" />
        <path d="m21 16-5-5-9 9" />
      </svg>
    </div>
  );
}
