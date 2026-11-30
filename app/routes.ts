import type { RouteConfig } from "@react-router/dev/routes";
import { flatRoutes } from "@react-router/fs-routes";

// same file-based routes as with Remix (app/routes/*)
// the website business is closed (2026-11-30): its pages and the guide stay in
// the repo but are no routes any more; root.tsx answers 410 for them
export default flatRoutes({
  ignoredRouteFiles: ["**/.*", "**/*websites*", "ratgeber.*"],
}) satisfies RouteConfig;
