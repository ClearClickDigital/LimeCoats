"use client";

import { useEffect } from "react";

import { CornerButton } from "@/components/site/CornerButton";

/**
 * Next.js equivalent of the ErrorComponent in the original
 * src/routes/__root.tsx (and the HTML error response produced by the old
 * src/server.ts + src/start.ts middleware).
 *
 * `reset()` re-renders the failed route segment; the original also called
 * router.invalidate(), which has no counterpart in the App Router.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn&apos;t load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <CornerButton onClick={() => reset()}>Try again</CornerButton>
          <CornerButton href="/">Go home</CornerButton>
        </div>
      </div>
    </div>
  );
}
