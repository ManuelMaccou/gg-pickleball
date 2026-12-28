// This file configures the initialization of Sentry on the server.
// The config you add here will be used whenever the server handles a request.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "https://2a7688b51e3eadb8b6ee8dfbd8ff4cd9@o4509414028738560.ingest.us.sentry.io/4509414029787136",
  environment: process.env.ENV,

  // Trace 10% of requests. Errors are always reported, whatever this is set to.
  tracesSampleRate: 0.1,

  // Setting this option to true will print useful information to the console while you're setting up Sentry.
  debug: false,
});
