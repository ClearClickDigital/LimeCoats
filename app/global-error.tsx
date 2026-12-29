"use client";

import Link from "next/link";

// Inline styles and markup ported from the original src/lib/error-page.ts
// (renderErrorPage), which server.ts / start.ts returned whenever rendering
// failed catastrophically. global-error.tsx replaces the root layout when the
// root layout itself throws, so it must render its own <html> and <body> and
// cannot rely on app/globals.css being available.
const css = `
  body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
  .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
  h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
  p { color: #4b5563; margin: 0 0 1.5rem; }
  .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
  a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
  .primary { background: #111; color: #fff; }
  .secondary { background: #fff; color: #111; border-color: #d1d5db; }
`;

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        <style>{css}</style>
        <div className="card">
          <h1>This page didn&apos;t load</h1>
          <p>Something went wrong on our end. You can try refreshing or head back home.</p>
          <div className="actions">
            <button type="button" className="primary" onClick={() => reset()}>
              Try again
            </button>
            <Link className="secondary" href="/">
              Go home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
