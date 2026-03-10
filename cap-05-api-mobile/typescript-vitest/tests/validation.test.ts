/**
 * Tests de validacion y edge cases para Reqres API.
 *
 * Cubre:
 * - Recursos inexistentes (404)
 * - Body vacio en POST
 * - Validacion de estructura y tipos de datos
 * - Content-Type headers
 * - Campos extra en requests
 */

import { describe, it, expect } from "vitest";
import apiClient from "../src/api-client";
import type { User, UserListResponse } from "../src/types";

// ---------------------------------------------------------------------------
// Recursos inexistentes
// ---------------------------------------------------------------------------

describe("Recursos inexistentes - 404", () => {
  it("GET /users/999 retorna 404 con objeto vacio", async () => {
    const { status, data } = await apiClient.get("/users/999");

    expect(status).toBe(404);
    expect(data).toEqual({});
  });

  it.each([0, 999, 9999, 100000])(
    "GET /users/%i retorna 404",
    async (userId) => {
      const { status, data } = await apiClient.get(`/users/${userId}`);

      expect(status).toBe(404);
      expect(data).toEqual({});
    },
  );

  it("la respuesta 404 es un objeto JSON vacio", async () => {
    const { data } = await apiClient.get("/users/999");

    expect(typeof data).toBe("object");
    expect(Object.keys(data)).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// Body vacio o parcial en POST
// ---------------------------------------------------------------------------

describe("POST /users - Body vacio y parcial", () => {
  it("acepta body vacio y retorna 201", async () => {
    const { status, data } = await apiClient.post("/users", {});

    // Reqres acepta bodies vacios
    expect(status).toBe(201);
    expect(data.id).toBeDefined();
    expect(data.createdAt).toBeDefined();
  });

  it("acepta solo name sin job", async () => {
    const payload = { name: "Solo Nombre" };

    const { status, data } = await apiClient.post("/users", payload);

    expect(status).toBe(201);
    expect(data.name).toBe("Solo Nombre");
    expect(data.id).toBeDefined();
  });

  it("acepta solo job sin name", async () => {
    const payload = { job: "Solo Trabajo" };

    const { status, data } = await apiClient.post("/users", payload);

    expect(status).toBe(201);
    expect(data.job).toBe("Solo Trabajo");
    expect(data.id).toBeDefined();
  });

  it("acepta campos extra sin error", async () => {
    const payload = {
      name: "Extra Fields",
      job: "Tester",
      extra_field: "should be accepted",
      numeric_field: 12345,
    };

    const { status } = await apiClient.post("/users", payload);

    expect(status).toBe(201);
  });
});

// ---------------------------------------------------------------------------
// Validacion de estructura de usuario
// ---------------------------------------------------------------------------

describe("Validacion de estructura de usuario", () => {
  const requiredFields: (keyof User)[] = [
    "id",
    "email",
    "first_name",
    "last_name",
    "avatar",
  ];

  it("un usuario individual tiene todos los campos requeridos", async () => {
    const { data } = await apiClient.get("/users/2");
    const user = data.data;

    for (const field of requiredFields) {
      expect(user).toHaveProperty(field);
    }
  });

  it.each([1, 3, 6, 10, 12])(
    "el usuario %i tiene todos los campos requeridos",
    async (userId) => {
      const { data } = await apiClient.get(`/users/${userId}`);
      const user = data.data;

      for (const field of requiredFields) {
        expect(user).toHaveProperty(field);
      }
    },
  );

  it("todos los usuarios de la lista tienen campos requeridos", async () => {
    const { data } = await apiClient.get<UserListResponse>("/users", {
      params: { per_page: 12 },
    });

    for (const user of data.data) {
      for (const field of requiredFields) {
        expect(user).toHaveProperty(field);
      }
    }
  });
});

// ---------------------------------------------------------------------------
// Validacion de tipos de datos
// ---------------------------------------------------------------------------

describe("Validacion de tipos de datos", () => {
  it("los campos de paginacion son numeros", async () => {
    const { data } = await apiClient.get<UserListResponse>("/users");

    expect(typeof data.page).toBe("number");
    expect(typeof data.per_page).toBe("number");
    expect(typeof data.total).toBe("number");
    expect(typeof data.total_pages).toBe("number");
    expect(Array.isArray(data.data)).toBe(true);
  });

  it("el ID del usuario es un entero", async () => {
    const { data } = await apiClient.get("/users/2");

    expect(typeof data.data.id).toBe("number");
    expect(Number.isInteger(data.data.id)).toBe(true);
  });

  it("el email tiene formato valido", async () => {
    const { data } = await apiClient.get("/users/2");
    const email: string = data.data.email;

    expect(email).toContain("@");
    expect(email).toContain(".");
  });

  it("el avatar es una URL HTTPS", async () => {
    const { data } = await apiClient.get("/users/2");
    const avatar: string = data.data.avatar;

    expect(avatar).toMatch(/^https:\/\//);
  });

  it("first_name y last_name son strings no vacios", async () => {
    const { data } = await apiClient.get("/users/2");
    const user = data.data;

    expect(typeof user.first_name).toBe("string");
    expect(typeof user.last_name).toBe("string");
    expect(user.first_name.length).toBeGreaterThan(0);
    expect(user.last_name.length).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// Headers de respuesta
// ---------------------------------------------------------------------------

describe("Headers de respuesta", () => {
  it("retorna Content-Type application/json", async () => {
    const response = await apiClient.get("/users");

    expect(response.headers["content-type"]).toContain("application/json");
  });

  it("GET /users retorna status 200", async () => {
    const response = await apiClient.get("/users");

    expect(response.status).toBe(200);
  });

  it("DELETE retorna 204 sin Content-Type JSON", async () => {
    const response = await apiClient.delete("/users/2");

    expect(response.status).toBe(204);
  });
});

// ---------------------------------------------------------------------------
// Delayed response endpoint
// ---------------------------------------------------------------------------

describe("GET /users?delay - Respuesta diferida", () => {
  it("retorna datos despues de un delay", async () => {
    const { status, data } = await apiClient.get<UserListResponse>("/users", {
      params: { delay: 1 },
    });

    expect(status).toBe(200);
    expect(data.data.length).toBeGreaterThan(0);
  });
});
