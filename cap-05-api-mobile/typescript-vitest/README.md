# API Testing con TypeScript + Vitest

Suite de testing automatizado para APIs REST usando **Vitest** y **Axios** con **TypeScript**.
Targeting [Reqres API](https://reqres.in/) como API de ejemplo.

## Requisitos

- Node.js 20+
- npm

## Instalacion

```bash
npm install
```

## Ejecutar Tests

```bash
# Ejecutar todos los tests
npm test

# Ejecutar en modo watch (re-ejecuta al guardar cambios)
npm run test:watch

# Ejecutar un archivo especifico
npx vitest run tests/users.test.ts

# Ejecutar con output detallado
npx vitest run --reporter=verbose
```

## Estructura

```
typescript-vitest/
├── package.json           # Dependencias y scripts
├── vitest.config.ts       # Configuracion de Vitest
├── tsconfig.json          # Configuracion de TypeScript
├── src/
│   ├── api-client.ts      # Cliente Axios configurado con base URL
│   └── types.ts           # Interfaces TypeScript (User, responses)
└── tests/
    ├── users.test.ts      # Tests CRUD de usuarios
    ├── auth.test.ts       # Tests de autenticacion (login/register)
    └── validation.test.ts # Tests negativos y edge cases
```

## Dependencias

| Paquete    | Uso                                   |
|-----------|---------------------------------------|
| vitest    | Framework de testing                  |
| axios     | Cliente HTTP con tipado TypeScript    |
| typescript| Compilador de TypeScript              |
