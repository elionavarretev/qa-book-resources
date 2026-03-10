/**
 * Tests CRUD para el endpoint /users de Reqres API.
 *
 * Cubre: GET (list + single), POST (create), PUT (update),
 *        PATCH (partial update), DELETE.
 */

import { describe, it, expect } from "vitest";
import apiClient from "../src/api-client";
import type {
  UserListResponse,
  SingleUserResponse,
  CreateUserResponse,
  UpdateUserResponse,
} from "../src/types";

// ---------------------------------------------------------------------------
// GET - Listar usuarios
// ---------------------------------------------------------------------------

describe("GET /users - Listar usuarios", () => {
  it("retorna la primera pagina por defecto", async () => {
    const { status, data } = await apiClient.get<UserListResponse>("/users");

    expect(status).toBe(200);
    expect(data.page).toBe(1);
    expect(data.per_page).toBe(6);
    expect(data.data).toHaveLength(6);
    expect(data.total).toBeGreaterThan(0);
    expect(data.total_pages).toBeGreaterThan(0);
  });

  it.each([
    { page: 1, expectedPage: 1 },
    { page: 2, expectedPage: 2 },
  ])("retorna la pagina $page correctamente", async ({ page, expectedPage }) => {
    const { status, data } = await apiClient.get<UserListResponse>("/users", {
      params: { page },
    });

    expect(status).toBe(200);
    expect(data.page).toBe(expectedPage);
    expect(data.data.length).toBeGreaterThan(0);
  });

  it("respeta el parametro per_page", async () => {
    const { status, data } = await apiClient.get<UserListResponse>("/users", {
      params: { per_page: 3 },
    });

    expect(status).toBe(200);
    expect(data.per_page).toBe(3);
    expect(data.data).toHaveLength(3);
  });

  it("incluye la estructura de paginacion completa", async () => {
    const { data } = await apiClient.get<UserListResponse>("/users");

    expect(data).toHaveProperty("page");
    expect(data).toHaveProperty("per_page");
    expect(data).toHaveProperty("total");
    expect(data).toHaveProperty("total_pages");
    expect(data).toHaveProperty("data");
    expect(data).toHaveProperty("support");
  });

  it("cada usuario tiene los campos requeridos", async () => {
    const { data } = await apiClient.get<UserListResponse>("/users");

    for (const user of data.data) {
      expect(user).toHaveProperty("id");
      expect(user).toHaveProperty("email");
      expect(user).toHaveProperty("first_name");
      expect(user).toHaveProperty("last_name");
      expect(user).toHaveProperty("avatar");
      expect(typeof user.id).toBe("number");
      expect(user.email).toContain("@");
    }
  });
});

// ---------------------------------------------------------------------------
// GET - Usuario individual
// ---------------------------------------------------------------------------

describe("GET /users/:id - Usuario individual", () => {
  it("retorna el usuario con ID 2", async () => {
    const { status, data } = await apiClient.get<SingleUserResponse>("/users/2");

    expect(status).toBe(200);

    const user = data.data;
    expect(user.id).toBe(2);
    expect(user.email).toBe("janet.weaver@reqres.in");
    expect(user.first_name).toBe("Janet");
    expect(user.last_name).toBe("Weaver");
    expect(user.avatar).toMatch(/^https:\/\//);
  });

  it.each([1, 5, 7, 12])("retorna correctamente el usuario con ID %i", async (userId) => {
    const { status, data } = await apiClient.get<SingleUserResponse>(`/users/${userId}`);

    expect(status).toBe(200);
    expect(data.data.id).toBe(userId);
    expect(data.data.email).toBeTruthy();
    expect(data.data.first_name).toBeTruthy();
    expect(data.data.last_name).toBeTruthy();
  });

  it("incluye la seccion de soporte", async () => {
    const { data } = await apiClient.get<SingleUserResponse>("/users/2");

    expect(data.support).toBeDefined();
    expect(data.support.url).toBeTruthy();
    expect(data.support.text).toBeTruthy();
  });
});

// ---------------------------------------------------------------------------
// POST - Crear usuario
// ---------------------------------------------------------------------------

describe("POST /users - Crear usuario", () => {
  it("crea un usuario con datos validos", async () => {
    const payload = { name: "Maria Garcia", job: "QA Engineer" };

    const { status, data } = await apiClient.post<CreateUserResponse>("/users", payload);

    expect(status).toBe(201);
    expect(data.name).toBe(payload.name);
    expect(data.job).toBe(payload.job);
    expect(data.id).toBeDefined();
    expect(data.createdAt).toBeDefined();
  });

  it("retorna un ID como string", async () => {
    const payload = { name: "Test User", job: "Developer" };

    const { data } = await apiClient.post<CreateUserResponse>("/users", payload);

    expect(typeof data.id).toBe("string");
  });

  it("retorna un timestamp ISO 8601", async () => {
    const payload = { name: "Timestamp Test", job: "Tester" };

    const { data } = await apiClient.post<CreateUserResponse>("/users", payload);

    expect(data.createdAt).toContain("T");
  });
});

// ---------------------------------------------------------------------------
// PUT - Actualizacion completa
// ---------------------------------------------------------------------------

describe("PUT /users/:id - Actualizacion completa", () => {
  it("actualiza nombre y trabajo del usuario", async () => {
    const payload = { name: "Updated Name", job: "Updated Job" };

    const { status, data } = await apiClient.put<UpdateUserResponse>("/users/2", payload);

    expect(status).toBe(200);
    expect(data.name).toBe(payload.name);
    expect(data.job).toBe(payload.job);
    expect(data.updatedAt).toBeDefined();
  });

  it("retorna timestamp de actualizacion", async () => {
    const payload = { name: "Timestamp Check", job: "Checker" };

    const { data } = await apiClient.put<UpdateUserResponse>("/users/2", payload);

    expect(data.updatedAt).toContain("T");
  });
});

// ---------------------------------------------------------------------------
// PATCH - Actualizacion parcial
// ---------------------------------------------------------------------------

describe("PATCH /users/:id - Actualizacion parcial", () => {
  it("actualiza solo el nombre", async () => {
    const payload = { name: "Patched Name" };

    const { status, data } = await apiClient.patch<UpdateUserResponse>("/users/2", payload);

    expect(status).toBe(200);
    expect(data.name).toBe("Patched Name");
    expect(data.updatedAt).toBeDefined();
  });

  it("actualiza solo el trabajo", async () => {
    const payload = { job: "Patched Job" };

    const { status, data } = await apiClient.patch<UpdateUserResponse>("/users/2", payload);

    expect(status).toBe(200);
    expect(data.job).toBe("Patched Job");
    expect(data.updatedAt).toBeDefined();
  });
});

// ---------------------------------------------------------------------------
// DELETE - Eliminar usuario
// ---------------------------------------------------------------------------

describe("DELETE /users/:id - Eliminar usuario", () => {
  it("elimina un usuario y retorna 204", async () => {
    const { status, data } = await apiClient.delete("/users/2");

    expect(status).toBe(204);
    expect(data).toBe("");
  });

  it("retorna body vacio", async () => {
    const response = await apiClient.delete("/users/5");

    expect(response.status).toBe(204);
    expect(response.headers["content-length"]).toBeUndefined();
  });
});
