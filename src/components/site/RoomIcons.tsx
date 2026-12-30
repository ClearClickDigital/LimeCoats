// Line icons for the "Best used for" boxes. Colour follows the text colour.
const paths = {
  "Living rooms": (
    <>
      <path d="M10 24v-7a4 4 0 0 1 4-4h20a4 4 0 0 1 4 4v7" />
      <path d="M6 26a4 4 0 0 1 8 0v4h20v-4a4 4 0 0 1 8 0v10H6z" />
      <path d="M10 36v4M38 36v4M24 13v17" />
    </>
  ),
  Bedrooms: (
    <>
      <path d="M6 40V10M6 34h36M42 40V26a5 5 0 0 0-5-5H20v13" />
      <circle cx="13" cy="26" r="4" />
      <path d="M32 6a6 6 0 1 0 8 8 7 7 0 0 1-8-8z" />
    </>
  ),
  Studios: (
    <>
      <path d="M8 8h32v22H8zM24 4v4M24 30v6M16 44l8-8 8 8" />
      <path d="M14 24c5-9 9 3 14-6 2-3 4-3 6-2" />
    </>
  ),
  "Feature walls": (
    <>
      <path d="M6 42h36M10 42V8h28v34" />
      <path d="M17 42V23a7 7 0 0 1 14 0v19" />
      <path d="M20 36h8M24 36v-6" />
    </>
  ),
};

export function RoomIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-olive-deep">
      {paths[name as keyof typeof paths] ?? paths["Feature walls"]}
    </svg>
  );
}
