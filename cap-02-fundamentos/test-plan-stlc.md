# Test Plan — Alineado al STLC

Este template sigue las fases del Software Testing Life Cycle (STLC) descritas en el Capítulo 2.

## 1. Análisis de Requisitos
- Revisar historias de usuario y criterios de aceptación
- Identificar requisitos testables vs no testables
- Documentar ambigüedades y preguntas para el PO
- Definir el alcance del testing

## 2. Planificación del Testing
- Definir estrategia: qué tipos de testing se aplicarán
- Estimar esfuerzo por módulo
- Asignar recursos y responsables
- Identificar riesgos y plan de mitigación
- Definir herramientas y ambientes

## 3. Diseño de Test Cases
- Aplicar técnicas de diseño:
  - Partición de equivalencias para datos de entrada
  - Valores límite para rangos numéricos y strings
  - Tablas de decisión para reglas de negocio complejas
- Revisar test cases con el equipo (peer review)
- Preparar datos de prueba

## 4. Configuración del Ambiente
- Verificar que el ambiente de QA esté disponible
- Confirmar accesos y permisos
- Cargar datos de prueba
- Validar integraciones con servicios externos

## 5. Ejecución de Pruebas
- Ejecutar test cases según prioridad
- Registrar resultados (Pass/Fail/Blocked)
- Reportar bugs encontrados con evidencia
- Re-ejecutar tests después de fixes

## 6. Cierre del Ciclo
- Generar reporte de ejecución
- Calcular métricas: tasa de paso, cobertura, defectos por módulo
- Documentar lecciones aprendidas
- Archivar artefactos de testing
