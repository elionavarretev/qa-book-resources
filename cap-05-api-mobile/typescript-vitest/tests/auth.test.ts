/**
 * Tests de autenticacion para Reqres API.
 *
 * Cubre:
 * - POST /login  (credenciales validas e invalidas)
 * - POST /register (registro exitoso y fallido)
 *
 * Nota: Reqres solo acepta usuarios predefinidos.
 * El usuario valido es eve.holt@reqres.in.
 */

import { describe, it, expect } from "vitest";
import apiClient from "../src/api-client";
import type {
  LoginResponse,
  RegisterResponse,
  ErrorResponse,
} from "../src/types";

// ---------------------------------------------------------------------------
// Login - Casos exitosos
// ---------------------------------------------------------------------------

describe("POST /login - Casos exitosos", () => {
  it("retorna un token con credenciales validas", async () => {
    const payload = {
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    };

    const { status, data } = await apiClient.post<LoginResponse>("/login", payload);

    expect(status).toBe(200);
    expect(data.token).toBeDefined();
    expect(typeof data.token).toBe("string");
    expect(data.token.length).toBeGreaterThan(0);
  });

  it("el token no esta vacio", async () => {
    const payload = {
      email: "eve.holt@reqres.in",
      password: "cityslicka",
    };

    const { data } = await apiClient.post<LoginResponse>("/login", payload);

    expect(data.token.trim()).not.toBe("");
  });
});

// ---------------------------------------------------------------------------
// Login - Casos de error
// ---------------------------------------------------------------------------

describe("POST /login - Casos de error", () => {
  it("retorna 400 cuando falta el password", async () => {
    const payload = { email: "eve.holt@reqres.in" };

    const { status, data } = await apiClient.post<ErrorResponse>("/login", payload);

    expect(status).toBe(400);
    expect(data.error).toBe("Missing password");
  });

  it("retorna 400 cuando falta el email", async () => {
    const payload = { password: "cityslicka" };

    const { status, data } = await apiClient.post<ErrorResponse>("/login", payload);

    expect(status).toBe(400);
    expect(data.error).toBe("Missing email or username");
  });

  it("retorna 400 con body vacio", async () => {
    const { status, data } = await apiClient.post<ErrorResponse>("/login", {});

    expect(status).toBe(400);
    expect(data.error).toBeDefined();
  });

  it.each([
    {
      scenario: "sin password",
      payload: { email: "eve.holt@reqres.in" },
      expectedError: "Missing password",
    },
    {
      scenario: "sin email",
      payload: { password: "cityslicka" },
      expectedError: "Missing email or username",
    },
  ])("retorna error correcto $scenario", async ({ payload, expectedError }) => {
    const { status, data } = await apiClient.post<ErrorResponse>("/login", payload);

    expect(status).toBe(400);
    expect(data.error).toBe(expectedError);
  });

  it("retorna error para usuario no definido en Reqres", async () => {
    const payload = {
      email: "unknown@example.com",
      password: "secret123",
    };

    const { status, data } = await apiClient.post<ErrorResponse>("/login", payload);

    expect(status).toBe(400);
    expect(data.error).toBe("user not found");
  });
});

// ---------------------------------------------------------------------------
// Register - Casos exitosos
// ---------------------------------------------------------------------------

describe("POST /register - Casos exitosos", () => {
  it("retorna id y token con datos validos", async () => {
    const payload = {
      email: "eve.holt@reqres.in",
      password: "pistol",
    };

    const { status, data } = await apiClient.post<RegisterResponse>("/register", payload);

    expect(status).toBe(200);
    expect(data.id).toBeDefined();
    expect(data.token).toBeDefined();
    expect(typeof data.id).toBe("number");
    expect(typeof data.token).toBe("string");
  });

  it("retorna un ID positivo", async () => {
    const payload = {
      email: "eve.holt@reqres.in",
      password: "pistol",
    };

    const { data } = await apiClient.post<RegisterResponse>("/register", payload);

    expect(data.id).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// Register - Casos de error
// ---------------------------------------------------------------------------

describe("POST /register - Casos de error", () => {
  it("retorna 400 cuando falta el password", async () => {
    const payload = { email: "eve.holt@reqres.in" };

    const { status, data } = await apiClient.post<ErrorResponse>("/register", payload);

    expect(status).toBe(400);
    expect(data.error).toBe("Missing password");
  });

  it("retorna 400 cuando falta el email", async () => {
    const payload = { password: "pistol" };

    const { status, data } = await apiClient.post<ErrorResponse>("/register", payload);

    expect(status).toBe(400);
    expect(data.error).toBe("Missing email or username");
  });

  it("retorna 400 con body vacio", async () => {
    const { status, data } = await apiClient.post<ErrorResponse>("/register", {});

    expect(status).toBe(400);
    expect(data.error).toBeDefined();
  });

  it("retorna error para usuario no definido en Reqres", async () => {
    const payload = {
      email: "newuser@example.com",
      password: "secret123",
    };

    const { status, data } = await apiClient.post<ErrorResponse>("/register", payload);

    expect(status).toBe(400);
    expect(data.error).toContain("defined");
  });

  it.each([
    {
      scenario: "sin password",
      payload: { email: "eve.holt@reqres.in" },
      expectedError: "Missing password",
    },
    {
      scenario: "sin email",
      payload: { password: "pistol" },
      expectedError: "Missing email or username",
    },
  ])("retorna error correcto $scenario", async ({ payload, expectedError }) => {
    const { status, data } = await apiClient.post<ErrorResponse>("/register", payload);

    expect(status).toBe(400);
    expect(data.error).toBe(expectedError);
  });
});
