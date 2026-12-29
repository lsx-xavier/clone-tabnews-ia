import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: ["./test/global-setup.ts"],
    setupFiles: ["./test/load-development-env.ts"],
    testTimeout: 20_000,
    teardownTimeout: 15_000,
    expect: {
      requireAssertions: true,
    },
  },
});
