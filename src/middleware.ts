import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Skips Next.js internals, files with an extension (robots.txt, sitemap.xml, icon.svg, …) and the
  // root-level apple-icon route, which has no extension.
  matcher: "/((?!api|_next|_vercel|apple-icon|.*\\..*).*)",
};
