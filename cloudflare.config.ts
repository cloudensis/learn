import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "learn",
    entrypoint,
    compatibilityDate: "2026-12-10",
    assets: {
      htmlHandling: "drop-trailing-slash",
    },
    domains: [
      "learn.cloudensis.com",
      // Preview は pr-<number>.preview.learn.cloudensis.com で公開する。
      { hostname: "preview.learn.cloudensis.com", production: false, previews: true },
    ],
    workersDev: false,
    previewUrls: false,
    env: {
      // namespace は、同じアカウントのほかの Worker と重複させない。period は 10 か 60 のみ。
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1006",
        simple: { limit: 60, period: 60 },
      }),
    },
    observability: {
      enabled: true,
    },
  },
});
