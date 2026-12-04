import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, `./src`),
    },
  },
  test: {
    environment: `node`,
    env: {
      ENVIRONMENT: `test`,
      DATABASE_URL: `postgresql://postgres:postgres@localhost:5432/postgres`,
      PORT: `3000`,
      HOST: `localhost`,
    },
  },
});
