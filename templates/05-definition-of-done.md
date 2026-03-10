# Definition of Done con Calidad Integrada

> Checklist que cada feature debe cumplir antes de considerarse terminada. Aplica a nivel de historia de usuario.

---

## Template

### Desarrollo
- [ ] Unit tests escritos y pasando
- [ ] Code review completado y aprobado
- [ ] No hay warnings ni errores de linter
- [ ] Documentación de API actualizada (si aplica)
- [ ] Feature flag configurado (si aplica)

### Testing Funcional
- [ ] Test cases funcionales diseñados y revisados
- [ ] Test cases funcionales ejecutados — todos pasando
- [ ] Escenarios negativos y edge cases cubiertos
- [ ] Tests de regresión pasando en pipeline

### Testing No Funcional
- [ ] Criterios de aceptación verificados con el PO
- [ ] Cross-browser testing completado (Chrome, Firefox, Safari)
- [ ] Responsive testing completado (desktop, tablet, mobile)
- [ ] Performance aceptable (carga < 3 segundos)
- [ ] Validaciones de seguridad básicas (OWASP Top 5)
- [ ] Accesibilidad validada (nivel AA mínimo)

### Automatización
- [ ] Tests E2E automatizados para flujos críticos
- [ ] Tests de API automatizados (si aplica)
- [ ] Tests integrados al pipeline de CI/CD
- [ ] Pipeline ejecutado exitosamente en la rama

### Documentación
- [ ] Notas de release actualizadas
- [ ] Runbook actualizado (si afecta operaciones)
- [ ] Test cases documentados en la herramienta de gestión

### Aprobación
- [ ] Demo al Product Owner completada
- [ ] PO acepta la historia
- [ ] QA firma el sign-off

---

## Personalización

Adapta esta checklist según tu contexto:

- **Startups**: Simplifica — enfócate en unit tests, funcional y pipeline
- **Fintech/Salud**: Agrega — compliance, auditoría, encriptación de datos
- **Mobile**: Agrega — testing en dispositivos reales, batería, offline mode

---

> **Tip**: La Definition of Done no es negociable. Si una historia no cumple todos los criterios, no está Done. Punto.
