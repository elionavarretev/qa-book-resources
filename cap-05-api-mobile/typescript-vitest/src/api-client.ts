/**
 * Cliente Axios configurado con la URL base de Reqres API.
 *
 * Centraliza la configuracion HTTP para que los tests
 * no repitan la URL base ni headers comunes.
 */

import axios from "axios";

const apiClient = axios.create({
  baseURL: "https://reqres.in/api",
  timeout: 10_000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  // No lanzar excepcion en status 4xx/5xx para poder hacer assertions
  validateStatus: () => true,
});

export default apiClient;
