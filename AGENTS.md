# Guía para agentes de programación

- EmprendeKit es una aplicación open source en español para pequeños negocios. La licencia es MIT.
- Mantén el alcance actual sin backend, autenticación ni almacenamiento remoto. No agregues funcionalidades de inventario, ventas o cuentas sin una decisión explícita de alcance.
- Usa React, TypeScript, Vite, Tailwind CSS y Vitest. Mantén las funciones de cálculo puras en `src/formulas.ts`.
- Valida importes, porcentajes y cantidades; distingue margen sobre precio de recargo sobre costo. No inventes un punto de equilibrio si la contribución unitaria no es positiva.
- Redondea solo en la presentación, salvo el precio sugerido en centavos y unidades de equilibrio cuando corresponde. Documenta cualquier ajuste de precisión.
- Mantén legibilidad y uso por teclado, diseño móvil y mensajes de error en español.
- Antes de entregar cambios, ejecuta `npm test` y `npm run build`, y prueba visualmente los flujos afectados. Señala con honestidad cualquier prueba no ejecutada.
- No publiques información privada ni credenciales. Trabaja en ramas descriptivas y abre una pull request para revisión antes de integrar cambios importantes en `main`.
