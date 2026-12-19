import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    // Builda o projeto e sobe o servidor antes dos testes; derruba no fim.
    globalSetup: ["tests/global-setup.ts"],
    testTimeout: 15_000,
  },
});
