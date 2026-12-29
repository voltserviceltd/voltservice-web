import type { NextConfig } from "next";
import { legacyRedirects } from "./src/lib/router/legacy-redirects";

// `npm run build:static` writes plain files to out/ for Firebase Hosting; the
// default build is the server Cloud Run runs. Both stay until the move in
// doc/static-hosting-plan.md is finished.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = isStaticExport
  ? {
      output: "export",
      outputFileTracingRoot: __dirname,
      // Nothing resizes images at request time, so src/assets holds them ready-sized.
      images: { unoptimized: true },
    }
  : {
      output: "standalone",
      outputFileTracingRoot: __dirname,
      async redirects() {
        return legacyRedirects.map((redirect) => ({ ...redirect, permanent: true }));
      },
    };

export default nextConfig;
