import type { Instrumentation } from "next";

import { describeError } from "@/lib/error-report";

/**
 * Server-side error logging — the Next.js counterpart of the console logging
 * done by the original src/server.ts and src/start.ts middleware.
 *
 * Next.js calls onRequestError whenever the server catches an error while
 * rendering a route, running a Server Action/Route Handler, or running proxy.
 * describeError keeps the message, stack and full cause chain (as the old
 * error-capture helper did for h3's swallowed 500 responses).
 */
export const onRequestError: Instrumentation.onRequestError = async (error, request, context) => {
  console.error(
    `[limecoats] ${context.routeType} error on ${request.method} ${request.path} ` +
      `(route: ${context.routePath})\n${describeError(error)}`,
  );
};
