import { defineConfig } from "cf/config";
import * as entrypoint from "./app/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "learn",
    compatibilityDate: "2026-10-30",
    entrypoint,
  },
});
