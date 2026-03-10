import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Timeout generoso para requests HTTP a API externa
    testTimeout: 15_000,

    // Ejecutar tests de forma secuencial para evitar rate limiting
    sequence: {
      concurrent: false,
    },

    // Incluir archivos de test
    include: ["tests/**/*.test.ts"],
  },
});
