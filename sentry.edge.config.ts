// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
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
