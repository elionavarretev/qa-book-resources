/**
 * Interfaces TypeScript para las respuestas de Reqres API.
 *
 * Proveen type safety en los tests y documentan
 * la estructura esperada de cada endpoint.
 */

// ---------------------------------------------------------------------------
// Modelo de usuario
// ---------------------------------------------------------------------------

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

// ---------------------------------------------------------------------------
// Respuestas de /users
// ---------------------------------------------------------------------------

export interface Support {
  url: string;
  text: string;
}

export interface UserListResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
  support: Support;
}

export interface SingleUserResponse {
  data: User;
  support: Support;
}

// ---------------------------------------------------------------------------
// Respuestas de CRUD
// ---------------------------------------------------------------------------

export interface CreateUserPayload {
  name: string;
  job: string;
}

export interface CreateUserResponse {
  name: string;
  job: string;
  id: string;
  createdAt: string;
}

export interface UpdateUserResponse {
  name: string;
  job: string;
  updatedAt: string;
}

// ---------------------------------------------------------------------------
// Respuestas de autenticacion
// ---------------------------------------------------------------------------

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
}

export interface RegisterResponse {
  id: number;
  token: string;
}

export interface ErrorResponse {
  error: string;
}
