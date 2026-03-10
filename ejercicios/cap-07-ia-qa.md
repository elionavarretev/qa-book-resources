# Ejercicios Capítulo 7: IA Aplicada al QA

## Ejercicio 1: Evaluar Calidad de Test Cases Generados por IA

**Enunciado:** Usa un modelo de IA para generar test cases para un formulario de registro. Luego evalúa la calidad de los resultados.

### Solución de referencia

**Criterios de evaluación:**

| Criterio | Qué verificar | Peso |
|----------|--------------|------|
| Cobertura de técnicas | Incluye equivalencias, límites, decisiones | 25% |
| Completitud | Precondiciones, pasos, datos, esperado | 20% |
| Casos negativos | No solo happy path, incluye errores | 20% |
| Relevancia | Los tests son útiles, no triviales | 15% |
| Priorización | Indica qué testear primero | 10% |
| Formato | Consistente, claro, reutilizable | 10% |

**Checklist de revisión post-generación:**

- [ ] Cada test case tiene datos de prueba concretos (no genéricos)
- [ ] Los valores límite son correctos según las reglas de negocio
- [ ] No hay test cases duplicados o redundantes
- [ ] Los resultados esperados son verificables
- [ ] Se cubren escenarios de seguridad básicos (XSS en inputs)
- [ ] Se consideran combinaciones de campos (no solo uno a la vez)

**Conclusión:** La IA genera un buen punto de partida (70-80% de calidad), pero siempre necesita revisión humana para ajustar a las reglas de negocio específicas y agregar el contexto que solo el QA del proyecto conoce.

---

## Ejercicio 2: Prompt Engineering para QA

**Enunciado:** Compara los resultados de un prompt genérico vs un prompt optimizado para generar test cases.

### Solución de referencia

**Prompt genérico (bajo rendimiento):**
```
Genera test cases para login
```

**Problemas:** Sin contexto de la app, sin técnicas, sin formato, sin priorización.

**Prompt optimizado (alto rendimiento):**
```
Actúa como un QA Engineer senior certificado ISTQB.

Para la página de login de https://www.saucedemo.com que tiene:
- Campo username (text input, data-test="username")
- Campo password (text input, data-test="password")
- Botón "Login" (data-test="login-button")
- Usuarios válidos: standard_user, locked_out_user, problem_user
- Contraseña: secret_sauce

Genera test cases usando partición de equivalencias y valores límite.
Formato: tabla con columnas ID, Título, Datos, Resultado Esperado, Prioridad.
Incluye mínimo 3 casos positivos y 5 negativos.
```

**Diferencias en resultados:**

| Aspecto | Genérico | Optimizado |
|---------|----------|-----------|
| Especificidad de datos | "usuario válido" | "standard_user / secret_sauce" |
| Selectores | No incluye | Incluye data-test attributes |
| Técnicas aplicadas | Ninguna explícita | Equivalencias + límites |
| Formato | Texto libre | Tabla estructurada |
| Accionable | Necesita mucho trabajo | Casi listo para usar |

**Lección:** El esfuerzo en el prompt (2-3 minutos extra) ahorra 15-20 minutos de edición posterior.
