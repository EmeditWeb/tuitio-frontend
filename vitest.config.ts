import { fileURLToPath } from "node:url";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
    },
  },
  test: {
    environment: "node",
    env: { TZ: "UTC", LANG: "en_US.UTF-8" },
    // Playwright specs live in e2e/ and run through `pnpm test:e2e`.
    exclude: [...configDefaults.exclude, "e2e/**"],
  },
});
