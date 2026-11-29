import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "hono-react-router-cf-template",
    compatibilityDate: "2026-11-29",
    compatibilityFlags: ["nodejs_compat", "global_fetch_strictly_public"],
    entrypoint: "./server/app.ts",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    env: {
      DB: bindings.d1({
        name: "hono-react-router-cf-template-db",
        id: "15748017-444e-41d1-99fd-d334bc921ba3",
      }),
      RATE_LIMITER: bindings.rateLimit({
        namespace: "1002",
        simple: {
          limit: 15,
          period: 10,
        },
      }),
    },
  },
});
